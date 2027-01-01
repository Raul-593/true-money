const precarga = /* PRECARGA */ null
const ambito = self.registration.scope
const prefijo = `true-money:${ambito}:`
const cacheActual = prefijo + precarga.version
const entrada = new URL('index.html', ambito).href
const recursos = new Map(precarga.recursos.map(({ ruta, integridad }) => [
  new URL(ruta, ambito).href, integridad,
]))

self.addEventListener('install', evento => {
  evento.waitUntil((async () => {
    const cache = await caches.open(cacheActual)
    const solicitudes = Array.from(recursos, ([url, integrity]) =>
      new Request(url, { cache: 'reload', integrity }),
    )
    await cache.addAll(solicitudes)
  })())
})

self.addEventListener('activate', evento => {
  evento.waitUntil((async () => {
    const nombres = await caches.keys()
    await Promise.all(nombres
      .filter(nombre => nombre.startsWith(prefijo) && nombre !== cacheActual)
      .map(nombre => caches.delete(nombre)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', evento => {
  const solicitud = evento.request
  if (solicitud.method !== 'GET') return
  const url = new URL(solicitud.url)
  url.search = ''
  const esInicio = solicitud.mode === 'navigate' && url.href === ambito
  const clave = esInicio ? entrada : url.href
  if (!recursos.has(clave)) return
  evento.respondWith((async () => {
    const cache = await caches.open(cacheActual)
    return await cache.match(clave) ?? fetch(solicitud)
  })())
})
