self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset="utf-8"><h3>Tidak ada koneksi internet.</h3>',{headers:{'Content-Type':'text/html'}})));});
