const C='rotaclara-v1';
const APP=['./','index.html','manifest.json','icone-192.png','icone-512.png'];
const OCR=['ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-simd-lstm.wasm.js','ocr/por.traineddata.gz'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(async c=>{await c.addAll(APP);await Promise.allSettled(OCR.map(u=>c.add(u)))}));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('rotaclara-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const save=r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,copy)))}return r};
const cached=()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}));
e.respondWith(u.pathname.includes('/ocr/')?cached().then(r=>r||fetch(e.request).then(save)):fetch(e.request).then(save).catch(cached))});
