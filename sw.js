
const CACHE='gilda-pro-offline-60';

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>
    c.add(new URL('index.html',self.registration.scope).href)
  ));
  self.skipWaiting();
});

self.addEventListener('activate',e=>
  e.waitUntil(self.clients.claim())
);

self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||
     e.request.mode!=='navigate'||
     new URL(e.request.url).origin!==self.location.origin)return;

  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){
      const copy=r.clone();
      e.waitUntil(caches.open(CACHE).then(c=>
        c.put(new URL('index.html',self.registration.scope).href,copy)
      ));
    }
    return r;
  }).catch(()=>caches.match(
    new URL('index.html',self.registration.scope).href
  )));
});
