// Revalidate the site on navigation, including when a release only changes
// HTML, scripts or styles. No service-worker version bump is required.
async function saveResource(cache,key,response) {
  // Some mobile/desktop browsers reject a streamed, multi-megabyte HTML
  // response in Cache.put. Buffer only the self-contained Qur’an course.
  if (key.endsWith('/quran/')) {
    const headers = new Headers(response.headers)
    headers.delete('Content-Encoding')
    headers.delete('Content-Length')
    response = new Response(await response.arrayBuffer(),{headers})
  }
  await cache.put(key,response)
}
function appResource(event, cacheName, key, fallback) {
  const request = event.request
  const task = (async () => {
    const controller = new AbortController()
    // With a saved copy at hand, a weak connection is given up sooner.
    const saved = await caches.open(cacheName).then(c=>c.match(key)).catch(()=>null)
    const timer = setTimeout(() => controller.abort(), saved ? 4000 : 8500)
    let response
    try {
      response = await fetch(request, {cache:'no-cache',signal:controller.signal})
      if (response.status >= 500) throw Error('Temporary hosting error')
    } catch {
      const cache = await caches.open(cacheName)
      return {response:await cache.match(key) || (fallback && await cache.match(fallback)) || response || Response.error()}
    } finally {
      clearTimeout(timer)
    }
    if (response.status !== 200 || response.redirected) return {response}
    const copy = response.clone()
    const write = caches.open(cacheName).then(cache => saveResource(cache,key,copy)).catch(()=>{})
    return {response,write}
  })()
  event.respondWith(task.then(result=>result.response))
  event.waitUntil(task.then(result=>result.write))
}
// Answer from the saved copy at once. The address changes whenever the file does.
function savedFirst(event, cacheName, renew) {
  const request = event.request
  const task = (async () => {
    const cache = await caches.open(cacheName)
    const hit = await cache.match(request.url)
    const load = async () => {
      const response = await fetch(request, renew ? {cache:'no-cache'} : {})
      if (response.status === 200 && !response.redirected) await cache.put(request.url,response.clone()).catch(()=>{})
      return response
    }
    if (hit) return {response:hit,write:renew ? load().catch(()=>{}) : null}
    return {response:await load()}
  })()
  event.respondWith(task.then(result=>result.response))
  event.waitUntil(task.then(result=>result.write).catch(()=>{}))
}
// Save the remaining files for offline use, one at a time, well after the page has opened.
let filling
function fillCache(event, cacheName, list) {
  if (self.navigator.connection?.saveData) return
  event.waitUntil(filling ??= (async () => {
    await new Promise(done => setTimeout(done,9000))
    const cache = await caches.open(cacheName)
    for (const url of await list()) if (!await cache.match(url)) await cache.add(url)
  })().catch(()=>{}).finally(()=>{filling=null}))
}
