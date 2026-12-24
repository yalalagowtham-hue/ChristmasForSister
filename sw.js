self.addEventListener("fetch",e=>{
if(e.request.method!=="GET")return;
e.respondWith(caches.open("x2").then(c=>fetch(e.request)
.then(r=>{if(r.ok)c.put(e.request,r.clone());return r})
.catch(()=>c.match(e.request))))});
