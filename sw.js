const C='rm2',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.oninstall=e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim()));
const tmo=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(()=>j(new Error('t')),ms))]);
async function upd(req,old){try{const r=await tmo(fetch(req),20000);if(!r.ok)return;
if(old&&req.mode=='navigate'){const a=await old.clone().text(),b=await r.clone().text();if(a!==b)(await self.clients.matchAll()).forEach(x=>x.postMessage('nueva'))}
await (await caches.open(C)).put(req,r)}catch(e){}}
self.onfetch=e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;let fin;
const p=(async()=>{const old=await caches.match(e.request)||(e.request.mode=='navigate'?await caches.match('index.html'):undefined);
if(old){fin=upd(e.request,old);return old}
try{const r=await tmo(fetch(e.request),8000);if(r.ok)(await caches.open(C)).put(e.request,r.clone());return r}catch(x){return Response.error()}})();
e.respondWith(p);e.waitUntil(p.then(()=>fin))};
