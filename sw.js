/* Flash Air – Service Worker: speichert die App für die Nutzung ohne Internet */
const CACHE='flash-air-v3';
const FILES=["./", "apple-touch-icon.png", "data.js", "favicon-32.png", "fonts.css", "game.js", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "icon.svg", "index.html", "inter-latin-400-normal.woff2", "inter-latin-500-normal.woff2", "inter-latin-600-normal.woff2", "manifest.webmanifest", "model.js", "ops.js", "outfit-latin-500-normal.woff2", "outfit-latin-600-normal.woff2", "outfit-latin-700-normal.woff2", "style.css", "ui.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
