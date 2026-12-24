const CACHE_NAME="kerriplay-shell-v20261224-1";
const APP_SCOPE="/KerriGame-/";

self.addEventListener("install",event=>{
 event.waitUntil((async()=>{await self.skipWaiting()})());
});

self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith("kerriplay-shell-")&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});

self.addEventListener("message",event=>{
 if(event.data&&event.data.type==="SKIP_WAITING")self.skipWaiting();
});

self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(!url.pathname.startsWith(APP_SCOPE))return;

 event.respondWith((async()=>{
  const cache=await caches.open(CACHE_NAME);
  try{
   const fresh=await fetch(new Request(request,{cache:"no-store"}));
   if(fresh&&fresh.ok&&fresh.type==="basic"){
    await cache.put(request,fresh.clone());
   }
   return fresh;
  }catch(error){
   const cached=await cache.match(request);
   if(cached)return cached;
   if(request.mode==="navigate"){
    const fallback=await cache.match(new URL("./",self.registration.scope).href);
    if(fallback)return fallback;
   }
   throw error;
  }
 })());
});
