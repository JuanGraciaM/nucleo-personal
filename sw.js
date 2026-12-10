'use strict';
// Cache only public, versioned UI assets. Never cache Auth, API requests or personal data.
const CACHE='nucleo-personal-v0.9.0';
const assets=['./','./index.html','./app.js','./app.css','./src/styles/tokens.css','./icon.svg','./brand.svg','./manifest.webmanifest'];
const urls=new Set(assets.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('nucleo-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!urls.has(event.request.url))return;event.respondWith(fetch(event.request).then(r=>{if(r.ok){const copy=r.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(event.request,copy)));}return r}).catch(()=>caches.match(event.request).then(r=>r||Response.error())))});
