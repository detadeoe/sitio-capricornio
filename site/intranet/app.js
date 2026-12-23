(function(){
'use strict';
var SB_URL='https://fqtpohdevmycchiyvdzi.supabase.co';
var SB_KEY='sb_publishable_Ifq_v6sDYar2iswegewsQA_epoD5VOa';
// la sesión vive solo en esta pestaña: al cerrar el navegador se cierra la sesión
var sb=supabase.createClient(SB_URL,SB_KEY,{auth:{storage:window.sessionStorage,persistSession:true,autoRefreshToken:true,detectSessionInUrl:true,storageKey:'cap-intra'},global:{fetch:(window.OFF?OFF.fetch:window.fetch.bind(window))}});
var BUCKET='intranet';
var AREAS=[
 {id:'direccion',n:'Dirección',d:'Resúmenes, indicadores y documentos de dirección.'},
 {id:'ingenieria',n:'Ingeniería',d:'Planos, cotizaciones técnicas, memorias de cálculo y fotos de proyectos.'},
 {id:'calidad',n:'Calidad',d:'Inspecciones, certificados, reportes dimensionales y no conformidades.'},
 {id:'administracion',n:'Administración',d:'Facturación, cobranza, contratos y documentos administrativos.'},
 {id:'compras',n:'Compras',d:'Órdenes de compra, proveedores y cotizaciones recibidas.'},
 {id:'almacen',n:'Almacén',d:'Herramienta: catálogo, entregas a trabajadores y regresos.'},
 {id:'rh',n:'Recursos Humanos',d:'Expedientes, contratos, capacitación y vacantes.'},
 {id:'refacciones',n:'Refacciones',d:'Inventario, venta y control de refacciones.'},
 {id:'caseta',n:'Caseta',d:'Registro de todo lo que entra y sale de la planta.'}
];
var MODULOS={
 direccion:['Resumen general','Indicadores','Documentos'],
 ingenieria:['Documentos','Cotizaciones','Proyectos','Fotos de trabajos'],
 calidad:['Documentos','Inspecciones','Certificados'],
 administracion:['Documentos','Facturación','Cobranza'],
 compras:['Documentos','Órdenes de compra','Proveedores'],
 almacen:['Herramienta','Entregas','Regresos'],
 rh:['Documentos','Expedientes','Capacitación'],
 refacciones:['Documentos','Inventario','Ventas y cotizaciones','Entradas y salidas'],
 caseta:['Entradas','Salidas']
};
var ME=null, CUR=null, PATH='';
var $=function(id){return document.getElementById(id)};
function show(v){['vLogin','vEnroll','vMfa','vReset','vNo','vApp'].forEach(function(x){$(x).classList.toggle('hide',x!==v)})}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function msg(e){var m=(e&&e.message)||String(e||'');
 if(/Invalid login/i.test(m))return'Correo o contraseña incorrectos.';
 if(/Invalid TOTP|invalid.*code/i.test(m))return'Código incorrecto o vencido. Intente con el siguiente.';
 if(/rate limit|too many/i.test(m))return'Demasiados intentos. Espere unos minutos.';
 return m||'Ocurrió un error.'}
function log(accion,detalle){sb.from('intra_bitacora').insert({accion:accion,detalle:detalle||null}).then(function(){})}

// ---------- flujo de acceso ----------
async function route(){
 var s=(await sb.auth.getSession()).data.session;
 if(!s){show('vLogin');return}
 if(location.hash.indexOf('type=recovery')>=0||sessionStorage.getItem('cap-recovery')){show('vReset');return}
 var aal=(await sb.auth.mfa.getAuthenticatorAssuranceLevel()).data;
 var sinMfa=false;if(aal.currentLevel!=='aal2'){var rm=await sb.rpc('intra_miembro');sinMfa=!!(rm.data&&rm.data.sin_mfa)}
 if(aal.currentLevel!=='aal2'&&!sinMfa){
   var f=(await sb.auth.mfa.listFactors()).data;
   var totp=(f&&f.totp||[]).filter(function(x){return x.status==='verified'});
   if(totp.length){show('vMfa');$('cMfa').value='';$('cMfa').focus();return}
   return enroll();
 }
 var r=await sb.rpc('intra_miembro');
 if(r.error||!r.data||!r.data.email){show('vNo');return}
 ME=r.data; await cargarNombres(); start();
}
$('fLogin').addEventListener('submit',async function(ev){ev.preventDefault();
 $('eLogin').textContent='';$('bLogin').disabled=true;
 var r=await sb.auth.signInWithPassword({email:$('em').value.trim(),password:$('pw').value});
 $('bLogin').disabled=false;
 if(r.error){$('eLogin').textContent=msg(r.error);return}
 $('pw').value='';route();
});
$('aOlvide').addEventListener('click',async function(ev){ev.preventDefault();
 var e=$('em').value.trim(); if(!e){$('eLogin').textContent='Escriba su correo y vuelva a dar clic.';return}
 await sb.auth.resetPasswordForEmail(e,{redirectTo:location.origin+'/intranet/'});
 $('eLogin').textContent='Si el correo está registrado, le llegará un enlace para cambiar su contraseña.';
});
var enrollId=null;
async function enroll(){
 show('vEnroll');$('eEnroll').textContent='';
 var f=(await sb.auth.mfa.listFactors()).data;
 // limpiar intentos de alta sin terminar
 for(var x of (f&&f.all||[])){ if(x.status!=='verified') await sb.auth.mfa.unenroll({factorId:x.id}); }
 var r=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Capricornio '+Date.now(),issuer:'Capricornio'});
 if(r.error){$('eEnroll').textContent=msg(r.error);return}
 enrollId=r.data.id;
 var q=r.data.totp.qr_code||'',k=q.indexOf('<svg');
 var svg=k>=0?q.slice(k):'';
 if(!svg&&q.indexOf(';base64,')>0){try{svg=atob(q.split(';base64,')[1])}catch(e){}}
 if(!svg){try{svg=decodeURIComponent(q.replace(/^data:image\/svg\+xml[^,]*,/,''))}catch(e){}}
 var img=document.createElement('img');img.alt='Código QR';
 img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 $('qr').innerHTML='';$('qr').appendChild(img);
 $('secret').textContent='Clave manual: '+r.data.totp.secret;
 $('cEn').value='';$('cEn').focus();
}
$('fEnroll').addEventListener('submit',async function(ev){ev.preventDefault();
 var r=await sb.auth.mfa.challengeAndVerify({factorId:enrollId,code:$('cEn').value.trim()});
 if(r.error){$('eEnroll').textContent=msg(r.error);return}
 log('activo_2fa');route();
});
$('fMfa').addEventListener('submit',async function(ev){ev.preventDefault();
 var f=(await sb.auth.mfa.listFactors()).data;
 var t=(f.totp||[]).filter(function(x){return x.status==='verified'})[0];
 var r=await sb.auth.mfa.challengeAndVerify({factorId:t.id,code:$('cMfa').value.trim()});
 if(r.error){$('eMfa').textContent=msg(r.error);return}
 route();
});
$('fReset').addEventListener('submit',async function(ev){ev.preventDefault();
 var a=$('np').value,b=$('np2').value;
 if(a!==b){$('eReset').textContent='Las contraseñas no coinciden.';return}
 if(a.length<12){$('eReset').textContent='Mínimo 12 caracteres.';return}
 var r=await sb.auth.updateUser({password:a});
 if(r.error){$('eReset').textContent=msg(r.error);return}
 sessionStorage.removeItem('cap-recovery');history.replaceState(null,'',location.pathname);
 log('cambio_contrasena');route();
});
document.addEventListener('click',function(ev){ if(ev.target.closest('.aSalir')){ev.preventDefault();salir()} });
async function salir(sinPreguntar){
  if(window.OFF&&!sinPreguntar){var n=await OFF.pendientes();if(n&&!confirm('Hay '+n+' cambio(s) guardados en este equipo que aún no se envían (sin internet).\n\nNo se pierden: se enviarán la próxima vez que entre en este equipo.\n\n¿Cerrar sesión de todos modos?'))return}
  if(ME)log('salida'); ME=null; if(window.AVISOS)AVISOS.ocultar(); if(window.OFF)await OFF.salir(); try{await sb.auth.signOut()}catch(e){} sessionStorage.clear(); show('vLogin'); }
sb.auth.onAuthStateChange(function(evt){ if(evt==='PASSWORD_RECOVERY'){sessionStorage.setItem('cap-recovery','1');show('vReset')} });

// cierre automático por inactividad (20 min)
var idle; function tick(){clearTimeout(idle);idle=setTimeout(function(){if(ME){alertarSalida()}},20*60*1000)}
function alertarSalida(){salir(true).then(function(){$('eLogin').textContent='Su sesión se cerró por inactividad.'})}
['click','keydown','mousemove','touchstart'].forEach(function(e){document.addEventListener(e,tick,{passive:true})});

async function verCola(){var L=await OFF.cola();if(!L.length)return;var ue=OFF.ultimoError();
 function que(x){var t=(x.url.split('/v1/')[1]||x.url).split('?')[0];var b='';try{var j=JSON.parse(x.body||'null');b=JSON.stringify(Array.isArray(j)?j[0]:j)}catch(e){b=x.body||''}
  return{t:(x.tipo==='archivo'?'Archivo · ':x.method==='POST'?'Alta · ':x.method==='PATCH'?'Cambio · ':x.method==='DELETE'?'Borrado · ':'')+t.replace(/^object\/[^/]+\//,'').slice(0,70),b:b.slice(0,200)}}
 var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl"><div class="mono">En este equipo</div><h3>Cambios por enviar</h3><p style="color:var(--tx2);font-size:.9rem">Son cambios que usted hizo y que este equipo todavía no logra mandar al servidor. Se mandan solos en orden; si uno se atora, los demás esperan.</p>'+
  (ue?'<div style="border:1px solid rgba(239,68,68,.5);border-radius:10px;padding:8px 12px;color:#FCA5A5;font-size:.85rem;margin-bottom:8px">Último intento: '+esc(ue)+'</div>':'')+
  L.map(function(x){var q=que(x);return'<div style="border:1px solid var(--line2);border-radius:12px;padding:10px 12px;margin:8px 0;font-size:.82rem"><b>'+esc(q.t)+'</b> <span style="color:var(--tx3)">'+new Date(x.creado).toLocaleString('es-MX')+'</span><div style="color:var(--tx2);margin:4px 0;word-break:break-all">'+esc(q.b)+'</div><button class="btn ghost sm" data-d="'+x.id+'">Descartar este cambio</button></div>'}).join('')+
  '<div class="acts"><button class="btn ghost" id="cX">Cerrar</button><button class="btn" id="cE">Enviar ahora</button></div></div>';
 document.body.appendChild(o);o.querySelector('#cX').onclick=function(){o.remove()};
 o.querySelector('#cE').onclick=async function(){this.disabled=true;this.textContent='Enviando…';await OFF.enviar();o.remove();if((await OFF.pendientes())>0)verCola()};
 o.onclick=async function(e){var b=e.target.closest('[data-d]');if(b&&confirm('¿Descartar este cambio? No se guardará.')){await OFF.descartar(+b.dataset.d);b.parentNode.remove()}};
}
async function verErrores(){if(!window.OFF)return;var L=(await OFF.errores()).filter(function(x){return ME&&x.uid===ME.user_id});if(!L.length)return verCola();
 var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl"><div class="mono">Atención</div><h3>Cambios que no se pudieron guardar</h3><p style="color:var(--tx2);font-size:.9rem">El servidor rechazó estos cambios hechos sin internet (por ejemplo, un folio que otra persona registró primero). Revíselos y captúrelos de nuevo si hace falta; después márquelos como revisados.</p>'+
  L.map(function(x){var b='';try{var j=JSON.parse(x.body||'null');b=JSON.stringify(Array.isArray(j)?j[0]:j).slice(0,220)}catch(e){b=(x.body||'').slice(0,220)}
   return'<div style="border:1px solid var(--line2);border-radius:12px;padding:10px 12px;margin:10px 0;font-size:.82rem"><b>'+esc(x.method)+' · '+esc(x.url.split('/v1/')[1]||x.url).slice(0,60)+'</b> <span style="color:var(--tx3)">'+new Date(x.creado).toLocaleString('es-MX')+'</span><div style="color:var(--tx2);margin:4px 0;word-break:break-all">'+esc(b)+'</div><div style="color:#FCA5A5">'+esc(x.detalle||('Error '+x.status))+'</div><button class="btn ghost sm" data-ok="'+x.id+'" style="margin-top:6px">Revisado</button></div>'}).join('')+
  '<div class="acts"><button class="btn ghost" id="eX">Cerrar</button></div></div>';
 document.body.appendChild(o);o.querySelector('#eX').onclick=function(){o.remove()};
 o.onclick=async function(e){var b=e.target.closest('[data-ok]');if(b){await OFF.borrarError(+b.dataset.ok);b.parentNode.remove()}};
}
window.addEventListener('unhandledrejection',function(e){var m=(e.reason&&e.reason.message)||String(e.reason||'');if(/fetch|network/i.test(m))return;if(window.OFF)OFF.aviso('Ocurrió un error: '+m.slice(0,120),'err');try{if(ME)log('error_js',m.slice(0,300))}catch(x){}});
window.addEventListener('error',function(e){if(!e.message)return;if(window.OFF)OFF.aviso('Ocurrió un error: '+String(e.message).slice(0,120),'err');try{if(ME)log('error_js',String(e.message).slice(0,300)+' @'+(e.filename||'').split('/').pop()+':'+e.lineno)}catch(x){}});
// ---------- portal ----------
function esDir(){return ME&&(ME.rol==='direccion'||ME.rol==='ruedita'||ME.departamento==='direccion')}
function areaN(id){var a=AREAS.filter(function(x){return x.id===id})[0];return a?a.n:id}
function start(){
 show('vApp');tick();
 if(window.OFF){OFF.inicio(ME.user_id,async function(){var s=(await sb.auth.getSession()).data.session;return s&&s.access_token});
  if(!$('netst')){var ns=document.createElement('div');ns.id='netst';ns.className='netst';var w=document.querySelector('.who');w.insertBefore(ns,w.querySelector('.aSalir'));
   ns.onclick=verErrores;
   OFF.escucha(function(e){var er=(e.errores||[]).filter(function(x){return x.uid===ME.user_id});ns.className='netst'+(er.length?' err':(!e.online||e.pendientes)?' off':'');
    ns.innerHTML='<i></i><span>'+(er.length?er.length+' cambio(s) no se pudieron guardar · ver':!e.online?'Sin internet · '+(e.pendientes?e.pendientes+' cambio(s) guardados en este equipo':'puede seguir trabajando'):e.enviando?'Enviando cambios…':e.pendientes?e.pendientes+' cambio(s) por enviar · ver':'En línea · todo guardado')+'</span>'})}}
 if(!sessionStorage.getItem('cap-logged')){log('ingreso');sessionStorage.setItem('cap-logged','1')}
 $('wNombre').textContent=ME.nombre;
 $('wDepto').textContent=areaN(ME.departamento)+(ME.rol==='jefe'?' · Jefe de área':ME.rol==='direccion'?' · Dirección':ME.rol==='ruedita'?' · Ruedita de entrenamiento (ve todo; solo modifica Compras y Almacén)':'');
 var veMapa=esDir()||MAPA_DEPTOS.indexOf(ME.departamento)>=0;
 var items=(veMapa?[{id:'mapa',n:'Mapa de planta'}]:[]).concat(esDir()?[{id:'resumen',n:'Resumen general'}].concat(AREAS):AREAS.filter(function(a){return a.id===ME.departamento}));
 $('navs').innerHTML=items.map(function(a){return'<div class="nav" data-a="'+a.id+'"><i></i>'+esc(a.n)+'</div>'}).join('');
 function irA(hh){var p=String(hh||'').split('/'),a=p[0];if(p[1]==='doc'&&p[2])window.REFA_ABRIR=+p[2];if(items.some(function(x){return x.id===a})){open(a);return true}return false}
 var h=(location.hash||'').slice(1);
 if(!(h&&irA(h)))open(veMapa?'mapa':(esDir()?'resumen':ME.departamento));
 if(window.AVISOS)AVISOS.init(api(),irA);
}
$('navs').addEventListener('click',function(ev){var n=ev.target.closest('.nav');if(n){open(n.dataset.a);$('side').classList.remove('open')}});
$('bMenu').addEventListener('click',function(){$('side').classList.toggle('open')});
function open(a){
 CUR=a;PATH='';
 [].forEach.call(document.querySelectorAll('.nav'),function(n){n.classList.toggle('on',n.dataset.a===a)});
 if(a==='resumen')return resumen();
 if(a==='mapa')return mapaPlanta();
 area(a);
}
// Mapa de planta: lo primero que ve quien entra (Dirección y las áreas de esta lista)
var MAPA_DEPTOS=['ingenieria','calidad','rh'];
function mapaPlanta(){
 $('view').innerHTML='<div class="top"><div><div class="mono">Planta</div><h2>Mapa de <em>planta</em></h2></div></div><div id="mapaBox"></div>';
 var go=function(){if(CUR!=='mapa')return;sb.rpc('intra_mapa_estado').then(function(r){if(CUR!=='mapa')return;try{MAPA.render($('mapaBox'),{estado:r.data||{}})}catch(e){$('mapaBox').innerHTML='<div class="empty">No se pudo abrir el mapa en este equipo: '+esc(e.message||String(e))+'</div>'}})};
 if(window.MAPA)go();else{$('mapaBox').innerHTML='<div class="empty">Cargando mapa…</div>';window.addEventListener('mapa-listo',go,{once:true})}
}
function api(){return{sb:sb,$:$,esc:esc,log:log,esDir:esDir,me:function(){return ME},nombres:NOMBRES,docs:docs}}
function direccion(){
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Dirección</h2></div></div>'+
  '<p style="color:var(--tx2);margin:-10px 0 24px">Herramientas de Dirección para ver toda la empresa.</p>'+
  '<div class="grid" id="dirAcc">'+
   '<div class="card" style="cursor:pointer" data-go="resumen"><span class="tag">Abrir</span><h3>Resumen general</h3><p>Números del año, gráficas y bitácora de accesos.</p></div>'+
   '<div class="card" style="cursor:pointer" data-go="ind"><span class="tag">Abrir</span><h3>Indicadores de Ingeniería</h3><p>Cotizaciones, clientes, entregas y comparativo por ingeniero.</p></div>'+
   '<div class="card" style="cursor:pointer" data-go="mapa"><span class="tag">Abrir</span><h3>Mapa de planta</h3><p>La planta en 3D: qué máquinas y áreas tienen trabajo.</p></div>'+
   '<div class="card" style="cursor:pointer" data-go="pres"><span class="tag">Abrir</span><h3>Generar presentación</h3><p>Reporte al día de hoy, de Ingeniería o por persona, para imprimir o guardar en PDF.</p></div>'+
  '</div>'+
  '<div class="sec"><h4>Documentos de Dirección</h4><p style="color:var(--tx3);font-size:.85rem;margin:-6px 0 12px">Carpeta privada: solo Dirección la ve. Úsela para actas, contratos, estados financieros, documentos legales o lo que quiera guardar aparte. No es obligatorio usarla.</p><div id="docs"></div></div>';
 $('dirAcc').onclick=function(e){var c=e.target.closest('[data-go]');if(!c)return;var g=c.dataset.go;
  if(g==='resumen')return open('resumen');
  if(g==='ind'&&window.INGE){INGE.irA('ind');return open('ingenieria')}
  if(g==='mapa'&&window.INGE){INGE.irA('mapa');return open('ingenieria')}
  if(g==='pres'&&window.INGE)INGE.presentar(api())};
 docs();
}
function area(a){
 if(a==='direccion')return direccion();
 if(a==='ingenieria'&&window.INGE){return INGE.render({sb:sb,$:$,esc:esc,log:log,esDir:esDir,me:function(){return ME},nombres:NOMBRES,docs:docs})}
 if(a==='refacciones'&&window.REFA){return REFA.render(api())}
 if(a==='caseta'&&window.CASETA){return CASETA.render(api())}
 if(a==='rh'&&window.RH){return RH.render(api())}
 if(a==='compras'&&window.COMPRAS){return COMPRAS.render(api())}
 if(a==='almacen'&&window.ALMACEN){return ALMACEN.render(api())}
 if(a==='administracion'&&window.ADMIN){return ADMIN.render(api())}
 if(a==='calidad'&&window.ISO){var CT=window.__calT||(window.SGC?'sgc':'ot');$('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Calidad</h2></div></div><div class="tabs" id="calT">'+(window.SGC?'<div class="tab'+(CT==='sgc'?' on':'')+'" data-c="sgc">Cumplimiento ISO por área</div>':'')+'<div class="tab'+(CT==='ot'?' on':'')+'" data-c="ot">Expedientes ISO por OT</div>'+(window.CARPETAS?'<div class="tab'+(CT==='carp'?' on':'')+'" data-c="carp">Carpetas ISO</div>':'')+'</div><div id="isob"></div>';$('calT').onclick=function(e){var t=e.target.closest('[data-c]');if(t){window.__calT=t.dataset.c;area('calidad')}};if(CT==='sgc')return SGC.render(api(),$('isob'));if(CT==='carp')return CARPETAS.render(api(),$('isob'),window.__carA||'calidad',{areas:['calidad','rh','ingenieria','compras','administracion','refacciones']});return ISO.lista(api(),$('isob'),'Expediente ISO (F-PLA-007) de cada OT con los formatos de Calidad. Toque una OT para ver, subir o llenar sus documentos; marque varias para descargarlas juntas (una carpeta por OT).')}
 var A=AREAS.filter(function(x){return x.id===a})[0];
 var mods=MODULOS[a].filter(function(m){return m!=='Documentos'});
 $('view').innerHTML=
  '<div class="top"><div><div class="mono">Área</div><h2>'+esc(A.n)+'</h2></div></div>'+
  '<p style="color:var(--tx2);margin:-10px 0 24px">'+esc(A.d)+'</p>'+
  '<div class="sec"><h4>'+(esDir()?'Documentos por persona':'Mis documentos y fotos')+'</h4><p style="color:var(--tx3);font-size:.85rem;margin:-6px 0 12px">'+(esDir()?'Dirección ve las carpetas de todo el personal del área.':'Solo usted y Dirección pueden ver esta carpeta.')+'</p><div id="docs"></div></div>'+
  '<div class="sec"><h4>Lo que tendrá esta área</h4><div class="grid">'+
   mods.map(function(m){return'<div class="card soon"><span class="tag gray">En preparación</span><h3>'+esc(m)+'</h3><p>Esta parte del área aún no está activa; la armaremos junto con el personal del área.</p></div>'}).join('')+
  '</div></div>';
 docs();
}
// ---------- resumen de Dirección ----------
async function resumen(){
 $('view').innerHTML='<div class="top"><div><div class="mono">Dirección</div><h2>Resumen <em>general</em></h2></div></div>'+
  '<div class="sec"><h4>Ingeniería</h4><div id="rIng"></div></div>'+
  '<div class="sec"><h4>Áreas</h4><div class="grid" id="rs"></div></div>'+
  '<div class="sec"><h4>Personal con acceso</h4><div class="card" style="padding:0;overflow:auto"><table id="tm"></table></div></div>'+
  '<div class="sec"><h4>Últimos accesos y movimientos</h4><div class="card" style="padding:0;overflow:auto"><table id="tb"></table></div></div>';
 if(window.INGE&&INGE.mini)INGE.mini({sb:sb,$:$,esc:esc,log:log,esDir:esDir,me:function(){return ME},nombres:NOMBRES,docs:docs},$('rIng'));
  var m=await sb.from('intra_miembros').select('nombre,email,departamento,rol,activo').order('departamento');
 var mem=m.data||[];
 $('rs').innerHTML=AREAS.map(function(a){
   var n=mem.filter(function(x){return x.departamento===a.id&&x.activo}).length;
   return'<div class="card" style="cursor:pointer" data-go="'+a.id+'"><span class="tag">'+n+' persona'+(n===1?'':'s')+'</span><h3>'+esc(a.n)+'</h3><p>'+esc(a.d)+'</p></div>'}).join('');
 $('rs').onclick=function(ev){var c=ev.target.closest('[data-go]');if(c)open(c.dataset.go)};
 $('tm').innerHTML='<tr><th>Nombre</th><th>Correo</th><th>Área</th><th>Rol</th></tr>'+mem.map(function(x){
   return'<tr><td>'+esc(x.nombre)+'</td><td>'+esc(x.email)+'</td><td>'+esc(areaN(x.departamento))+'</td><td>'+esc(x.rol)+(x.activo?'':' (inactivo)')+'</td></tr>'}).join('');
 var b=await sb.from('intra_bitacora').select('email,accion,detalle,creado').order('creado',{ascending:false}).limit(30);
 $('tb').innerHTML='<tr><th>Fecha</th><th>Usuario</th><th>Acción</th><th>Detalle</th></tr>'+(b.data||[]).map(function(x){
   return'<tr><td>'+new Date(x.creado).toLocaleString('es-MX')+'</td><td>'+esc(x.email||'')+'</td><td>'+esc(x.accion)+'</td><td>'+esc(x.detalle||'')+'</td></tr>'}).join('');
}
// ---------- documentos ----------
var IMG=/\.(jpe?g|png|webp|gif|heic)$/i;
function fmt(b){if(!b&&b!==0)return'';var u=['B','KB','MB','GB'],i=0;while(b>=1024&&i<3){b/=1024;i++}return b.toFixed(i?1:0)+' '+u[i]}
function puedeBorrar(){return true}
var NOMBRES={};
function raiz(){return esDir()?CUR:CUR+'/'+ME.user_id}
async function cargarNombres(){var r=await sb.rpc('intra_companeros');(r.data||[]).forEach(function(x){if(x.user_id)NOMBRES[x.user_id]=x.nombre})}
async function docs(){
 var base=raiz()+'/'+(PATH?PATH+'/':'');
 var parts=PATH?PATH.split('/'):[];
 var crumbs='<a data-p="">'+esc(areaN(CUR))+'</a>'+parts.map(function(p,i){return' / <a data-p="'+esc(parts.slice(0,i+1).join('/'))+'">'+esc(NOMBRES[p]||p)+'</a>'}).join('');
 $('docs').innerHTML='<div class="docs drop" id="dz"><div class="bar"><div class="crumbs">'+crumbs+'</div>'+
  '<button class="btn ghost sm" id="bNew">+ Carpeta</button><label class="btn sm" style="margin:0">Subir archivos<input type="file" id="fUp" multiple hidden></label></div>'+
  '<div class="prog" id="pg"></div><div id="ls"><div class="empty">Cargando…</div></div></div>';
 [].forEach.call($('docs').querySelectorAll('.crumbs a'),function(a){a.onclick=function(){PATH=a.dataset.p;docs()}});
 $('bNew').onclick=nuevaCarpeta; $('fUp').onchange=function(){subir(this.files)};
 var dz=$('dz');
 dz.ondragover=function(e){e.preventDefault();dz.classList.add('over')};
 dz.ondragleave=function(){dz.classList.remove('over')};
 dz.ondrop=function(e){e.preventDefault();dz.classList.remove('over');subir(e.dataTransfer.files)};
 var r=await sb.storage.from(BUCKET).list(base.slice(0,-1),{limit:1000,sortBy:{column:'name',order:'asc'}});
 if(r.error){$('ls').innerHTML='<div class="empty">'+esc(msg(r.error))+'</div>';return}
 var items=(r.data||[]).filter(function(x){return x.name!=='.carpeta'});
 if(!items.length){$('ls').innerHTML='<div class="empty">Carpeta vacía. Arrastre archivos aquí o use “Subir archivos”.</div>';return}
 var dirs=items.filter(function(x){return !x.id}),files=items.filter(function(x){return x.id});
 var imgs=files.filter(function(f){return IMG.test(f.name)}).map(function(f){return base+f.name});
 var thumbs={};
 if(imgs.length){var s=await sb.storage.from(BUCKET).createSignedUrls(imgs,120);(s.data||[]).forEach(function(x){if(x.signedUrl)thumbs[x.path]=x.signedUrl})}
 $('ls').innerHTML=dirs.map(function(d){return'<div class="row"><div class="ic">📁</div><div class="nm" data-dir="'+esc(d.name)+'">'+esc(NOMBRES[d.name]||d.name)+'</div><div class="mt s">Carpeta</div><div class="mt d"></div><div class="ac"></div></div>'}).join('')+
  files.map(function(f){var p=base+f.name,ext=(f.name.split('.').pop()||'').slice(0,4).toUpperCase();
   return'<div class="row"><div class="ic">'+(thumbs[p]?'<img src="'+thumbs[p]+'" alt="">':esc(ext))+'</div><div class="nm" data-f="'+esc(f.name)+'">'+esc(f.name)+'</div>'+
   '<div class="mt s">'+fmt(f.metadata&&f.metadata.size)+'</div><div class="mt d">'+(f.created_at?new Date(f.created_at).toLocaleDateString('es-MX'):'')+'</div>'+
   '<div class="ac"><button class="btn ghost sm" data-dl="'+esc(f.name)+'">Descargar</button>'+(puedeBorrar()?'<button class="btn ghost sm" data-rm="'+esc(f.name)+'">✕</button>':'')+'</div></div>'}).join('');
 $('ls').onclick=async function(ev){var t=ev.target;
  if(t.dataset.dir){PATH=(PATH?PATH+'/':'')+t.dataset.dir;return docs()}
  var n=t.dataset.f||t.dataset.dl;
  if(n){var u=await sb.storage.from(BUCKET).createSignedUrl(base+n,60,t.dataset.dl?{download:n}:undefined);if(u.data){log('descarga',base+n);window.open(u.data.signedUrl,'_blank','noopener')}return}
  if(t.dataset.rm){if(!confirm('¿Eliminar “'+t.dataset.rm+'”? No se puede deshacer.'))return;
   var d=await sb.storage.from(BUCKET).remove([base+t.dataset.rm]);if(d.error)alert(msg(d.error));else{log('elimino',base+t.dataset.rm);docs()}}
 };
}
function limpio(n){return n.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w.\- ]+/g,'_').trim()}
async function nuevaCarpeta(){
 var n=prompt('Nombre de la carpeta (p. ej. "Cotizaciones 2026" o el nombre del cliente):');
 if(!n)return;n=limpio(n);if(!n)return;
 var p=raiz()+'/'+(PATH?PATH+'/':'')+n+'/.carpeta';
 var r=await sb.storage.from(BUCKET).upload(p,new Blob(['']),{upsert:true,contentType:'text/plain'});
 if(r.error)alert(msg(r.error));else{log('carpeta',p.replace('/.carpeta',''));docs()}
}
async function subir(fl){
 if(!fl||!fl.length)return;if(esDir()&&!PATH&&CUR!=='direccion'){alert('Abra primero la carpeta de una persona o cree una carpeta.');return}var base=raiz()+'/'+(PATH?PATH+'/':''),k=0;
 for(var f of fl){
  if(f.size>50*1024*1024){alert('“'+f.name+'” pesa más de 50 MB y no se subió.');continue}
  $('pg').style.width=Math.round(k/fl.length*100)+'%';
  var r=await sb.storage.from(BUCKET).upload(base+limpio(f.name),f,{upsert:false,contentType:f.type||undefined});
  if(r.error){alert('“'+f.name+'”: '+(/exists/i.test(r.error.message)?'ya existe un archivo con ese nombre.':msg(r.error)))}
  else log('subio',base+limpio(f.name));
  k++;
 }
 $('pg').style.width='100%';setTimeout(docs,300);
}
route();
})();
