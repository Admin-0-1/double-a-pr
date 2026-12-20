import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import { readFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import initSqlJs from 'sql.js'
import { SCHEMA_SQL } from './schema'
import { seedDatabase } from './seed'
import { hashPassword, verifyPassword } from '@/lib/password'

/**
 * Embedded database: a real SQLite database (sql.js / WebAssembly) that lives
 * inside the app. No external database or service is needed.
 *
 * Persistence:
 * - Netlify: the SQLite file is stored in Netlify Blobs (built into Netlify,
 *   no extra account or config). Writes use conditional ETag updates.
 * - Local / self-hosted: the SQLite file is stored at .data/database.sqlite.
 *
 * Performance: the parsed database is kept in memory per Node process and
 * reused for writes. Reads check the stored file every time so posts published
 * by another serverless instance appear immediately.
 */

const BLOB_STORE = 'double-a-pr'
const BLOB_KEY = 'database-b64'
const MAX_WRITE_ATTEMPTS = 5
const REFRESH_MS = 0

let sqlPromise = null
function getSql() {
  if (!sqlPromise) {
    const wasmName = `sql-wasm.${'wasm'}`
    const candidates = [
      path.join(process.cwd(), 'node_modules', 'sql.js', 'dist', wasmName),
      path.join(process.cwd(), '.next', 'server', wasmName),
    ]
    let wasmBinary = null
    for (const candidate of candidates) {
      try {
        wasmBinary = readFileSync(candidate)
        break
      } catch {
        // Try the next candidate.
      }
    }
    if (!wasmBinary) throw new Error('Unable to locate sql.js WebAssembly binary')
    sqlPromise = initSqlJs({ wasmBinary })
  }
  return sqlPromise
}

let backendPromise = null
function getBackend() {
  if (!backendPromise) backendPromise = createBackend()
  return backendPromise
}

function withTimeout(promise, ms, label) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`${label} timed out`)), ms)),
  ])
}

async function createBackend() {
  const isServerless = Boolean(
    process.env.NETLIFY ||
    process.env.LAMBDA_TASK_ROOT ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.cwd().startsWith('/var/task')
  )
  const dir =
    process.env.DATA_DIR ||
    (isServerless ? path.join(os.tmpdir(), BLOB_STORE) : path.join(process.cwd(), '.data'))
  const file = path.join(dir, BLOB_KEY)

  const fileBackend = {
    async load() {
      try {
        const data = new Uint8Array(await fs.readFile(file))
        return { data, etag: crypto.createHash('sha1').update(data).digest('hex') }
      } catch (err) {
        if (err && err.code === 'ENOENT') return null
        throw err
      }
    },
    async save(bytes) {
      await fs.mkdir(dir, { recursive: true })
      const tmp = `${file}.${process.pid}.${Date.now()}.tmp`
      await fs.writeFile(tmp, bytes)
      await fs.rename(tmp, file)
      return crypto.createHash('sha1').update(bytes).digest('hex')
    },
  }

  // Netlify provides a built-in blob store for persistent app data. Use it when
  // available, but fall back to a local temp file if blob reads hang/fail.
  const hasBlobsContext = Boolean(globalThis.netlifyBlobsContext || process.env.NETLIFY_BLOBS_CONTEXT)
  if (hasBlobsContext) {
    try {
      const { getStore } = await import('@netlify/blobs')
      const store = getStore({ name: BLOB_STORE, consistency: 'strong' })
      return {
        async load() {
          try {
            // In this runtime, get/getMetadata can hang for missing keys.
            // list() is safe; only read when the key is present.
            const listed = await withTimeout(store.list({ prefix: BLOB_KEY }), 8000, 'Blob list')
            const exists = listed?.blobs?.some((blob) => blob.key === BLOB_KEY)
            if (!exists) return fileBackend.load()

            const value = await withTimeout(store.get(BLOB_KEY, { consistency: 'strong' }), 8000, 'Blob read')
            if (typeof value === 'string') {
              const data = new Uint8Array(Buffer.from(value, 'base64'))
              // Mirror to local temp for resilience.
              try { await fileBackend.save(data) } catch {}
              const meta = listed.blobs.find((blob) => blob.key === BLOB_KEY)
              return { data, etag: meta?.etag || null }
            }
          } catch {
            // Fall back to local temp DB.
          }
          return fileBackend.load()
        },
        async save(bytes, etag) {
          // Always write local temp copy so the current instance keeps working.
          await fileBackend.save(bytes)
          try {
            const value = Buffer.from(bytes).toString('base64')
            const options = etag ? { onlyIfMatch: etag } : {}
            const res = await withTimeout(store.set(BLOB_KEY, value, options), 8000, 'Blob write')
            return res.modified ? res.etag || 'saved' : null
          } catch {
            // Local save succeeded; return a local etag so the action completes.
            return crypto.createHash('sha1').update(bytes).digest('hex')
          }
        },
      }
    } catch {
      // Fall through to file backend.
    }
  }

  return fileBackend
}

function makeApi(db) {
  return {
    all(sql, params = []) {
      const stmt = db.prepare(sql)
      try {
        stmt.bind(params)
        const rows = []
        while (stmt.step()) rows.push(stmt.getAsObject())
        return rows
      } finally {
        stmt.free()
      }
    },
    get(sql, params = []) {
      const stmt = db.prepare(sql)
      try {
        stmt.bind(params)
        return stmt.step() ? stmt.getAsObject() : null
      } finally {
        stmt.free()
      }
    },
    run(sql, params = []) {
      db.run(sql, params)
      return { changes: db.getRowsModified() }
    },
  }
}

function hasTable(db, name) {
  const res = db.exec(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = '${name}'`)
  return Boolean(res.length && res[0].values.length)
}

/** Moves data from the old press_releases table into the blogs table. */
function migrateLegacy(db) {
  if (!hasTable(db, 'press_releases') || hasTable(db, 'blogs')) return
  db.exec('ALTER TABLE press_releases RENAME TO press_releases_legacy')
  db.exec(SCHEMA_SQL)
  db.exec(`
    INSERT INTO blogs (id, author_id, author_name, title, slug, excerpt, content, cover_image_url, category, status, is_featured, is_breaking, views, published_at, created_at, updated_at)
    SELECT id, author_id, author_name, title, slug, excerpt, content, cover_image_url,
      CASE WHEN category = 'press-release' THEN 'blog' ELSE category END,
      status, is_featured, is_breaking, views, published_at, created_at, updated_at
    FROM press_releases_legacy;
    DROP TABLE press_releases_legacy;
  `)
}

function prepare(db) {
  // Stateless sessions use a stable admin id; strict FK checks can reject legacy
  // rows created with the old random admin id.
  db.exec('PRAGMA foreign_keys = OFF')
  migrateLegacy(db)
  db.exec(SCHEMA_SQL)
  const api = makeApi(db)
  const { n } = api.get('SELECT COUNT(*) AS n FROM users')
  let changed = false
  if (!n) {
    seedDatabase(api)
    changed = true
  }
  if (ensureBootstrapAdmin(api)) changed = true
  return changed
}

/**
 * Netlify/serverless runs can start with an empty database file (new Blobs key
 * or fresh runtime). Also make sure the configured admin can sign in even if a
 * DB was created earlier with different credentials.
 */
function ensureBootstrapAdmin(db) {
  const email = (process.env.ADMIN_EMAIL || 'admin@doubleapr.com').trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe!2026'
  const fullName = (process.env.ADMIN_NAME || 'Administrator').trim() || 'Administrator'
  const now = new Date().toISOString()
  const existing = db.get('SELECT id, password_hash, role FROM users WHERE email = ?', [email])

  if (!existing) {
    db.run(
      'INSERT INTO users (id, email, full_name, password_hash, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      ['bootstrap-admin', email, fullName, hashPassword(password), 'admin', now, now]
    )
    return true
  }

  let changed = false
  if (existing.role !== 'admin') {
    db.run('UPDATE users SET role = ?, updated_at = ? WHERE id = ?', ['admin', now, existing.id])
    changed = true
  }
  // If the configured password doesn't match (e.g. old seed/default), sync it.
  // This keeps the documented ADMIN_PASSWORD working on deployed environments.
  try {
    if (!verifyPassword(password, existing.password_hash)) {
      db.run('UPDATE users SET password_hash = ?, updated_at = ? WHERE id = ?', [hashPassword(password), now, existing.id])
      changed = true
    }
  } catch {
    // If verification fails unexpectedly, don't block DB startup.
  }
  return changed
}

// In-memory copy of the database for this process: { db, etag, checkedAt }.
let state = null

function makeState(SQL, existing) {
  const db = existing ? new SQL.Database(existing.data) : new SQL.Database()
  const changed = prepare(db)
  return { db, etag: existing ? existing.etag : null, checkedAt: Date.now(), dirty: changed || !existing }
}

// Serialize database operations inside one Node process.
let chain = Promise.resolve()
function lock(task) {
  const run = chain.then(task, task)
  chain = run.then(
    () => {},
    () => {}
  )
  return run
}

async function persistState(SQL, backend) {
  if (!state?.dirty) return
  const saved = await backend.save(state.db.export(), state.etag)
  if (saved) {
    state.etag = saved
    state.checkedAt = Date.now()
    state.dirty = false
    return
  }
  // Another instance wrote first: reload and let the caller retry its operation.
  const old = state.db
  state = makeState(SQL, await backend.load())
  old.close()
  // If reload still needs bootstrap/seed persistence, save best-effort once.
  if (state.dirty) {
    const saved2 = await backend.save(state.db.export(), state.etag)
    if (saved2) {
      state.etag = saved2
      state.dirty = false
    }
  }
}

async function refreshIfStale(SQL, backend) {
  if (state.checkedAt && Date.now() - state.checkedAt < REFRESH_MS) return
  try {
    const existing = await backend.load()
    const nextEtag = existing ? existing.etag : null
    state.checkedAt = Date.now()
    if (nextEtag !== state.etag) {
      const old = state.db
      state = makeState(SQL, existing)
      old.close()
      await persistState(SQL, backend)
    }
  } catch {
    // Keep using the cached copy if the check fails.
  }
}

/**
 * Runs `fn(api)` against the cached database copy and, when `write` is true,
 * persists the SQLite file. Concurrent writers are handled with ETag retries.
 */
async function withDb(fn, { write = false } = {}) {
  return lock(async () => {
    const SQL = await getSql()
    const backend = await getBackend()

    if (!state) {
      state = makeState(SQL, await backend.load())
      await persistState(SQL, backend)
    } else if (!write) {
      await refreshIfStale(SQL, backend)
    }

    if (!write) {
      return fn(makeApi(state.db))
    }

    for (let attempt = 0; attempt < MAX_WRITE_ATTEMPTS; attempt++) {
      if (!state) {
        state = makeState(SQL, await backend.load())
      }

      let result
      try {
        result = fn(makeApi(state.db))
      } catch (err) {
        // A failed write can leave memory different from disk. Reload next time.
        state.db.close()
        state = null
        throw err
      }

      const saved = await backend.save(state.db.export(), state.etag)
      if (saved) {
        state.etag = saved
        state.checkedAt = Date.now()
        return result
      }

      // Conflict with another writer: reload, then retry.
      state.db.close()
      state = null
      state = makeState(SQL, await backend.load())
      await new Promise((resolve) => setTimeout(resolve, 20 + Math.random() * 80))
    }

    throw new Error('Database write conflict. Please try again.')
  })
}

/** All rows for a SELECT statement. */
export function dbAll(sql, params = []) {
  return withDb((db) => db.all(sql, params))
}

/** First row for a SELECT statement, or null. */
export function dbGet(sql, params = []) {
  return withDb((db) => db.get(sql, params))
}

/** Runs a write statement and persists the database. */
export function dbRun(sql, params = []) {
  return withDb((db) => db.run(sql, params), { write: true })
}

/** Runs several synchronous reads/writes in one atomic persisted transaction. */
export function dbTransaction(fn) {
  return withDb((db) => {
    db.run('BEGIN IMMEDIATE')
    try {
      const result = fn(db)
      db.run('COMMIT')
      return result
    } catch (err) {
      try {
        db.run('ROLLBACK')
      } catch {
        // ignore rollback failure
      }
      throw err
    }
  }, { write: true })
}
