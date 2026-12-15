/** IndexNow — notify Bing, Yandex, and other search engines of URL changes. */

export async function pingIndexNow(paths) {
  const key = process.env.INDEXNOW_KEY
  const host = process.env.INDEXNOW_HOST
  if (!key || !host) return // not configured: skip silently

  const url = `https://www.bing.com/indexnow?url=https://${host}/indexnow.json&key=${key}`
  // Submit the key file is hosted at /indexnow.json; here we just notify.
  try {
    await fetch(url, { method: 'POST', body: JSON.stringify({ host, key, url: paths.map((p) => `https://${host}${p}`) }) })
  } catch {
    // best-effort only
  }
}

export async function writeIndexNowKeyFile() {
  // Creates the /indexnow.json verification file in the public folder at build time.
  const fs = await import('fs')
  const path = await import('path')
  const key = process.env.INDEXNOW_KEY
  if (!key) return
  const file = path.join(process.cwd(), 'public', 'indexnow.json')
  try {
    fs.writeFileSync(file, JSON.stringify({ key }))
  } catch {
    // best-effort
  }
}
