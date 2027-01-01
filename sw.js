const C='train-v93final-food',F=['./','manifest.webmanifest','icon-180.png','icon-512.png','food.js','extra.js','sdk/firebase-app-compat.js','sdk/firebase-auth-compat.js','sdk/firebase-database-compat.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||!q.url.startsWith(location.origin)||new URL(q.url).pathname.startsWith('/__/'))return;
const net=fetch(q).then(r=>{if(r.ok&&!r.redirected){const x=r.clone();caches.open(C).then(c=>c.put(q,x))}return r});
// pages: newest first, cache only when offline
if(q.mode==='navigate'){e.respondWith(net.catch(()=>caches.match(q).then(m=>m||caches.match('./'))));return}
e.respondWith(caches.match(q).then(m=>{if(m){net.catch(()=>{});return m}return net}))});
