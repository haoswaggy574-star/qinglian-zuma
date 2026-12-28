const name='zuma-courtyard-3d-jade12';
self.oninstall=e=>e.waitUntil(self.skipWaiting());
self.onactivate=e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('zuma-courtyard-3d-')&&key!==name)await caches.delete(key);
 await self.clients.claim();
})());
self.onfetch=e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const isDoc=r.mode==='navigate'||r.destination==='document';
 if(!isDoc){
  e.respondWith(caches.match(r).then(hit=>{
   const net=fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(name).then(c=>c.put(r,copy)).catch(()=>{}))}return res}).catch(()=>hit||Response.error());
   return hit||net;
  }));
  return;
 }
 e.respondWith(Promise.race([
  fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(name).then(c=>c.put(r,copy)).catch(()=>{}))}return res}),
  new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),2500))
 ]).catch(async()=>await caches.match(r)||fetch(r).catch(()=>Response.error())));
};
