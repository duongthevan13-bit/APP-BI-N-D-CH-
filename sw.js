/* FNF Conversion AI V5.4.0 offline application shell. */
const SHELL_CACHE='fnf-conversion-ai-shell-v5.4.0';
const PACK_CACHE='fnf-conversion-ai-packs-v5';
const SHELL_FILES=[
  './','./index.html','./FNF-Converter.html','./manifest.webmanifest',
  './FNF_KNOWLEDGE_BASE.json','./icon-192.png','./icon-512.png','./packs/manifest.json'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(SHELL_CACHE).then(cache=>cache.addAll(SHELL_FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith('fnf-conversion-ai-shell-')&&key!==SHELL_CACHE).map(key=>caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith((async()=>{
      try{const live=await fetch(request);const cache=await caches.open(SHELL_CACHE);cache.put('./index.html',live.clone());return live;}
      catch(_){const cache=await caches.open(SHELL_CACHE);return (await cache.match(request))||(await cache.match('./index.html'));}
    })());
    return;
  }
  event.respondWith((async()=>{
    const packRequest=url.pathname.includes('/packs/');
    const cache=await caches.open(packRequest?PACK_CACHE:SHELL_CACHE);
    let cached=await cache.match(request);
    if(packRequest&&!cached){const shell=await caches.open(SHELL_CACHE);cached=await shell.match(request);}
    if(cached)return cached;
    try{
      const response=await fetch(request);
      if(response.ok&&response.type==='basic'){
        const length=Number(response.headers.get('content-length')||0);
        if(!packRequest||!length||length<=25*1000*1000)cache.put(request,response.clone());
      }
      return response;
    }catch(error){throw error;}
  })());
});
