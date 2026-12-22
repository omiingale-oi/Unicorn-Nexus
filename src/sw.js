// Shows our own page (src/offline.html) when a page cannot load because there is no internet.
// It keeps only that page, its letters and the logo. Website pages are never stored, so nobody can get an old one from here.
// To switch it off later, do not delete this file: replace its content with  self.addEventListener('activate', () => self.registration.unregister());
const KEEP = 'offline-__VERSION__', PAGE = '/offline.html', FONT = '/offline-font.woff2', LOGO = '/offline-logo.webp';
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(KEEP), get = async u => { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(`${u} ${r.status}`); return r; };
  const put = async (name, r, type) => c.put(name, new Response(await r.blob(), { headers: { 'Content-Type': type } }));
  await put(PAGE, await get('/offline.html'), 'text/html; charset=utf-8');
  // nice to have: without these the page still works
  await Promise.allSettled([get('/logo.webp').then(r => put(LOGO, r, 'image/webp')), (async () => { const css = await (await fetch('https://fonts.googleapis.com/css2?family=Baloo+2:wght@400..800&display=swap')).text(), u = /\/\* latin \*\/[^}]*url\(([^)]+)\)/.exec(css); if (u) await put(FONT, await fetch(u[1]), 'font/woff2'); })()]);
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('offline-') && k !== KEEP) await caches.delete(k);
  if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const path = new URL(e.request.url).pathname, saved = async p => (await (await caches.open(KEEP)).match(p)) || Response.error();
  if (e.request.mode === 'navigate' && e.request.method === 'GET') e.respondWith((async () => { try { return (await Promise.resolve(e.preloadResponse).catch(() => null)) || await fetch(e.request); } catch { return saved(PAGE); } })());
  else if (new URL(e.request.url).origin === location.origin && (path === FONT || path === LOGO)) e.respondWith(saved(path));
});
