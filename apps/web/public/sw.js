/* Arif School: keeps the app on the device so saved lessons open without internet.
   Online, pages always come fresh from the network. The saved copy is only a fallback. */
const BOX = "as-shell"
/* file names carry a version, so request headers must not stop a match */
const find = (key) => caches.match(key, { ignoreVary: true })
const keep = async (key, res) => {
  if (res && res.ok) await (await caches.open(BOX)).put(key, res.clone())
  return res
}

self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()))

/* after a new version loads, drop app files the current page no longer uses */
const tidy = async (html) => {
  const box = await caches.open(BOX)
  for (const r of await box.keys()) {
    const p = new URL(r.url).pathname
    if (new URL(r.url).origin === self.location.origin && p.startsWith("/assets/") && !html.includes(p)) await box.delete(r)
  }
}

self.addEventListener("fetch", (e) => {
  const req = e.request
  const url = new URL(req.url)
  if (req.method !== "GET") return
  if (req.mode === "navigate" && url.origin === self.location.origin) {
    e.respondWith(
      fetch(req)
        .then(async (res) => {
          if (res.ok && url.pathname === "/") {
            const copy = res.clone()
            e.waitUntil(
              (async () => {
                const html = await copy.clone().text()
                const box = await caches.open(BOX)
                const files = [...html.matchAll(/\/assets\/[^"' ]+\.(?:js|css)/g)].map((m) => m[0])
                /* save the new app files first, so the saved page never points at missing files */
                await Promise.all(files.map(async (f) => (await box.match(f, { ignoreVary: true })) || box.add(f)))
                await box.put("/", copy)
                await tidy(html)
              })().catch(() => {}),
            )
          }
          return res
        })
        .catch(async () => (await find("/")) || Response.error()),
    )
    return
  }
  const font = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com"
  if (font || (url.origin === self.location.origin && url.pathname.startsWith("/assets/"))) {
    e.respondWith(find(req).then((hit) => hit || (font ? fetch(req) : fetch(req).then((res) => keep(req, res)))))
    return
  }
  if (url.origin === self.location.origin) e.respondWith(fetch(req).then((res) => keep(req, res)).catch(async () => (await find(req)) || Response.error()))
})
