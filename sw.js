// opens instantly and without a connection; the page itself asks for fresh data
const C='ob-12',F=['./','manifest.webmanifest','icon-192.png','ob-192.png','idt-192.png','poppins-500.woff2','poppins-700.woff2','poppins-800.woff2'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='push').map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.mp4'))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
// a message from Claude G. Every one must show something, or the phone turns notifications off
addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil((async()=>{await registration.showNotification(d.title||'Oddbrain',{body:d.body||'There is an update.',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||undefined});
try{const s=await registration.pushManager.getSubscription();if(s)await(await caches.open('push')).put('got',new Response(s.endpoint))}catch{}
for(const w of await clients.matchAll({type:'window'}))w.postMessage('got')})())});
addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(w=>w.length?w[0].focus():clients.openWindow('./')))});
