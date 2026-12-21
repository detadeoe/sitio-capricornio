/* Portal interno · trabajo sin internet
   Todo cambio (guardar, actualizar, borrar, subir archivo) pasa por aquí:
   - Con internet se envía en el momento y se confirma.
   - Sin internet (o si la conexión falla) se guarda en este equipo, en orden,
     y se envía solo en cuanto regresa la conexión. Nada se pierde al cerrar la página.
   - Lo que ya se había consultado se puede seguir viendo sin internet. */
(function(){
'use strict';
var DBN='cap-offline',db=null,UID=null,TOKEN=null,getTok=null,enviando=false,ultimoError=null,listeners=[];
var realFetch=window.fetch.bind(window);
function abrir(){return new Promise(function(ok,no){if(db)return ok(db);var r=indexedDB.open(DBN,1);
 r.onupgradeneeded=function(){var d=r.result;d.createObjectStore('cola',{keyPath:'id',autoIncrement:true});d.createObjectStore('cache');d.createObjectStore('errores',{keyPath:'id',autoIncrement:true});d.createObjectStore('ids')};
 r.onsuccess=function(){db=r.result;ok(db)};r.onerror=function(){no(r.error)}})}
function tx(st,modo,fn){return abrir().then(function(d){return new Promise(function(ok,no){var t=d.transaction(st,modo),s=t.objectStore(st),res=fn(s);t.oncomplete=function(){ok(res&&res.result!==undefined?res.result:res)};t.onerror=function(){no(t.error)};t.onabort=function(){no(t.error)}})})}
function todos(st){return tx(st,'readonly',function(s){return s.getAll()})}
function contar(){return todos('cola').then(function(L){return L.filter(function(x){return x.uid===UID}).length})}
function esMut(m){return m==='POST'||m==='PATCH'||m==='DELETE'||m==='PUT'}
function tipoUrl(u){if(u.indexOf('/rest/v1/rpc/')>=0)return'rpc';if(u.indexOf('/rest/v1/')>=0)return'rest';if(u.indexOf('/storage/v1/object/')>=0&&u.indexOf('/storage/v1/object/sign')<0&&u.indexOf('/storage/v1/object/list')<0)return'archivo';if(u.indexOf('/storage/v1/')>=0)return'storage';return'otro'}
function hdrs(h){var o={};if(!h)return o;if(h instanceof Headers)h.forEach(function(v,k){o[k.toLowerCase()]=v});else Object.keys(h).forEach(function(k){o[k.toLowerCase()]=h[k]});return o}
function notifica(){contar().then(function(n){todos('errores').then(function(e){listeners.forEach(function(f){try{f({online:navigator.onLine,pendientes:n,enviando:enviando,errores:e})}catch(x){}})})}).catch(function(){})}
var seq=0;function tempId(){seq=(seq+1)%1000;return-(Date.now()*1000+seq)}
function claveCache(u,body){return(UID||'')+'|'+u+'|'+(body||'')}
function resp(obj,status,extra){return new Response(obj==null?null:JSON.stringify(obj),{status:status||200,headers:Object.assign({'Content-Type':'application/json','X-Offline':'1'},extra||{})})}
// Respuesta inmediata para un cambio guardado en el equipo
function sintetica(item){
 var h=item.headers,uno=(h.accept||'').indexOf('vnd.pgrst.object')>=0;
 if(item.tipo==='archivo')return resp({Key:item.url.split('/storage/v1/object/')[1],Id:'local'},200);
 if(item.method==='POST'&&item.tipo==='rest'){var b=[];try{b=JSON.parse(item.body)}catch(e){}var arr=Array.isArray(b)?b:[b];
  var rows=arr.map(function(r,i){return Object.assign({id:item.tempIds[i]},r)});
  if((h.prefer||'').indexOf('return=representation')<0)return new Response(null,{status:201,headers:{'X-Offline':'1'}});
  return resp(uno?rows[0]:rows,201)}
 if((h.prefer||'').indexOf('return=representation')>=0){var bb={};try{bb=JSON.parse(item.body||'{}')}catch(e){}return resp(uno?bb:[bb],200)}
 return new Response(null,{status:204,headers:{'X-Offline':'1'}});
}
async function encolar(u,init,h,tipo){
 var body=init.body,item={uid:UID,url:u,method:init.method,headers:h,tipo:tipo,creado:new Date().toISOString(),tempIds:[]};
 if(body instanceof Blob||body instanceof ArrayBuffer||body instanceof FormData){
  if(body instanceof FormData){var f=null;body.forEach(function(v){if(v instanceof Blob)f=v});item.blob=f;item.esForm=true}else item.blob=body instanceof Blob?body:new Blob([body]);
 }else item.body=body==null?null:String(body);
 if(item.method==='POST'&&tipo==='rest'){var b=[];try{b=JSON.parse(item.body)}catch(e){}(Array.isArray(b)?b:[b]).forEach(function(){item.tempIds.push(tempId())})}
 await tx('cola','readwrite',function(s){return s.add(item)});
 aviso('Guardado en este equipo. Se enviará en cuanto haya internet.','off');notifica();
 return sintetica(item);
}
async function mapaIds(){var m={};var L=await tx('ids','readonly',function(s){return s.getAll()});var K=await tx('ids','readonly',function(s){return s.getAllKeys()});K.forEach(function(k,i){m[k]=L[i]});return m}
function sustituye(txt,m){if(!txt)return txt;Object.keys(m).forEach(function(t){txt=txt.split(t).join(String(m[t]))});return txt}
// Envía en orden todo lo guardado en el equipo
async function enviar(){
 if(enviando||!navigator.onLine||!UID)return;enviando=true;notifica();
 try{if(getTok){try{TOKEN=(await getTok())||TOKEN}catch(e){}}
  var L=(await todos('cola')).filter(function(x){return x.uid===UID}).sort(function(a,b){return a.id-b.id});
  for(var i=0;i<L.length;i++){var it=L[i],m=await mapaIds();
   var h=Object.assign({},it.headers);if(TOKEN)h.authorization='Bearer '+TOKEN;
   if(it.tempIds.length){h.prefer=((h.prefer||'').replace(/return=\w+/,'')+',return=representation').replace(/^,/,'');h.accept='application/json'}
   var body=it.blob?(it.esForm?(function(){var fd=new FormData();fd.append('cacheControl','3600');fd.append('',it.blob);return fd})():it.blob):sustituye(it.body,m);
   if(it.esForm)delete h['content-type'];
   var r;try{r=await realFetch(sustituye(it.url,m),{method:it.method,headers:h,body:body})}catch(e){ultimoError='Sin conexión con el servidor: '+((e&&e.message)||e);break}
   if(r.ok){if(it.tempIds.length){var j=null;try{j=await r.json()}catch(e){}var rows=Array.isArray(j)?j:j?[j]:[];
     await tx('ids','readwrite',function(s){it.tempIds.forEach(function(t,k){if(rows[k]&&rows[k].id!=null)s.put(rows[k].id,String(t))})})}
    await tx('cola','readwrite',function(s){return s.delete(it.id)});
   }else if(r.status===401){ultimoError='La sesión venció; vuelva a entrar para enviar los cambios.';break}
   else{var txt='';try{txt=await r.text()}catch(e){}
    if(r.status===409&&/duplicate|23505/.test(txt)&&it.tipo==='archivo'){await tx('cola','readwrite',function(s){return s.delete(it.id)});continue}
    await tx('errores','readwrite',function(s){return s.add({uid:it.uid,url:it.url,method:it.method,body:it.body,creado:it.creado,status:r.status,detalle:txt.slice(0,400)})});
    await tx('cola','readwrite',function(s){return s.delete(it.id)});
   }
  }
  var n=await contar();if(!n)ultimoError=null;if(!n&&L.length)aviso('✓ Se enviaron los cambios guardados sin internet.','ok');
 }finally{enviando=false;notifica()}
}
async function ofetch(input,init){
 init=init||{};var u=typeof input==='string'?input:input.url,m=(init.method||(input&&input.method)||'GET').toUpperCase(),h=hdrs(init.headers),t=tipoUrl(u);
 if(h.authorization&&h.authorization.indexOf('Bearer ')===0)TOKEN=h.authorization.slice(7);
 if(t==='otro'||t==='storage'&&!esMut(m))return realFetch(input,init);
 var lectura=!esMut(m)||t==='rpc'||(t==='storage');
 if(lectura){var key=claveCache(u,t==='rpc'?String(init.body||''):'');
  try{var r=await realFetch(input,init);
   if(r.ok&&t!=='archivo'){var c=r.clone();c.text().then(function(txt){if(txt.length<4e6)tx('cache','readwrite',function(s){return s.put({t:Date.now(),status:r.status,body:txt,cr:r.headers.get('content-range')},key)}).catch(function(){})})}
   return r}
  catch(e){var c2=await tx('cache','readonly',function(s){return s.get(key)});if(c2)return new Response(c2.body,{status:c2.status,headers:{'Content-Type':'application/json','X-Offline':'1','Content-Range':c2.cr||''}});throw e}}
 // cambios: si hay pendientes en cola o no hay red, a la cola (para respetar el orden)
 var pend=0;try{pend=await contar()}catch(e){}
 if(!navigator.onLine||pend>0)return encolar(u,init,h,t);
 try{var r2=await realFetch(input,init);if(r2.ok)aviso('✓ Guardado','ok');return r2}
 catch(e){return encolar(u,init,h,t)}
}
// avisos visibles
var tAv;function aviso(msg,tipo){var el=document.getElementById('offAviso');if(!el){el=document.createElement('div');el.id='offAviso';document.body.appendChild(el)}
 el.textContent=msg;el.className='av-'+tipo+' on';clearTimeout(tAv);tAv=setTimeout(function(){el.classList.remove('on')},tipo==='off'?5000:2200)}
var css=document.createElement('style');css.textContent=
'#offAviso{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(20px);opacity:0;transition:.25s;z-index:99;padding:11px 18px;border-radius:12px;font-size:.88rem;font-weight:600;box-shadow:0 12px 40px rgba(0,0,0,.45);pointer-events:none;max-width:90vw}'+
'#offAviso.on{opacity:1;transform:translateX(-50%)}#offAviso.av-ok{background:#14532D;color:#DCFCE7}#offAviso.av-off{background:#713F12;color:#FEF9C3}#offAviso.av-err{background:#7F1D1D;color:#FEE2E2}'+
'.netst{display:flex;align-items:center;gap:8px;font-size:.78rem;color:var(--tx2);padding:8px 10px;border:1px solid var(--line);border-radius:10px;margin:10px 0 0;cursor:default}'+
'.netst i{width:8px;height:8px;border-radius:50%;background:#22C55E;flex:none}.netst.off i{background:#EAB308}.netst.err i{background:#EF4444}.netst.off{cursor:pointer}.netst.err{cursor:pointer;border-color:rgba(239,68,68,.5)}';
document.head.appendChild(css);
window.addEventListener('online',function(){aviso('Volvió el internet. Enviando cambios…','ok');enviar();notifica()});
window.addEventListener('offline',function(){aviso('Sin internet: puede seguir trabajando, todo se guarda en este equipo.','off');notifica()});
setInterval(function(){if(navigator.onLine)contar().then(function(n){if(n)enviar()}).catch(function(){})},15000);
window.addEventListener('beforeunload',function(e){if(enviando){e.preventDefault();e.returnValue=''}});
window.OFF={
 fetch:ofetch,enviar:enviar,
 inicio:function(uid,fn){UID=uid;getTok=fn||null;notifica();enviar()},
 salir:function(){UID=null;TOKEN=null;return tx('cache','readwrite',function(s){return s.clear()}).catch(function(){})},
 pendientes:function(){return contar()},
 cola:function(){return todos('cola').then(function(L){return L.filter(function(x){return x.uid===UID}).map(function(x){return{id:x.id,url:x.url,method:x.method,tipo:x.tipo,body:x.body,creado:x.creado}})})},
 ultimoError:function(){return ultimoError},
 descartar:function(id){return tx('cola','readwrite',function(s){return s.delete(id)}).then(notifica)},
 errores:function(){return todos('errores')},
 borrarError:function(id){return tx('errores','readwrite',function(s){return s.delete(id)}).then(notifica)},
 escucha:function(f){listeners.push(f);notifica()},
 aviso:aviso
};
if('serviceWorker' in navigator)navigator.serviceWorker.register('/intranet/sw.js',{scope:'/intranet/'}).catch(function(){});
})();
