/* Expediente ISO por OT (F-PLA-007 · Check list de documentación del expediente del proyecto)
   Ingeniería lo llena desde cada OT; Calidad y Dirección ven y descargan todos. */
(function(){
var A,sb,esc,$;
// Documentos del F-PLA-007 (en orden) y formatos de Calidad
var DOCS=[
 {k:'oc',n:'Orden de compra del cliente',d:'Documento donde el cliente solicita formalmente el producto o servicio, cantidad, precio, fecha de entrega y especificaciones.',g:'F-PLA-007'},
 {k:'rev',n:'Formato de revisión del producto',d:'Antes de fabricar: si se puede cumplir con lo que pide el cliente (10 puntos).',g:'F-PLA-007',form:'rev'},
 {k:'plan',n:'Formato de planeación',d:'Planea y controla cada etapa del proyecto, desde la orden de compra hasta la entrega.',g:'F-PLA-007',form:'plan'},
 {k:'planos_cli',n:'Planos del proyecto (del cliente)',d:'Planos o dibujos que envía el cliente con medidas y especificaciones.',g:'F-PLA-007'},
 {k:'planos_int',n:'Planos de diseño internos firmados',d:'Planos de Diseño e Ingeniería con medidas finales, revisados y autorizados con firma.',g:'F-PLA-007'},
 {k:'subcon',n:'Evidencia de procesos subcontratados',d:'Reportes que comprueban el trabajo hecho por una empresa externa (N/A si no hubo).',g:'F-PLA-007'},
 {k:'req',n:'Requisición de compra de material',d:'Solicitud de compra de material para el proyecto.',g:'F-PLA-007'},
 {k:'F-SGC-026',n:'F-SGC-026 · Reporte dimensional',d:'Liberación de Calidad con las medidas de la pieza.',g:'Calidad'},
 {k:'F-SGC-044',n:'F-SGC-044',d:'Formato de Calidad.',g:'Calidad'},
 {k:'F-PRO-050',n:'F-PRO-050',d:'Formato de Producción.',g:'Calidad'},
 {k:'F-VEN-007',n:'F-VEN-007',d:'Formato de Ventas.',g:'Calidad'},
 {k:'F-VEN-008',n:'F-VEN-008',d:'Formato de Ventas.',g:'Calidad'}];
var REV=['¿El producto es nuevo o ya se ha fabricado antes?','¿Ya se revisaron los planos?','¿El plano tiene alguna incongruencia o error? ¿Qué se hará para corregirlo?','¿Se cuenta con el material solicitado? Si no, ¿qué acciones se tomarán?','¿Se requiere algún servicio subcontratado?','¿Se requiere herramental especial para fabricarlo?','¿Se pueden cumplir los tiempos establecidos por el cliente?','¿Se cuenta con la orden de compra del cliente?','¿En cuántos días quiere pagar el cliente después de la entrega? (30, 60, 90)','¿Debe cumplir alguna norma, ley, reglamento o certificado especial?'];
var ETAPAS=['Etapa 1 · Diseño, Ingeniería, Compra de materiales','Etapa 2 · Habilitado, Corte, Maquinado, Marcado y Fabricación','Etapa 3 · Embarque y Entrega'];
function limpio(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9._-]+/g,'_').slice(0,80)}
function fd(s){if(!s)return'';var p=String(s).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function aviso(t,k){if(window.OFF&&OFF.aviso)OFF.aviso(t,k||'ok');else alert(t)}
function err(e){aviso('Error: '+(e.message||e),'err');return true}
function modal(h){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl wide">'+h+'</div>';document.body.appendChild(o);o.addEventListener('mousedown',function(e){if(e.target===o)o.remove()});return o}
async function clientes(){if(window.__isoCli)return window.__isoCli;var r=await sb.from('intra_clientes').select('*');var m={};(r.data||[]).forEach(function(c){m[c.id]=(c.empresa||c.nombre||c.razon_social||'')+(c.planta?' · '+c.planta:'')});return window.__isoCli=m}
async function regs(ids){var out=[];for(var i=0;i<ids.length;i+=200){var r=await sb.from('intra_expediente').select('*').in('trabajo_id',ids.slice(i,i+200)).order('id');if(r.error)throw r.error;out=out.concat(r.data||[])}return out}
// Estado por documento: si (tiene archivo o formato lleno), na, falta
function estado(t,R,k){var L=R.filter(function(x){return x.doc===k});if(L.some(function(x){return x.estado==='na'}))return'na';
 if(L.some(function(x){return x.archivo||(x.datos&&Object.keys(x.datos).length)}))return'si';if(k==='oc'&&t.oc_archivo)return'si';return'falta'}
function avance(t,R){var req=DOCS.filter(function(d){return d.g==='F-PLA-007'}),ok=req.filter(function(d){return estado(t,R,d.k)!=='falta'}).length;return[ok,req.length]}
function chip(s){return s==='si'?'<span class="st ac">Sí</span>':s==='na'?'<span class="st">N/A</span>':'<span class="st re">Falta</span>'}

// ---------- Expediente de una OT ----------
async function expediente(api,t){
 A=api;sb=api.sb;esc=api.esc;$=api.$;var C=await clientes();
 var o=modal('<div class="empty">Abriendo expediente…</div>');
 async function pinta(){
  var R;try{R=await regs([t.id])}catch(e){o.querySelector('.mdl').innerHTML='<p>No se pudo abrir: '+esc(e.message)+'</p><div class="acts"><button class="btn" id="eX">Cerrar</button></div>';o.querySelector('#eX').onclick=function(){o.remove()};return}
  var av=avance(t,R),g='';
  o.querySelector('.mdl').innerHTML='<span class="tag">Expediente ISO · F-PLA-007</span><h3>OT '+esc(t.ot)+' · '+esc(C[t.cliente_id]||'')+'</h3><p class="dim">'+esc(t.descripcion||'')+'</p>'+
   '<div class="kpis"><div class="kpi"><p>Check list F-PLA-007</p><h3>'+av[0]+' de '+av[1]+'</h3><small>documentos completos o N/A</small></div></div>'+
   DOCS.map(function(d,i){var s=estado(t,R,d.k),L=R.filter(function(x){return x.doc===d.k&&x.archivo}),F=R.filter(function(x){return x.doc===d.k&&x.datos}).pop();
    var h=(d.g!==g?'<h4 style="margin:18px 0 8px">'+(d.g==='Calidad'?'Formatos de Calidad':'Documentos del expediente (F-PLA-007)')+'</h4>':'');g=d.g;
    return h+'<div class="iso-d"><div class="iso-h"><b>'+(d.g==='F-PLA-007'?(i+1)+'. ':'')+esc(d.n)+'</b> '+chip(s)+'</div><div class="dim" style="font-size:.82rem">'+esc(d.d)+'</div>'+
     '<div class="iso-a">'+(d.k==='oc'&&t.oc_archivo?'<button class="btn ghost sm" data-ver="'+esc(t.oc_archivo)+'">Ver orden de compra de la OT</button>':'')+
     L.map(function(x){return'<span class="iso-f"><a data-ver="'+esc(x.archivo)+'">📄 '+esc(x.nombre||'archivo')+'</a> <button class="lnk" data-del="'+x.id+'" title="Quitar">✕</button></span>'}).join('')+
     (d.form?'<button class="btn sm" data-form="'+d.k+'">'+(F?'Ver / editar formato':'Llenar formato')+'</button>'+(F?'<button class="btn ghost sm" data-imp="'+d.k+'">Imprimir</button>':''):'')+
     '<label class="btn ghost sm" style="cursor:pointer">+ Subir archivo<input type="file" multiple hidden data-up="'+d.k+'"></label>'+
     (s==='na'?'<button class="btn ghost sm" data-nna="'+d.k+'">Quitar N/A</button>':s==='falta'?'<button class="btn ghost sm" data-na="'+d.k+'">No aplica</button>':'')+'</div></div>'}).join('')+
   '<div class="acts"><button class="btn ghost" id="eX">Cerrar</button><button class="btn ghost" id="eChk">Imprimir F-PLA-007</button><button class="btn" id="eZ">Descargar expediente (ZIP)</button></div>';
  var q=function(s){return o.querySelectorAll(s)};
  o.querySelector('#eX').onclick=function(){o.remove()};
  o.querySelector('#eZ').onclick=function(){zip([t],this)};
  o.querySelector('#eChk').onclick=function(){imprimir(checklistHTML(t,R,C))};
  [].forEach.call(q('[data-ver]'),function(b){b.onclick=async function(){var u=await sb.storage.from('intranet').createSignedUrl(b.dataset.ver,120);if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank')}});
  [].forEach.call(q('[data-del]'),function(b){b.onclick=async function(){if(!confirm('¿Quitar este archivo del expediente?'))return;var x=R.find(function(y){return y.id===+b.dataset.del});var r=await sb.from('intra_expediente').delete().eq('id',x.id);if(r.error)return err(r.error);if(x.archivo)await sb.storage.from('intranet').remove([x.archivo]);pinta()}});
  [].forEach.call(q('[data-na]'),function(b){b.onclick=async function(){var r=await sb.from('intra_expediente').insert({trabajo_id:t.id,doc:b.dataset.na,estado:'na'});if(r.error)return err(r.error);pinta()}});
  [].forEach.call(q('[data-nna]'),function(b){b.onclick=async function(){var r=await sb.from('intra_expediente').delete().eq('trabajo_id',t.id).eq('doc',b.dataset.nna).eq('estado','na');if(r.error)return err(r.error);pinta()}});
  [].forEach.call(q('[data-up]'),function(inp){inp.onchange=async function(){var fs=[].slice.call(inp.files);if(!fs.length)return;aviso('Subiendo '+fs.length+' archivo(s)…');
   for(var i=0;i<fs.length;i++){var f=fs[i],path='expedientes/OT'+t.id+'/'+inp.dataset.up+'/'+Date.now()+'__'+limpio(f.name);
    var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error)return err(u.error);
    var r=await sb.from('intra_expediente').insert({trabajo_id:t.id,doc:inp.dataset.up,estado:'si',archivo:path,nombre:f.name});if(r.error){await sb.storage.from('intranet').remove([path]);return err(r.error)}}
   aviso('Archivo(s) guardado(s) en el expediente','ok');pinta()}});
  [].forEach.call(q('[data-form]'),function(b){b.onclick=function(){formato(t,b.dataset.form,R.filter(function(x){return x.doc===b.dataset.form&&x.datos}).pop(),C,pinta)}});
  [].forEach.call(q('[data-imp]'),function(b){b.onclick=function(){var F=R.filter(function(x){return x.doc===b.dataset.imp&&x.datos}).pop();imprimir(b.dataset.imp==='rev'?revHTML(t,F.datos,C):planHTML(t,F.datos,C))}});
 }
 pinta();
}

// ---------- Formatos que se llenan en el portal ----------
function formato(t,k,F,C,listo){
 var D=(F&&F.datos)||{},o=modal('');
 if(k==='rev'){
  o.querySelector('.mdl').innerHTML='<span class="tag">OT '+esc(t.ot)+'</span><h3>Formato de revisión del producto</h3><p class="dim">Se revisa antes de fabricar si se puede cumplir con lo que pide el cliente.</p>'+
   REV.map(function(p,i){var v=(D.r||[])[i]||{};return'<div class="iso-q"><label>'+(i+1)+'. '+esc(p)+'</label><div style="display:flex;gap:8px;flex-wrap:wrap"><select class="inp" data-r="'+i+'" style="max-width:130px"><option value="">—</option>'+['Sí','No','N/A'].map(function(x){return'<option'+(v.s===x?' selected':'')+'>'+x+'</option>'}).join('')+'</select><input class="inp" data-c="'+i+'" placeholder="Comentario / acción" value="'+esc(v.c||'')+'" style="flex:1;min-width:200px"></div></div>'}).join('')+
   '<div class="two"><div><label>Revisó</label><input class="inp" id="fRv" value="'+esc(D.reviso||'')+'"></div><div><label>Fecha</label><input class="inp" type="date" id="fFe" value="'+esc(D.fecha||new Date().toISOString().slice(0,10))+'"></div></div>';
 }else{
  var E=D.etapas||[{},{},{}];
  o.querySelector('.mdl').innerHTML='<span class="tag">OT '+esc(t.ot)+'</span><h3>Formato de planeación</h3>'+
   '<div class="two"><div><label>Responsable del proyecto</label><input class="inp" id="pRe" value="'+esc(D.responsable||'')+'"></div><div><label>Fecha de inicio</label><input class="inp" type="date" id="pFi" value="'+esc(D.inicio||t.fecha_inicio||'')+'"></div></div>'+
   '<div class="two"><div><label>¿Requiere subcontratación?</label><select class="inp" id="pSu"><option'+(D.sub==='No'?' selected':'')+'>No</option><option'+(D.sub==='Sí'?' selected':'')+'>Sí</option></select></div><div><label>Nombre del subcontratado</label><input class="inp" id="pSn" value="'+esc(D.subn||'')+'"></div></div>'+
   '<label>Información requerida al cliente (planos, medidas, especificaciones, cantidades)</label><textarea class="inp" id="pE1">'+esc(D.e1||'')+'</textarea>'+
   '<label>Normatividad aplicable</label><textarea class="inp" id="pE2">'+esc(D.e2||'')+'</textarea>'+
   '<label>Información de proyectos previos</label><textarea class="inp" id="pE3">'+esc(D.e3||'')+'</textarea>'+
   '<label>Observaciones complementarias / cambios no previstos</label><textarea class="inp" id="pOb">'+esc(D.obs||'')+'</textarea>'+
   ETAPAS.map(function(n,i){var e=E[i]||{};return'<h4 style="margin:14px 0 6px">'+esc(n)+'</h4><div class="two"><div><label>Responsable</label><input class="inp" data-e="'+i+'" data-f="resp" value="'+esc(e.resp||'')+'"></div><div><label>Resultado</label><select class="inp" data-e="'+i+'" data-f="res"><option value="">—</option><option'+(e.res==='Bueno'?' selected':'')+'>Bueno</option><option'+(e.res==='Malo'?' selected':'')+'>Malo</option></select></div></div>'+
    '<div class="two"><div><label>Fecha inicio</label><input class="inp" type="date" data-e="'+i+'" data-f="fi" value="'+esc(e.fi||'')+'"></div><div><label>Fecha término</label><input class="inp" type="date" data-e="'+i+'" data-f="ft" value="'+esc(e.ft||'')+'"></div></div>'+
    '<div class="two"><div><label>Revisión / verificación / validación por</label><input class="inp" data-e="'+i+'" data-f="rev" value="'+esc(e.rev||'')+'"></div><div><label>Observación</label><input class="inp" data-e="'+i+'" data-f="obs" value="'+esc(e.obs||'')+'"></div></div>'}).join('');
 }
 o.querySelector('.mdl').insertAdjacentHTML('beforeend','<div class="acts"><button class="btn ghost" id="fX">Cancelar</button><button class="btn" id="fG">Guardar</button></div>');
 o.querySelector('#fX').onclick=function(){o.remove()};
 o.querySelector('#fG').onclick=async function(){var d;
  if(k==='rev'){d={r:REV.map(function(_,i){return{s:o.querySelector('[data-r="'+i+'"]').value,c:o.querySelector('[data-c="'+i+'"]').value}}),reviso:o.querySelector('#fRv').value,fecha:o.querySelector('#fFe').value}}
  else{var et=[{},{},{}];[].forEach.call(o.querySelectorAll('[data-e]'),function(x){et[+x.dataset.e][x.dataset.f]=x.value});
   d={responsable:o.querySelector('#pRe').value,inicio:o.querySelector('#pFi').value,sub:o.querySelector('#pSu').value,subn:o.querySelector('#pSn').value,e1:o.querySelector('#pE1').value,e2:o.querySelector('#pE2').value,e3:o.querySelector('#pE3').value,obs:o.querySelector('#pOb').value,etapas:et}}
  this.disabled=true;var r=F?await sb.from('intra_expediente').update({datos:d,estado:'si'}).eq('id',F.id):await sb.from('intra_expediente').insert({trabajo_id:t.id,doc:k,estado:'si',datos:d});
  this.disabled=false;if(r.error)return err(r.error);aviso('Formato guardado','ok');o.remove();listo()};
}

// ---------- Documentos imprimibles (con encabezado ISO) ----------
var CSS='body{font-family:Arial,Helvetica,sans-serif;color:#111;margin:28px;font-size:12px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #444;padding:6px;vertical-align:top}th{background:#eee}.hd td{border:1px solid #444}.t{font-size:16px;font-weight:bold;text-align:center}.np{position:fixed;top:8px;right:8px;background:#FF7900;color:#fff;padding:8px 12px;border-radius:8px;font:600 12px sans-serif}@media print{.np{display:none}}';
function enc(tit,cod,ver,fec){return'<table class="hd"><tr><td rowspan="2" style="width:22%;text-align:center"><b>OLEOHIDRÁULICA<br>ESPECIALIZADA DE IRAPUATO</b></td><td class="t" rowspan="2">'+tit+'</td><td style="width:22%">Código: <b>'+cod+'</b></td></tr><tr><td>Versión: '+ver+'<br>Fecha de revisión: '+fec+'</td></tr></table><br>'}
function doc(t,body){return'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>'+t+'</title><style>'+CSS+'</style></head><body><div class="np">Imprimir → Guardar como PDF</div>'+body+'</body></html>'}
function checklistHTML(t,R,C){var req=DOCS.filter(function(d){return d.g==='F-PLA-007'});
 return doc('F-PLA-007 OT '+t.ot,enc('CHECK LIST DOCUMENTACIÓN DE PROYECTOS<br><span style="font-size:12px;font-weight:normal">Documentos necesarios para entregar expediente del proyecto</span>','F-PLA-007','002','28/07/22')+
  '<p><b>Cliente:</b> '+esc(C[t.cliente_id]||'')+' &nbsp; &nbsp; <b>OT:</b> '+esc(t.ot)+' &nbsp; &nbsp; <b>Fecha:</b> '+fd(new Date().toISOString())+'</p><p><b>Descripción:</b> '+esc(t.descripcion||'')+'</p>'+
  '<table><tr><th>Documento</th><th style="width:60px">SI</th><th style="width:60px">NO</th><th style="width:60px">N/A</th></tr>'+req.map(function(d,i){var s=estado(t,R,d.k);return'<tr><td><b>'+(i+1)+'.- '+esc(d.n.toUpperCase())+'</b><br><span style="font-size:10.5px">'+esc(d.d)+'</span></td><td style="text-align:center">'+(s==='si'?'X':'')+'</td><td style="text-align:center">'+(s==='falta'?'X':'')+'</td><td style="text-align:center">'+(s==='na'?'X':'')+'</td></tr>'}).join('')+'</table>'+
  '<br><br><table style="border:0"><tr><td style="border:0;width:50%">ENCARGADO DE DISEÑO E INGENIERÍA:<br><br>_______________________________</td><td style="border:0">INGENIERO DEL PROYECTO:<br><br>_______________________________</td></tr></table>')}
function revHTML(t,D,C){return doc('Revisión del producto OT '+t.ot,enc('FORMATO DE REVISIÓN DEL PRODUCTO','—','—','—')+'<p><b>Cliente:</b> '+esc(C[t.cliente_id]||'')+' &nbsp; <b>OT:</b> '+esc(t.ot)+' &nbsp; <b>Fecha:</b> '+fd(D.fecha)+'</p><p><b>Descripción:</b> '+esc(t.descripcion||'')+'</p>'+
 '<table><tr><th>Punto a revisar</th><th style="width:70px">Respuesta</th><th>Comentario / acción</th></tr>'+REV.map(function(p,i){var v=(D.r||[])[i]||{};return'<tr><td>'+(i+1)+'. '+esc(p)+'</td><td style="text-align:center">'+esc(v.s||'')+'</td><td>'+esc(v.c||'')+'</td></tr>'}).join('')+'</table><br><p><b>Revisó:</b> '+esc(D.reviso||'')+' &nbsp; &nbsp; Firma: ______________________</p>')}
function planHTML(t,D,C){var E=D.etapas||[];return doc('Planeación OT '+t.ot,enc('FORMATO DE PLANEACIÓN','—','—','—')+
 '<table><tr><th colspan="4">1. INFORMACIÓN DEL PROYECTO</th></tr><tr><td><b>Cliente</b></td><td>'+esc(C[t.cliente_id]||'')+'</td><td><b>Responsable</b></td><td>'+esc(D.responsable||'')+'</td></tr><tr><td><b>Proyecto / OT</b></td><td>'+esc(t.ot)+' · '+esc(t.descripcion||'')+'</td><td><b>Fecha de inicio</b></td><td>'+fd(D.inicio)+'</td></tr><tr><td><b>¿Subcontratación?</b></td><td>'+esc(D.sub||'')+'</td><td><b>Subcontratado</b></td><td>'+esc(D.subn||'')+'</td></tr></table><br>'+
 '<table><tr><th colspan="2">2. ELEMENTOS DE ENTRADA</th></tr><tr><td style="width:30%"><b>Información requerida al cliente</b></td><td>'+esc(D.e1||'')+'</td></tr><tr><td><b>Normatividad aplicable</b></td><td>'+esc(D.e2||'')+'</td></tr><tr><td><b>Información de proyectos previos</b></td><td>'+esc(D.e3||'')+'</td></tr></table><br>'+
 '<table><tr><th>3. OBSERVACIONES COMPLEMENTARIAS / CAMBIOS NO PREVISTOS</th></tr><tr><td style="height:50px">'+esc(D.obs||'')+'</td></tr></table><br>'+
 '<table><tr><th colspan="7">4. ETAPAS DEL PROYECTO</th></tr><tr><th>Etapa</th><th>Responsable</th><th>Inicio</th><th>Término</th><th>Resultado</th><th>Revisión / validación</th><th>Observación</th></tr>'+ETAPAS.map(function(n,i){var e=E[i]||{};return'<tr><td>'+esc(n)+'</td><td>'+esc(e.resp||'')+'</td><td>'+fd(e.fi)+'</td><td>'+fd(e.ft)+'</td><td>'+esc(e.res||'')+'</td><td>'+esc(e.rev||'')+'</td><td>'+esc(e.obs||'')+'</td></tr>'}).join('')+'</table>')}
function imprimir(html){var w=window.open('','_blank');if(!w)return aviso('Permita las ventanas emergentes','err');w.document.open();w.document.write(html);w.document.close();setTimeout(function(){try{w.focus();w.print()}catch(e){}},500)}

// ---------- ZIP: una carpeta por OT, subcarpetas por documento ----------
async function zip(TS,btn,base,prog){
 if(!window.JSZip)return aviso('No se cargó la herramienta de ZIP','err');
 var C=await clientes(),z=base||new JSZip(),R=await regs(TS.map(function(t){return t.id})),n=0,tot=R.filter(function(x){return x.archivo}).length+TS.filter(function(t){return t.oc_archivo}).length,txt=btn&&btn.textContent;
 async function bajar(path){var u=await sb.storage.from('intranet').createSignedUrl(path,300);if(u.error)throw u.error;var r=await fetch(u.data.signedUrl);if(!r.ok)throw new Error('No se pudo descargar '+path);n++;if(prog)prog(n,tot);else if(btn)btn.textContent='Descargando '+n+' de '+tot+'…';return r.blob()}
 if(btn)btn.disabled=true;
 try{for(var i=0;i<TS.length;i++){var t=TS[i],RT=R.filter(function(x){return x.trabajo_id===t.id}),f=z.folder(limpio('OT '+t.ot+' - '+(C[t.cliente_id]||'')));
   f.file('00 F-PLA-007 Check list.html',checklistHTML(t,RT,C));
   for(var j=0;j<DOCS.length;j++){var d=DOCS[j],pre=String(j+1).padStart(2,'0')+' '+limpio(d.n),L=RT.filter(function(x){return x.doc===d.k&&x.archivo}),F=RT.filter(function(x){return x.doc===d.k&&x.datos}).pop();
    if(d.k==='oc'&&t.oc_archivo){f.file(pre+'/'+limpio(t.oc_archivo.split('__').pop()),await bajar(t.oc_archivo))}
    for(var m=0;m<L.length;m++)f.file(pre+'/'+limpio(L[m].nombre||('archivo'+m)),await bajar(L[m].archivo));
    if(F)f.file(pre+'/'+limpio(d.n)+'.html',d.k==='rev'?revHTML(t,F.datos,C):planHTML(t,F.datos,C))}}
  if(base)return true;
  var b=await z.generateAsync({type:'blob'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=(TS.length===1?'Expediente OT '+TS[0].ot:'Expedientes ISO '+TS.length+' OT')+'.zip';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);
  if(A&&A.log)A.log('descarga','expedientes ISO: '+TS.map(function(t){return t.ot}).join(','));
 }catch(e){if(base)throw e;err(e)}
 if(btn){btn.disabled=false;btn.textContent=txt}
}

// ---------- Lista de expedientes (Calidad, Ingeniería y Dirección) ----------
var LS={q:'',f:'todos',sel:{}};
async function lista(api,box,titulo){
 A=api;sb=api.sb;esc=api.esc;$=api.$;var C=await clientes();
 box.innerHTML='<div class="empty">Cargando expedientes…</div>';
 var T=[];for(var i=0;;i+=1000){var r=await sb.from('intra_trabajos').select('id,ot,cliente_id,descripcion,estatus,fecha_inicio,fecha_entrega,oc_archivo,owner,origen').order('id',{ascending:false}).range(i,i+999);if(r.error){box.innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';return}T=T.concat(r.data||[]);if(!r.data||r.data.length<1000)break}
 T=T.filter(function(t){return t.origen!=='carga_inicial'||t.estatus!=='terminado'});
 var R=[];try{R=await regs(T.map(function(t){return t.id}))}catch(e){box.innerHTML='<div class="empty">'+esc(e.message)+'</div>';return}
 function pinta(){
  var L=T.filter(function(t){var a=avance(t,R.filter(function(x){return x.trabajo_id===t.id}));t._av=a;var s=(t.ot+' '+(C[t.cliente_id]||'')+' '+(t.descripcion||'')).toLowerCase();
   return(!LS.q||s.indexOf(LS.q.toLowerCase())>=0)&&(LS.f==='todos'||(LS.f==='completos'?a[0]===a[1]:LS.f==='incompletos'?a[0]<a[1]:t.estatus===LS.f))});
  var nsel=Object.keys(LS.sel).filter(function(k){return LS.sel[k]}).length;
  box.innerHTML=(titulo?'<p class="dim" style="margin:-6px 0 12px">'+titulo+'</p>':'')+
   '<div class="fbar"><input class="inp" id="iQ" placeholder="Buscar OT, cliente o descripción…" value="'+esc(LS.q)+'" style="width:260px"><select class="inp" id="iF">'+[['todos','Todas las OT'],['activo','Activas'],['terminado','Terminadas'],['incompletos','Expediente incompleto'],['completos','Expediente completo']].map(function(x){return'<option value="'+x[0]+'"'+(LS.f===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select>'+
   '<span style="flex:1"></span><button class="btn ghost sm" id="iS">'+(nsel?'Quitar selección ('+nsel+')':'Seleccionar las mostradas')+'</button><button class="btn sm" id="iZs"'+(nsel?'':' disabled')+'>Descargar seleccionadas</button><button class="btn sm" id="iZt">Descargar todas las mostradas ('+L.length+')</button></div>'+
   '<div class="tbl"><table><thead><tr><th style="width:30px"></th><th>OT</th><th>Cliente</th><th>Descripción</th><th>Estatus</th><th>Expediente</th></tr></thead><tbody>'+
   (L.slice(0,500).map(function(t){var a=t._av,p=Math.round(a[0]/a[1]*100);return'<tr class="ck" data-id="'+t.id+'"><td><input type="checkbox" data-s="'+t.id+'"'+(LS.sel[t.id]?' checked':'')+'></td><td><b>'+esc(t.ot)+'</b></td><td>'+esc(C[t.cliente_id]||'')+'</td><td class="dim">'+esc((t.descripcion||'').slice(0,80))+'</td><td>'+(t.estatus==='terminado'?'<span class="st te">Terminado</span>':t.estatus==='pausado'?'<span class="st pa">En pausa</span>':'<span class="st ac">Activo</span>')+'</td>'+
    '<td><div class="iso-bar"><i style="width:'+p+'%;background:'+(p===100?'#22C55E':p>=50?'#EAB308':'#EF4444')+'"></i></div><small>'+a[0]+' de '+a[1]+'</small></td></tr>'}).join('')||'<tr><td colspan="6" class="dim">Sin OT.</td></tr>')+'</tbody></table></div>'+(L.length>500?'<p class="dim">Se muestran 500 de '+L.length+'; use la búsqueda.</p>':'');
  $('iQ').oninput=function(){LS.q=this.value;clearTimeout(LS.t);LS.t=setTimeout(function(){pinta();var e=$('iQ');e.focus();e.setSelectionRange(e.value.length,e.value.length)},300)};
  $('iF').onchange=function(){LS.f=this.value;pinta()};
  $('iS').onclick=function(){if(nsel)LS.sel={};else L.forEach(function(t){LS.sel[t.id]=1});pinta()};
  $('iZs').onclick=function(){zip(T.filter(function(t){return LS.sel[t.id]}),this)};
  $('iZt').onclick=function(){if(L.length>40&&!confirm('Va a descargar '+L.length+' expedientes en un solo ZIP. Puede tardar varios minutos. ¿Continuar?'))return;zip(L,this)};
  box.querySelector('tbody').onclick=function(e){var cb=e.target.closest('[data-s]');if(cb){LS.sel[cb.dataset.s]=cb.checked?1:0;var n2=Object.keys(LS.sel).filter(function(k){return LS.sel[k]}).length;$('iZs').disabled=!n2;$('iS').textContent=n2?'Quitar selección ('+n2+')':'Seleccionar las mostradas';return}
   var tr=e.target.closest('tr[data-id]');if(tr){var t=T.find(function(x){return x.id===+tr.dataset.id});expediente(api,t)}};
 }
 pinta();
}

var st=document.createElement('style');st.textContent='.iso-d{border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin-bottom:8px;background:var(--card)}.iso-h{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}.iso-a{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;align-items:center}'+
 '.iso-f{display:inline-flex;gap:4px;align-items:center;border:1px solid var(--line);border-radius:8px;padding:4px 8px;font-size:.82rem}.iso-f a{cursor:pointer;color:var(--tx)}.lnk{background:none;border:0;color:var(--tx3);cursor:pointer}.iso-q{margin-bottom:10px}.iso-q label{display:block;font-size:.85rem;margin-bottom:4px}'+
 '.iso-bar{height:6px;background:rgba(127,127,127,.2);border-radius:3px;width:120px}.iso-bar i{display:block;height:100%;border-radius:3px}';document.head.appendChild(st);
window.ISO={expediente:expediente,lista:lista,zip:zip,init:function(api){A=api;sb=api.sb;esc=api.esc;$=api.$},regs:regs,avance:avance,clientes:clientes,DOCS:DOCS,checklistHTML:checklistHTML};
})();
