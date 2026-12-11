const C='not-defteri-v3',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const page=e.request.mode==='navigate'||e.request.destination==='document';
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request);
  const net=fetch(e.request,page?{cache:'no-store'}:undefined).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());return r});
  if(page)return net.catch(()=>hit||c.match('index.html'));
  return hit||net.catch(()=>hit)}))});
