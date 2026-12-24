const C='monster-v2',FILES=["./", "index.html", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "monster-eat.mp4", "monster-happy.mp4", "monster-idle.mp4", "monster-wash.mp4", "monster.jpg", "v0.mp3", "v1.mp3", "v10.mp3", "v11.mp3", "v12.mp3", "v13.mp3", "v14.mp3", "v2.mp3", "v3.mp3", "v4.mp3", "v5.mp3", "v6.mp3", "v7.mp3", "v8.mp3", "v9.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('monster-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);
    if(r.mode==='navigate'){try{const n=await fetch(r);if(n.ok)c.put('index.html',n.clone());return n}catch(x){return c.match('index.html')}}
    const hit=await c.match(r.url,{ignoreSearch:true});if(!hit)return fetch(r);
    const m=/bytes=(\d+)-(\d*)/.exec(r.headers.get('range')||'');if(!m)return hit;
    const b=await hit.blob(),a=+m[1],z=m[2]?Math.min(+m[2],b.size-1):b.size-1;
    return new Response(b.slice(a,z+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type'),'Content-Range':'bytes '+a+'-'+z+'/'+b.size,'Content-Length':z-a+1}})})())});
