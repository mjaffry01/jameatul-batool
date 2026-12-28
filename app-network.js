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
    const timer = setTimeout(() => controller.abort(), 8500)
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
