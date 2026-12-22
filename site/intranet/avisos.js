/* Avisos del portal: campana con la lista y avisos en la computadora o el teléfono (notificaciones push). */
(function(){
var VAPID='BN61yXp2DBMogz-pwKDce33rYNd876aOu1VqM4_C0QbdJvh9B7jCEvzqL1rMQ3b8jOE66dypQ8B8xuZ1ff9Un-w';
var A=null, IR=null, L=[], T=null, btn=null, pan=null, FA=null;
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function hace(t){var m=Math.round((Date.now()-new Date(t))/6e4);return m<1?'ahora':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':new Date(t).toLocaleDateString('es-MX',{day:'2-digit',month:'short'})}
function esIOS(){return/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)}
function instalada(){return window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}
function soporta(){return'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window}
function b64(s){var p='='.repeat((4-s.length%4)%4),r=atob((s+p).replace(/-/g,'+').replace(/_/g,'/')),o=new Uint8Array(r.length);for(var i=0;i<r.length;i++)o[i]=r.charCodeAt(i);return o}

function css(){if(document.getElementById('avCss'))return;var st=document.createElement('style');st.id='avCss';st.textContent=
 '.avB{position:fixed;top:14px;right:16px;z-index:30;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:rgba(23,26,32,.95);color:var(--tx,#fff);font-size:1.2rem;cursor:pointer;display:flex;align-items:center;justify-content:center}'+
 '.avB b{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;border-radius:10px;background:#ef4444;color:#fff;font:700 .72rem/20px Inter Tight,sans-serif;padding:0 5px}'+
 '.avP{position:fixed;top:66px;right:16px;z-index:31;width:min(380px,calc(100vw - 24px));max-height:min(70vh,560px);overflow:auto;background:#171a20;border:1px solid var(--line);border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.5);padding:12px}'+
 '.avP h4{margin:4px 6px 10px;font-size:1rem}.avI{padding:10px;border-radius:10px;cursor:pointer;border:1px solid transparent}.avI:hover{background:rgba(255,255,255,.04)}.avI.n{border-color:rgba(249,115,22,.35);background:rgba(249,115,22,.06)}'+
 '.avI b{display:block;font-size:.9rem}.avI b em{font-style:normal;color:var(--or,#FF7900)}.avI span{display:block;color:var(--tx3,#9aa);font-size:.82rem;margin-top:2px}.avI small{color:var(--tx3,#9aa);font-size:.72rem}'+
 '.avF{display:flex;flex-wrap:wrap;gap:6px;margin:0 4px 10px}.avF span{font-size:.75rem;padding:4px 10px;border-radius:999px;border:1px solid var(--line);cursor:pointer;color:var(--tx2)}.avF span.on{background:var(--or,#FF7900);color:#fff;border-color:transparent}.avF b{background:#ef4444;color:#fff;border-radius:8px;padding:0 5px;font-size:.68rem}'+
 '.avD{margin:10px 2px 2px;padding:10px;border-radius:10px;background:rgba(255,255,255,.03);font-size:.82rem;line-height:1.45}.avD .btn{margin-top:8px;width:100%}'+
 '@media (max-width:860px){.avB{top:12px;right:12px}.avP{top:62px;right:12px}}';document.head.appendChild(st)}

var VISTOS=null,AC=null;
function sonar(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();var t=AC.currentTime;[[880,0],[1175,.18],[880,.42],[1175,.6]].forEach(function(x){var o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=x[0];g.gain.setValueAtTime(0.0001,t+x[1]);g.gain.exponentialRampToValueAtTime(0.35,t+x[1]+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+x[1]+0.16);o.connect(g);g.connect(AC.destination);o.start(t+x[1]);o.stop(t+x[1]+0.18)})}catch(e){}
 try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
var TIT=null,TT=null;function parpadea(n){if(!TIT)TIT=document.title;clearInterval(TT);var k=0;TT=setInterval(function(){document.title=(k++%2)?TIT:'🔔 ('+n+') Aviso nuevo';if(!document.hidden&&k>6){clearInterval(TT);document.title=TIT}},1000)}
async function cargar(){try{var r=await A.sb.from('intra_notifs').select('*').order('creado',{ascending:false}).limit(30);if(!r.error){L=r.data||[];
 var nuevos=L.filter(function(x){return!x.leida&&VISTOS&&!VISTOS[x.id]});if(VISTOS===null)VISTOS={};L.forEach(function(x){VISTOS[x.id]=1});
 if(nuevos.length){sonar();parpadea(noLeidas());if(window.OFF&&OFF.aviso)OFF.aviso('🔔 '+nuevos[0].titulo,'ok')}
 pinta()}}catch(e){}}
// Aviso grande para activar notificaciones en cada dispositivo
async function invitar(){var e=await estadoPush();var b=document.getElementById('avInv');
 if(e.k==='on'||e.k==='no'){if(b)b.remove();return}
 try{if(sessionStorage.getItem('avInvNo'))return}catch(x){}
 if(!b){b=document.createElement('div');b.id='avInv';document.body.appendChild(b)}
 b.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:16px;z-index:60;width:min(560px,calc(100vw - 24px));background:#1f2430;border:2px solid #FF7900;border-radius:16px;padding:14px 16px;box-shadow:0 20px 50px rgba(0,0,0,.5);color:#fff;font-size:.9rem;line-height:1.45';
 b.innerHTML='<b style="font-size:1rem">🔔 Active las notificaciones en este '+(esIOS()||/android/i.test(navigator.userAgent)?'teléfono':'equipo')+'</b><br>Así le suena cada requisición, cotización o factura aunque tenga el portal cerrado, para que no se le pase nada.'+
  (e.k==='ios'?'<div style="margin-top:8px">En iPhone: abra el portal en <b>Safari</b> → <b>Compartir</b> → <b>Agregar a pantalla de inicio</b>. Luego ábralo desde ese ícono y toque <b>Activar</b>.</div>':
   e.k==='bloq'?'<div style="margin-top:8px">Están <b>bloqueadas</b> en este navegador: toque el candado junto a la dirección → Notificaciones → <b>Permitir</b> y recargue.</div>':'')+
  '<div style="display:flex;gap:8px;margin-top:10px">'+(e.k==='off'?'<button class="btn" id="avInvA" style="flex:1">Activar notificaciones</button>':'')+'<button class="btn ghost" id="avInvN">Ahora no</button></div>';
 var a=b.querySelector('#avInvA');if(a)a.onclick=async function(){await activar();invitar()};
 b.querySelector('#avInvN').onclick=function(){try{sessionStorage.setItem('avInvNo','1')}catch(x){}b.remove()}}
function noLeidas(){return L.filter(function(x){return!x.leida}).length}
function pinta(){if(!btn)return;var n=noLeidas();btn.innerHTML='🔔'+(n?'<b>'+(n>99?'99+':n)+'</b>':'');
 try{if(navigator.setAppBadge){n?navigator.setAppBadge(n):navigator.clearAppBadge()}}catch(e){}
 if(pan)panel()}

async function estadoPush(){
 if(esIOS()&&!instalada())return{k:'ios'};
 if(!soporta())return{k:'no'};
 if(Notification.permission==='denied')return{k:'bloq'};
 try{var reg=await navigator.serviceWorker.ready;var s=await reg.pushManager.getSubscription();return{k:s&&Notification.permission==='granted'?'on':'off'}}catch(e){return{k:'off'}}
}
async function activar(){
 try{
  var p=await Notification.requestPermission();if(p!=='granted'){aviso('No se activaron: el navegador no dio permiso.');return panel()}
  var reg=await navigator.serviceWorker.ready;var s=await reg.pushManager.getSubscription();
  if(!s)s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64(VAPID)});
  var j=s.toJSON();var u=A.me();
  var r=await A.sb.from('intra_push').upsert({endpoint:j.endpoint,user_id:u.user_id,p256dh:j.keys.p256dh,auth:j.keys.auth,dispositivo:(esIOS()?'iPhone/iPad':/android/i.test(navigator.userAgent)?'Android':'Computadora')+' · '+new Date().toLocaleDateString('es-MX')});
  if(r.error)throw r.error;
  aviso('Listo: este dispositivo ya recibe avisos.','ok');try{await A.sb.rpc('intra_push_prueba')}catch(x){}
 }catch(e){aviso('No se pudieron activar los avisos: '+(e.message||e))}
 panel();
}
function aviso(t,k){if(window.OFF&&OFF.aviso)OFF.aviso(t,k||'err');else alert(t)}

async function panel(){
 if(!pan){pan=document.createElement('div');pan.className='avP';document.body.appendChild(pan);
  setTimeout(function(){document.addEventListener('click',fuera,true)},0)}
 var e=await estadoPush();
 var dev={on:'<b>✅ Este dispositivo recibe avisos.</b><button class="btn ghost sm" id="avPrueba" style="margin-top:8px">Enviarme un aviso de prueba</button>',
  off:'<b>Reciba avisos en este dispositivo</b><br>Le llega un aviso aunque tenga el portal cerrado.<button class="btn" id="avAct">Activar avisos aquí</button>',
  bloq:'<b>Los avisos están bloqueados en este navegador.</b><br>Actívelos en la configuración del sitio (candado junto a la dirección) → Notificaciones → Permitir.',
  ios:'<b>Para recibir avisos en iPhone:</b><br>1. Abra el portal en <b>Safari</b>.<br>2. Toque <b>Compartir</b> (cuadro con flecha) → <b>Agregar a pantalla de inicio</b>.<br>3. Abra el portal desde ese ícono y toque la campana → <b>Activar avisos aquí</b>.',
  no:'<b>Este navegador no permite avisos.</b> Use Chrome, Edge o Safari actualizados.'}[e.k];
 var AR={};L.forEach(function(x){AR[areaDe(x.titulo)]=1});var ars=Object.keys(AR);if(FA&&!AR[FA])FA=null;
 var LV=L.filter(function(x){return!FA||areaDe(x.titulo)===FA});
 pan.innerHTML='<h4>Avisos</h4>'+(ars.length>1?'<div class="avF"><span data-a=""'+(!FA?' class="on"':'')+'>Todos</span>'+ars.map(function(a){var n=L.filter(function(x){return!x.leida&&areaDe(x.titulo)===a}).length;return'<span data-a="'+esc(a)+'"'+(FA===a?' class="on"':'')+'>'+esc(a)+(n?' <b>'+n+'</b>':'')+'</span>'}).join('')+'</div>':'')+(LV.length?LV.map(function(x){return'<div class="avI'+(x.leida?'':' n')+'" data-id="'+x.id+'" data-u="'+esc(x.url||'')+'"><b>'+esc(x.titulo).replace(/^([^·]+·)/,'<em>$1</em>')+'</b>'+(x.cuerpo?'<span>'+esc(x.cuerpo)+'</span>':'')+'<small>'+hace(x.creado)+'</small></div>'}).join(''):'<div class="avD">Todavía no tiene avisos.</div>')+
  (noLeidas()?'<button class="btn ghost sm" id="avTodas" style="margin:8px 2px;width:calc(100% - 4px)">Marcar todas como leídas</button>':'')+
  '<div class="avD">'+dev+'</div>';
 [].forEach.call(pan.querySelectorAll('.avF span'),function(s){s.onclick=function(ev){ev.stopPropagation();FA=s.dataset.a||null;panel()}});
 var b=pan.querySelector('#avAct');if(b)b.onclick=function(ev){ev.stopPropagation();activar()};
 var bp=pan.querySelector('#avPrueba');if(bp)bp.onclick=async function(ev){ev.stopPropagation();bp.disabled=true;var r=await A.sb.rpc('intra_push_prueba');bp.disabled=false;aviso(r.error?'No se pudo enviar: '+r.error.message:'Enviado. Debe llegarle en unos segundos aunque cierre el portal.',r.error?'err':'ok')};
 var t=pan.querySelector('#avTodas');if(t)t.onclick=async function(ev){ev.stopPropagation();await A.sb.rpc('intra_notifs_marcar',{todas:true});L.forEach(function(x){x.leida=true});pinta()};
 [].forEach.call(pan.querySelectorAll('.avI'),function(el){el.onclick=async function(){var id=+el.dataset.id;await A.sb.rpc('intra_notifs_marcar',{todas:false,nid:id});L.forEach(function(x){if(x.id===id)x.leida=true});ir(el.dataset.u);cerrar()}});
}
function ir(u){var h=String(u||'').split('#')[1];if(h&&IR)IR(h)}
function areaDe(t){var m=/^([^·]+)·/.exec(t||'');return m?m[1].trim():'General'}
function fuera(ev){if(pan&&!pan.contains(ev.target)&&ev.target!==btn&&!btn.contains(ev.target))cerrar()}
function cerrar(){if(pan){pan.remove();pan=null;document.removeEventListener('click',fuera,true)}pinta()}

window.AVISOS={init:function(api,irA){
 A=api;IR=irA;css();
 if(!btn){btn=document.createElement('button');btn.className='avB';btn.title='Avisos';btn.onclick=function(){pan?cerrar():panel()};document.body.appendChild(btn)}
 btn.style.display='';
 cargar();clearInterval(T);T=setInterval(cargar,30000);setTimeout(invitar,1500);
 if(!window.__avU){window.__avU=1;var un=function(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume()}catch(e){}document.removeEventListener('click',un,true)};document.addEventListener('click',un,true)}
 if(!window.__avF){window.__avF=1;document.addEventListener('visibilitychange',function(){if(!document.hidden&&A)cargar()});
  if('serviceWorker'in navigator)navigator.serviceWorker.addEventListener('message',function(ev){if(ev.data&&ev.data.tipo==='aviso'){cargar();if(ev.data.url)ir(ev.data.url)}})}
 // Si ya tenía avisos activados, renovar el registro por si cambió
 estadoPush().then(function(e){if(e.k==='on')navigator.serviceWorker.ready.then(function(r){return r.pushManager.getSubscription()}).then(function(s){if(!s)return;var j=s.toJSON();A.sb.from('intra_push').upsert({endpoint:j.endpoint,user_id:A.me().user_id,p256dh:j.keys.p256dh,auth:j.keys.auth})}).catch(function(){})});
},ocultar:function(){if(btn)btn.style.display='none';cerrar();clearInterval(T);var b=document.getElementById('avInv');if(b)b.remove()}};
})();
