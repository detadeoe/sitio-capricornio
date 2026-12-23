/* Guarda una copia de la intranet para poder abrirla aunque se vaya el internet.
   Siempre intenta primero la versión más nueva del servidor. */
var C='cap-intranet-v38';
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(C).then(function(c){return c.addAll(['/intranet/','/intranet/sb.js','/intranet/offline.js','/intranet/xlsx.min.js','/intranet/ing.js','/intranet/ref.js','/intranet/req.js','/intranet/buscar.js','/intranet/carga.js','/intranet/compras.js','/intranet/admin.js','/intranet/caseta.js','/intranet/almacen.js','/intranet/avisos.js','/intranet/tema.js','/intranet/iso.js','/intranet/rh.js','/intranet/rh_iso.js','/intranet/sgc.js','/intranet/carpetas.js','/intranet/iso_datos.js','/intranet/jszip.min.js','/intranet/app.js','/pdfjs/pdf.min.js','/intranet/mapa.js','/intranet/three/three.module.min.js','/intranet/three/OrbitControls.js'])}).catch(function(){}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){var u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!(u.pathname.indexOf('/intranet/')===0||u.pathname.indexOf('/pdfjs/')===0||u.pathname==='/intranet'))return;
 e.respondWith(fetch(e.request).then(function(r){if(r.ok){var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)})}return r}).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||caches.match('/intranet/')})}));
});

/* Avisos (notificaciones push) */
self.addEventListener('push',function(e){var d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'Capricornio',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'Capricornio',{body:d.body||'',icon:'/intranet/icon-192.png',badge:'/intranet/icon-192.png',tag:'cap-'+Date.now(),renotify:true,requireInteraction:true,silent:false,data:{url:d.url||'/intranet/'},vibrate:[300,150,300,150,300]})
  .then(function(){return self.clients.matchAll({type:'window',includeUncontrolled:true})}).then(function(cs){cs.forEach(function(c){c.postMessage({tipo:'aviso'})})}));
});
self.addEventListener('notificationclick',function(e){e.notification.close();var url=(e.notification.data&&e.notification.data.url)||'/intranet/';
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){for(var i=0;i<cs.length;i++){if(cs[i].url.indexOf('/intranet/')>=0&&'focus'in cs[i]){cs[i].postMessage({tipo:'aviso',url:url});return cs[i].focus()}}return self.clients.openWindow(url)}));
});
