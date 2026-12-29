// Sprema aplikaciju na mobitel da radi i bez interneta. Uz internet uzima najnoviju verziju.
const V='razglednice-29',F=["./", "index.html", "manifest.webmanifest", "ikone/ikona-180.png", "ikone/ikona-192.png", "ikone/ikona-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V),k=await c.match(e.request,{ignoreSearch:true});
  const n=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok&&!r.redirected)c.put(e.request,r.clone());return r});
  if(!k)return n;try{return await Promise.race([n,new Promise((_,j)=>setTimeout(j,2500))])}catch{return k}})())});
