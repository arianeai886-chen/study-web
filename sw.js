/* 有網路時一律拿最新版；沒有網路時用上次存下的版本 */
const C="web-v1",F=["./","app.bin","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||!u.href.startsWith(self.registration.scope))return;
  const k=e.request.mode==="navigate"?"./":e.request;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const x=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(k,x)));}return r;}).catch(()=>caches.match(k,{ignoreSearch:true})));});
