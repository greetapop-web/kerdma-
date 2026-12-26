/* เล่นได้แม้ไม่มีเน็ต: มีเน็ตใช้ไฟล์ล่าสุด ไม่มีเน็ตใช้ไฟล์ที่เก็บไว้ */
const V='kerdma-0fa3abc1',FILES=["./", "index.html", "fonts.css", "manifest.webmanifest", "install.js", "icon2-180.png", "icon2-192.png", "events.js", "random.js", "lab.js", "modes.js", "history.js", "more.js", "life.js", "world.js", "tale.js", "act.js", "food.js", "nomad.js", "fam.js", "place.js", "asset.js", "edu.js", "love.js", "veh.js", "trip.js", "pix.js", "survdata.js", "surv.js", "core.js", "noto-serif-thai-thai-600-normal.woff2", "noto-serif-thai-latin-600-normal.woff2", "noto-sans-thai-looped-thai-400-normal.woff2", "noto-sans-thai-looped-latin-400-normal.woff2", "noto-sans-thai-looped-thai-600-normal.woff2", "noto-sans-thai-looped-latin-600-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kerdma-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const saved=()=>caches.match(e.request,{ignoreSearch:true});
 if(/\.(woff2|png)$/.test(e.request.url))return e.respondWith(saved().then(r=>r||fetch(e.request)));
 e.respondWith(Promise.race([fetch(e.request),new Promise((_,x)=>setTimeout(x,4000))]).then(r=>r.ok?r:saved().then(c=>c||r)).catch(()=>saved().then(c=>c||fetch(e.request))))});
