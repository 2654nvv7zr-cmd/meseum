// Houdt de app zelf bij, zodat Meseum ook opent zonder bereik. Geen gegevens en geen foto's van leden.
const N='meseum-app-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith('meseum-app-')&&k!==N).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
 e.respondWith((async()=>{const c=await caches.open(N),k=u.origin+u.pathname,net=fetch(r).then(a=>{if(a.ok)c.put(k,a.clone());return a}),oud=()=>c.match(k);
  if(/\.(woff2|png|json|webp)$/.test(u.pathname)){const o=await oud();if(o){net.catch(()=>{});return o}return net}
  try{return await Promise.race([net,new Promise((_,f)=>setTimeout(f,5000))])}catch{return await oud()||net}})())});
