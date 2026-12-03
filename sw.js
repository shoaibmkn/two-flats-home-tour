const files=["./", "./app.webmanifest", "./geometry.js", "./home-192.png", "./home-512.png", "./index.html", "./plan.png", "./reel.mp4", "./tour.html", "./panoramas/0.js", "./panoramas/1.js", "./panoramas/10.js", "./panoramas/11.js", "./panoramas/12.js", "./panoramas/13.js", "./panoramas/14.js", "./panoramas/15.js", "./panoramas/16.js", "./panoramas/17.js", "./panoramas/18.js", "./panoramas/19.js", "./panoramas/2.js", "./panoramas/20.js", "./panoramas/21.js", "./panoramas/22.js", "./panoramas/23.js", "./panoramas/24.js", "./panoramas/25.js", "./panoramas/26.js", "./panoramas/27.js", "./panoramas/28.js", "./panoramas/29.js", "./panoramas/3.js", "./panoramas/30.js", "./panoramas/31.js", "./panoramas/32.js", "./panoramas/33.js", "./panoramas/34.js", "./panoramas/35.js", "./panoramas/36.js", "./panoramas/4.js", "./panoramas/5.js", "./panoramas/6.js", "./panoramas/7.js", "./panoramas/8.js", "./panoramas/9.js"];
const store='flats-tour-v1';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const c=await caches.open(store);if(await c.match('offline-ready')){const urls=['./index.html','./geometry.js','./plan.png'];const responses=await Promise.all(urls.map(url=>fetch(new Request(url,{cache:'reload'}))));if(responses.some(r=>!r.ok))throw Error('Balcony update unavailable');await c.put('./',responses[0].clone());await Promise.all(urls.map((url,i)=>c.put(url,responses[i])))}await self.clients.claim()})()));
self.addEventListener('message',e=>{if(e.data!=='save')return;e.waitUntil((async()=>{
 try{const c=await caches.open(store);for(const [i,url] of files.entries()){
 if(!await c.match(url))await c.add(url);
 e.source.postMessage('Saving '+Math.round((i+1)/files.length*100)+'%')}
 await c.put('offline-ready',new Response('1'));e.source.postMessage('Saved offline')
 }catch{e.source.postMessage('Retry download')}
})())});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(store),r=await c.match(e.request.url);
 if(!r)return fetch(e.request);const range=e.request.headers.get('range');
 if(!range)return r;const m=/^bytes=(\d+)-(\d*)$/.exec(range);if(!m)return r;
 const blob=await r.blob(),start=Number(m[1]),end=m[2]?Math.min(+m[2],blob.size-1):blob.size-1;
 if(start>end)return new Response(null,{status:416});
 return new Response(blob.slice(start,end+1),{status:206,headers:{'Content-Type':blob.type,'Content-Range':'bytes '+start+'-'+end+'/'+blob.size,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}})})())});
