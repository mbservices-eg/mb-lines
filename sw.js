const V='mbl-v3';
const FILES=['./','index.html','logo.svg','icon-192.png','icon-512.png','apple-touch-icon.png','manifest.webmanifest',
 'fonts/Tajawal-Regular.ttf','fonts/Tajawal-Medium.ttf','fonts/Tajawal-Bold.ttf','fonts/Tajawal-ExtraBold.ttf'];

self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  const c=await caches.open(V);
  await Promise.all(FILES.map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  const ks=await caches.keys();
  await Promise.all(ks.filter(x=>x!==V).map(x=>caches.delete(x)));
  await self.clients.claim();
 })());
});
/* network first, always bypassing the HTTP cache, so a new publish is picked up on the next load.
   the cache is only a fallback for offline use. */
self.addEventListener('fetch',e=>{
 const r=e.request;
 let u;try{u=new URL(r.url)}catch(_){return}
 if(r.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{
  try{
   const res=await fetch(r,{cache:'no-store'});
   if(res&&res.status===200&&res.type==='basic'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp)).catch(()=>{})}
   return res;
  }catch(_){
   const m=await caches.match(r,{ignoreSearch:true});
   if(m)return m;
   if(r.mode==='navigate'){const i=await caches.match('index.html',{ignoreSearch:true});if(i)return i}
   return new Response('',{status:504,statusText:'offline'});
  }
 })());
});
