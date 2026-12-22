// Cargas preparadas (sólo Dirección): se elige el ZIP en este equipo y el sistema sube cada archivo a su lugar
(function(){
var A,sb,esc;
function mx(n,m){if(n==null)return'—';return new Intl.NumberFormat('es-MX',{style:'currency',currency:m||'MXN'}).format(n)}
function limpio(n){return String(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.\- ]+/g,'_').trim()}
function tipoDe(n){var u=n.toUpperCase();if(/^REGISTRO/.test(u))return'registro';if(/^(OC|ORDEN|PEDIDO)\b/.test(u)||/\bOC\s*\d{6,}/.test(u))return'oc';if(/COT/.test(u))return'cotizacion';return'otro'}
async function pendientes(api){A=api;sb=api.sb;esc=api.esc;if(!A.esDir())return[];var r=await sb.from('intra_cargas').select('id,nombre,owner,estado,resultado,creado').neq('estado','terminada').order('id');return r.data||[]}
async function aviso(api,box){var L=await pendientes(api);if(!L.length){box.innerHTML='';return}
 box.innerHTML=L.map(function(c){var h=(c.resultado&&c.resultado.hechos||[]).length;return'<div class="reco" style="margin:0 0 12px;border-color:rgba(124,58,237,.5);background:rgba(124,58,237,.08)"><b>📦 Carga preparada: '+esc(c.nombre)+'</b>'+(h?' · van '+h+' expedientes':'')+'<br>Elija el archivo ZIP que le mandó el ingeniero y el sistema acomoda cada cotización, orden de compra y versión en su cliente. <button class="btn sm" data-cg="'+c.id+'" style="margin-left:6px">Elegir ZIP y cargar</button></div>'}).join('');
 box.onclick=function(e){var b=e.target.closest('[data-cg]');if(b)abrir(L.filter(function(c){return c.id===+b.dataset.cg})[0],function(){aviso(api,box)})}}
function abrir(c,fin){
 var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl" style="max-width:760px"><div class="mono">Carga preparada</div><h3>'+esc(c.nombre)+'</h3>'+
  '<p class="dim">Elija el ZIP. No cierre esta ventana hasta que termine; si se interrumpe, vuelva a elegir el mismo ZIP y continúa donde se quedó.</p>'+
  '<input class="inp" type="file" id="cgF" accept=".zip"><div id="cgP" style="margin-top:12px"></div><div class="acts"><button class="btn ghost" id="cgX">Cerrar</button></div></div>';
 document.body.appendChild(o);var q=function(i){return o.querySelector('#'+i)};
 q('cgX').onclick=function(){o.remove();fin&&fin()};
 q('cgF').onchange=async function(){var f=this.files[0];if(!f)return;this.disabled=true;q('cgX').disabled=true;
  try{await correr(c,f,q('cgP'))}catch(e){q('cgP').innerHTML+='<div style="color:#DC2626;margin-top:8px">Se detuvo: '+esc(e.message||e)+'. Vuelva a elegir el ZIP para continuar.</div>'}
  this.disabled=false;q('cgX').disabled=false}}
async function correr(c,file,box){
 if(!window.JSZip)throw new Error('Falta el lector de ZIP');
 var z=await JSZip.loadAsync(file);var todos=Object.keys(z.files).filter(function(n){return!z.files[n].dir});
 var raiz='';var p0=todos.filter(function(n){return/\/OLEO COT /.test('/'+n)})[0];if(p0){var M=c.manifiesto||[];for(var i=0;i<M.length;i++){var k=p0.indexOf(M[i].r+'/');if(k>=0){raiz=p0.slice(0,k);break}}}
 var cg=(await sb.from('intra_cargas').select('*').eq('id',c.id).single()).data;var hechos=(cg.resultado&&cg.resultado.hechos)||[],avisos=(cg.resultado&&cg.resultado.avisos)||[];
 var M=cg.manifiesto,n=0,falt=[];
 M.forEach(function(e){if(!todos.some(function(t){return t.indexOf(raiz+e.r+'/')===0}))falt.push(e.r)});
 if(falt.length>3)throw new Error('El ZIP no corresponde a esta carga (no encontré '+falt.length+' carpetas, p. ej. “'+falt[0]+'”)');
 function pinta(t){box.innerHTML='<div class="rq-bar" style="height:12px;border-radius:6px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;width:'+Math.round(hechos.length/M.length*100)+'%;background:#16A34A"></i></div><div class="dim" style="margin-top:6px">'+hechos.length+' de '+M.length+' expedientes · '+esc(t||'')+'</div>'}
 async function guarda(){await sb.from('intra_cargas').update({resultado:{hechos:hechos,avisos:avisos},estado:hechos.length>=M.length?'terminada':'en_proceso',terminado:hechos.length>=M.length?new Date().toISOString():null}).eq('id',c.id)}
 async function sube(ruta,zn){var b=await z.file(zn).async('blob');var nm=zn.split('/').pop();var t=/\.pdf$/i.test(nm)?'application/pdf':/\.txt$/i.test(nm)?'text/plain':undefined;
  var u=await sb.storage.from('intranet').upload(ruta,b,{contentType:t,upsert:true});if(u.error)throw u.error;return ruta}
 for(var i=0;i<M.length;i++){var e=M[i];if(hechos.indexOf(e.r)>=0)continue;pinta(e.r);
  var arch=todos.filter(function(t){return t.indexOf(raiz+e.r+'/')===0});var base='ingenieria/'+c.owner+'/clientes/'+e.c+'/';
  var cid=null,reg=null;
  if(e.g){for(var a=0;a<arch.length;a++){var nm=arch[a].split('/').pop();var ru=await sube(base+'general/'+Date.now()+'__'+limpio(nm),arch[a]);
     var d=await sb.from('intra_docs').insert({cliente_id:e.c,owner:c.owner,tipo:tipoDe(nm),nombre:nm,archivo:ru});if(d.error)throw d.error}
   hechos.push(e.r);await guarda();continue}
  var rg=arch.filter(function(t){return/^REGISTRO/i.test(t.split('/').pop())})[0];if(rg)reg=await z.file(rg).async('string');
  if(e.x){var fo=e.f.replace(/[A-Z]$/,'');var ex=(await sb.from('intra_cotizaciones').select('id,folio,owner').ilike('folio',fo)).data||[];
   if(!ex.length){avisos.push('No encontré la cotización '+e.f+' en el sistema; se dio de alta nueva.');e.x=null}
   else{cid=ex[0].id;if(e.x==='paulin'){var sh=await sb.from('intra_comparte').upsert({tipo:'cotizacion',ref_id:cid,usuario:c.owner,ver_montos:true,para:'Expediente del Ing. Ramón'},{onConflict:'tipo,ref_id,usuario'});if(sh.error)avisos.push('No se pudo compartir '+e.f+': '+sh.error.message)}}}
  if(!cid){var pz=arch.filter(function(t){return t.split('/').pop()===e.p})[0];var ruta=null;
   if(pz)ruta=await sube('ingenieria/'+c.owner+'/cotizaciones/'+String(e.fe||'').slice(0,7)+'/'+limpio(e.f)+'__'+Date.now()+'__'+limpio(e.p),pz);
   var ins=await sb.from('intra_cotizaciones').insert({folio:e.f,cliente_id:e.c,descripcion:e.d,monto:e.m,moneda:e.mo||'MXN',fecha:e.fe,estatus:e.e,archivo:ruta,owner:c.owner,origen:'carga_inicial',
    motivo_rechazo:e.e==='rechazada'?(e.mt?'Otro':'Por definir'):null,detalle_rechazo:e.e==='rechazada'?(e.mt||null):null,fecha_respuesta:e.e!=='abierta'?e.fe:null}).select('id').single();
   if(ins.error){if(/duplicate/i.test(ins.error.message)){avisos.push('El folio '+e.f+' ya existía; no se duplicó.');hechos.push(e.r);await guarda();continue}throw ins.error}
   cid=ins.data.id}
  for(var a2=0;a2<arch.length;a2++){var nm2=arch[a2].split('/').pop();if(!e.x&&nm2===e.p)continue;
   var ru2=await sube(base+limpio(e.f)+'/'+Date.now()+'__'+limpio(nm2),arch[a2]);
   var d2=await sb.from('intra_docs').insert({cliente_id:e.c,owner:c.owner,cotizacion_id:cid,tipo:tipoDe(nm2),nombre:nm2,archivo:ru2});if(d2.error)throw d2.error}
  if(reg){await sb.from('intra_comentarios').insert({tipo:'cotizacion',ref_id:cid,clase:'seguimiento',texto:'Registro del expediente (carga inicial):\n'+reg.slice(0,4000),autor_nombre:A.me().nombre})}
  hechos.push(e.r);n++;await guarda()}
 pinta('Listo');box.innerHTML+='<div style="margin-top:10px"><b style="color:#16A34A">✓ Carga terminada.</b> '+M.length+' expedientes en su cliente.'+(avisos.length?'<ul class="dim">'+avisos.map(function(a){return'<li>'+esc(a)+'</li>'}).join('')+'</ul>':'')+'</div>';
}
window.CARGA={aviso:aviso};
})();
