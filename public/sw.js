const CACHE='wd-shell-1.0.0',FONT='https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700&display=swap';
const SHELL=['/index.html','/home.html','/projects.html','/packages.html','/settings.html','/manifest.json','/assets/logo.jpg'];

self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})));
 try{const r=await fetch(FONT);await c.put(FONT,r.clone());await c.addAll([...(await r.text()).matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]))}catch{}})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('wd-')&&n!==CACHE)await caches.delete(n);await clients.claim()})()));
self.addEventListener('message',e=>e.data==='skip'&&skipWaiting());
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const own=u.origin===location.origin,path=u.pathname==='/'?'/index.html':u.pathname;
 if(own&&SHELL.includes(path))e.respondWith(caches.open(CACHE).then(async c=>await c.match(path)||fetch(e.request)));
 else if(u.host.startsWith('fonts.g'))e.respondWith(caches.open(CACHE).then(async c=>await c.match(e.request)||fetch(e.request)))});
