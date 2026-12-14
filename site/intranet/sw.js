/* Guarda una copia de la intranet para poder abrirla aunque se vaya el internet.
   Siempre intenta primero la versión más nueva del servidor. */
var C='cap-intranet-v4';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['/intranet/','/intranet/sb.js','/intranet/offline.js','/intranet/xlsx.min.js','/intranet/ing.js','/intranet/ref.js','/intranet/app.js','/pdfjs/pdf.min.js','/intranet/mapa.js','/intranet/three/three.module.min.js','/intranet/three/OrbitControls.js'])}).catch(function(){}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!(u.pathname.indexOf('/intranet/')===0||u.pathname.indexOf('/pdfjs/')===0||u.pathname==='/intranet'))return;
 e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('/intranet/')})}));
});
