const VERSION='pocket-gridiron-4b418b7d9e6836';
const names=['index.html','game.webmanifest','icon-192.png','icon-512.png'];
const abs=name=>new URL(name,self.registration.scope).href;
const files=new Set(names.map(abs));
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(VERSION);await cache.addAll([...files].map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('pocket-gridiron-')&&name!==VERSION)await caches.delete(name);await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url),scope=new URL(self.registration.scope);if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||(!files.has(r.url)&&r.mode!=='navigate'))return;
 if(r.mode==='navigate')event.respondWith((async()=>{try{const resp=await fetch(r);if(resp.ok)return resp;}catch{}return (await (await caches.open(VERSION)).match(abs('index.html')))||Response.error();})());
 else event.respondWith((async()=>{const cache=await caches.open(VERSION);return (await cache.match(r))||fetch(r);})());});
