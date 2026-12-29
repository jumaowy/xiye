const cacheName='xiye-pages-783fcb59bea2',files=["./", "manifest.webmanifest", "icon180.png", "icon192.png", "icon512.png", "pdf.mjs", "pdf.worker.mjs", "zip.js", "cfb.js"]
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('xiye-pages-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
 const key=e.request.mode==='navigate'?'./':e.request
 e.respondWith(caches.open(cacheName).then(async c=>{
 if(key!=='./'){const hit=await c.match(key);if(hit)return hit}
 try{return await fetch(e.request)}catch{return (await c.match(key))||Response.error()}
 }))
})
