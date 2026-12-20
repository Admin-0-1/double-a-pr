import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(`timeout after ${ms}ms`)), ms)),
  ])
}

export async function GET() {
  const info = {
    cwd: process.cwd(),
    netlify: Boolean(process.env.NETLIFY),
    lambdaTaskRoot: Boolean(process.env.LAMBDA_TASK_ROOT),
    awsLambda: Boolean(process.env.AWS_LAMBDA_FUNCTION_NAME),
    blobsContextGlobal: Boolean(globalThis.netlifyBlobsContext),
    blobsContextEnv: Boolean(process.env.NETLIFY_BLOBS_CONTEXT),
    siteId: Boolean(process.env.NETLIFY_SITE_ID),
    token: Boolean(process.env.NETLIFY_TOKEN),
    dataDir: Boolean(process.env.DATA_DIR),
  }

  try {
    const { getStore } = await import('@netlify/blobs')
    const store = getStore({ name: 'double-a-pr', consistency: 'strong' })
    const started = Date.now()
    await withTimeout(store.set('ping', 'ok'), 5000)
    info.blobWriteMs = Date.now() - started
    info.blobValue = await withTimeout(store.get('ping'), 5000)
    try {
      const db = await withTimeout(store.get('database.sqlite', { type: 'arrayBuffer' }), 5000)
      info.databaseGetType = typeof db
      info.databaseGetLength = db?.byteLength ?? null
    } catch (err) {
      info.databaseGetError = err?.message || String(err)
    }
    try {
      const meta = await withTimeout(store.getWithMetadata('ping'), 5000)
      info.metadataKeys = Object.keys(meta || {})
    } catch (err) {
      info.metadataError = err?.message || String(err)
    }
    try {
      await withTimeout(store.delete('database.sqlite'), 5000)
      info.legacyDbDeleted = true
    } catch (err) {
      info.deleteError = err?.message || String(err)
    }
  } catch (err) {
    info.blobError = err?.message || String(err)
  }

  return NextResponse.json(info, { headers: { 'Cache-Control': 'no-store' } })
}
