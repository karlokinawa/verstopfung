const CACHE = 'stuhlgang-v16-2-2-20261217';
const FILES = ['./', './index.html', './manifest.webmanifest', './pill-180.png', './pill-192.png', './pill-512.png', './pill-1024.png', './senna-symbol.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k=>k.startsWith('stuhlgang-') && k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request=event.request,url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    try{
      const response=await fetch(request,{cache:'no-cache'});
      if(response.ok)await cache.put(request,response.clone());
      return response;
    }catch(err){
      const cached=await cache.match(request);
      if(cached)return cached;
      if(request.mode==='navigate'){
        const home=await cache.match('./index.html');
        if(home)return home;
      }
      throw err;
    }
  })());
});
