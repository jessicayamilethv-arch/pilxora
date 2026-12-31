// Pilxora · © 2026 Jessica Velázquez. Todos los derechos reservados. Huella: PILXORA-JV-2026-C4B17E09
// Funciona sin internet: guarda la app en caché. Tus proyectos nunca pasan por aquí; viven en tu carpeta.
const C='pilxora-v1.0.0',A=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./favicon-32.png','./logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(A.map(u=>c.add(u).catch(()=>{})))))});
self.addEventListener('message',e=>{if(e.data==='skip')self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET')return;const u=new URL(q.url);if(u.origin!=location.origin)return;
 if(u.pathname.endsWith('/version.json')){e.respondWith(fetch(q).catch(()=>new Response('{}')));return}
 if(q.mode=='navigate'){e.respondWith(caches.match('./index.html').then(r=>r||fetch(q)));return}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q)))});
