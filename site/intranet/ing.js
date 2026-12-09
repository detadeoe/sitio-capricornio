/* Portal interno · Ingeniería: cotizaciones, trabajos activos (OT), clientes e indicadores */
(function(){
'use strict';
var css=document.createElement('style');css.textContent=
'.tabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 20px;border-bottom:1px solid var(--line)}'+
'.tab{padding:10px 14px;cursor:pointer;color:var(--tx2);font-weight:600;border-bottom:2px solid transparent;margin-bottom:-1px}'+
'.tab.on{color:var(--tx);border-color:var(--or)}'+
'.tool{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:14px}'+
'.chip{padding:7px 12px;border-radius:999px;border:1px solid var(--line2);color:var(--tx2);cursor:pointer;font-size:.85rem;font-weight:600;background:transparent}'+
'.chip.on{background:rgba(255,121,0,.14);border-color:rgba(255,121,0,.45);color:var(--tx)}'+
'.chip b{color:var(--orl);margin-left:4px}'+
'.inp{background:var(--bg);border:1.5px solid var(--line2);color:var(--tx);border-radius:10px;padding:9px 12px;font-size:.9rem;outline:none}'+
'.inp:focus{border-color:var(--or)}'+
'.tbl{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:auto}'+
'.tbl table td{vertical-align:top}.tbl tr.ck{cursor:pointer}.tbl tr.ck:hover td{background:rgba(255,255,255,.025)}'+
'.st{display:inline-block;font-size:.7rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;padding:3px 8px;border-radius:999px;white-space:nowrap}'+
'.st.ab{background:rgba(59,130,246,.15);color:#93C5FD}.st.ac{background:rgba(34,197,94,.15);color:#86EFAC}.st.re{background:rgba(239,68,68,.15);color:#FCA5A5}'+
'.st.pa{background:rgba(234,179,8,.15);color:#FDE047}.st.te{background:var(--card2);color:var(--tx3)}'+
'.sem{display:inline-flex;align-items:center;gap:6px;font-size:.82rem;white-space:nowrap}.sem i{width:9px;height:9px;border-radius:50%}'+
'.sem.v i{background:#22C55E}.sem.a i{background:#EAB308}.sem.r i{background:#EF4444}.sem.g i{background:#6B7480}'+
'.dim{color:var(--tx3);font-size:.8rem}.num{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}'+
'.ov{position:fixed;inset:0;background:rgba(5,6,8,.72);backdrop-filter:blur(4px);z-index:50;display:flex;align-items:flex-start;justify-content:center;padding:40px 16px;overflow:auto}'+
'.mdl{background:var(--card);border:1px solid var(--line2);border-radius:20px;width:100%;max-width:640px;padding:26px 26px 22px;box-shadow:0 30px 90px rgba(0,0,0,.6)}'+
'.mdl h3{font-family:Archivo,sans-serif;font-weight:900;font-stretch:80%;text-transform:uppercase;font-size:1.5rem;margin:6px 0 16px}'+
'.mdl label{display:block;font-size:.78rem;color:var(--tx2);margin:12px 0 5px;font-weight:600}'+
'.mdl .inp{width:100%}.mdl textarea.inp{min-height:70px;resize:vertical;font-family:inherit}'+
'.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}'+
'.acts{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:20px}'+
'.reco{margin-top:12px;border:1px solid rgba(255,121,0,.35);background:rgba(255,121,0,.07);border-radius:12px;padding:12px 14px;font-size:.86rem;line-height:1.5;color:var(--tx2)}'+
'.reco b{color:var(--tx)}'+
'.kv{display:grid;grid-template-columns:140px 1fr;gap:6px 12px;font-size:.9rem;margin-bottom:8px}.kv div:nth-child(odd){color:var(--tx3)}'+
'.thread{margin-top:16px;border-top:1px solid var(--line);padding-top:12px}'+
'.msg{padding:8px 0;border-bottom:1px dashed var(--line);font-size:.88rem}.msg small{color:var(--tx3)}'+
'.msg.sg{color:var(--orl)}'+
'.bars div{display:flex;align-items:center;gap:10px;font-size:.85rem;margin:6px 0}.bars span{flex:none;width:170px;color:var(--tx2)}.bars i{height:10px;border-radius:5px;background:var(--or);display:block}'+
'@media(max-width:700px){.two{grid-template-columns:1fr}.kv{grid-template-columns:1fr}}';
document.head.appendChild(css);

var A, sb, $, esc, TAB='cot', FILT='abierta', Q='', CLIS=[], MIS=[];
var MOTIVOS=['Precio','Tiempo de entrega','Se fue con otro proveedor','El cliente canceló el proyecto','Sin presupuesto del cliente','Especificación / alcance distinto','Equipo sin reparación','Por definir','Otro'];
function mx(n,m){if(n==null||n==='')return'—';return new Intl.NumberFormat('es-MX',{style:'currency',currency:m||'MXN',maximumFractionDigits:2}).format(n)}
function fd(d){if(!d)return'—';var p=String(d).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function hoy(){var d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}
function dias(a,b){return Math.round((new Date(b||hoy())-new Date(a))/864e5)}
function cliN(id){var c=CLIS.filter(function(x){return x.id===id})[0];return c?(c.empresa+(c.planta?' · '+c.planta:'')):'—'}
function quien(uid){return A.nombres[uid]||'—'}
function mio(r){return r.owner===A.me().user_id||A.esDir()}
function limpio(n){return n.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w.\- ]+/g,'_').trim()}
function modal(html){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl">'+html+'</div>';
 o.addEventListener('mousedown',function(e){if(e.target===o)o.remove()});document.body.appendChild(o);return o}
function err(e){alert((e&&e.message)||e)}

async function todo(mk){var out=[],i=0;while(true){var r=await mk().range(i,i+999);if(r.error)return r;out=out.concat(r.data||[]);if(!r.data||r.data.length<1000)break;i+=1000}return{data:out}}
async function cargaClientes(){var r=await todo(function(){return sb.from('intra_clientes').select('*').eq('activo',true).order('empresa').order('planta').order('id')});CLIS=r.data||[]}
function selCli(id,sel){return'<select class="inp" id="'+id+'"><option value="">— Seleccione cliente / planta —</option>'+
 CLIS.map(function(c){return'<option value="'+c.id+'"'+(c.id==sel?' selected':'')+'>'+esc(c.empresa+(c.planta?' · '+c.planta:''))+'</option>'}).join('')+
 '<option value="__nuevo">+ Agregar cliente / planta nueva…</option></select>'}
async function nuevoCliente(){
 return new Promise(function(res){
  var o=modal('<div class="mono">Catálogo</div><h3>Nuevo cliente / planta</h3>'+
   '<label>Empresa</label><input class="inp" id="nEmp" list="dlEmp" placeholder="Ej. nombre de la empresa">'+
   '<datalist id="dlEmp">'+Array.from(new Set(CLIS.map(function(c){return c.empresa}))).map(function(e){return'<option value="'+esc(e)+'">'}).join('')+'</datalist>'+
   '<label>Planta / sucursal (opcional)</label><input class="inp" id="nPla" placeholder="Ej. ciudad o nombre de la planta">'+
   '<div class="acts"><button class="btn ghost" id="nX">Cancelar</button><button class="btn" id="nOk">Guardar</button></div>');
  o.querySelector('#nX').onclick=function(){o.remove();res(null)};
  o.querySelector('#nOk').onclick=async function(){
   var e=o.querySelector('#nEmp').value.trim().toUpperCase(),p=o.querySelector('#nPla').value.trim().toUpperCase();
   if(!e)return alert('Escriba la empresa.');
   var r=await sb.from('intra_clientes').insert({empresa:e,planta:p}).select().single();
   if(r.error){if(/duplicate/i.test(r.error.message)){await cargaClientes();var ex=CLIS.filter(function(c){return c.empresa.toLowerCase()===e.toLowerCase()&&c.planta.toLowerCase()===p.toLowerCase()})[0];o.remove();return res(ex?ex.id:null)}return err(r.error)}
   A.log('cliente_alta',e+(p?' · '+p:''));await cargaClientes();o.remove();res(r.data.id)};
 })}
function hookCli(sel){sel.addEventListener('change',async function(){if(sel.value==='__nuevo'){var id=await nuevoCliente();var p=sel.parentNode;var nid=sel.id;sel.outerHTML=selCli(nid,id);hookCli(p.querySelector('#'+nid))}})}

// ---------- render principal ----------
async function render(api){
 A=api;sb=api.sb;$=api.$;esc=api.esc;
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Ingeniería</h2></div></div>'+
  '<div class="tabs" id="itabs">'+[['cot','Cotizaciones'],['trab','Trabajos activos'],['hist','Historial 2019–2025'],['cli','Clientes'],['doc','Documentos']].concat(A.esDir()?[['ind','Indicadores']]:[]).map(function(t){
   return'<div class="tab'+(t[0]===TAB?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('')+'</div><div id="ibody"></div>';
 $('itabs').onclick=function(e){var t=e.target.closest('.tab');if(t){TAB=t.dataset.t;render(A)}};
 await cargaClientes();
 if(TAB==='cot')return cotizaciones();
 if(TAB==='trab')return trabajos();
 if(TAB==='cli')return clientes();
 if(TAB==='ind')return indicadores();
 if(TAB==='hist')return historial();
 $('ibody').innerHTML='<p class="dim" style="margin:-6px 0 12px">'+(A.esDir()?'Dirección ve las carpetas de todo el personal del área.':'Solo usted y Dirección pueden ver esta carpeta.')+'</p><div id="docs"></div>';A.docs();
}

// ---------- cotizaciones ----------
async function cotizaciones(){
 var r=await todo(function(){return sb.from('intra_cotizaciones').select('*').order('fecha',{ascending:false}).order('id',{ascending:false})});
 if(r.error)return $('ibody').innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';
 MIS=r.data||[];
 var n={abierta:0,aceptada:0,rechazada:0};MIS.forEach(function(x){n[x.estatus]++});
 $('ibody').innerHTML='<div class="tool">'+
  [['abierta','Abiertas'],['aceptada','Aceptadas'],['rechazada','Rechazadas'],['todas','Todas']].map(function(f){
   return'<button class="chip'+(FILT===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+'<b>'+(f[0]==='todas'?MIS.length:n[f[0]])+'</b></button>'}).join('')+
  '<input class="inp" id="qq" placeholder="Buscar folio, cliente o descripción" style="flex:1;min-width:200px" value="'+esc(Q)+'">'+
  '<button class="btn" id="bSube">+ Subir cotización</button></div><div class="tbl" id="ct"></div>';
 [].forEach.call(document.querySelectorAll('.chip[data-f]'),function(c){c.onclick=function(){FILT=c.dataset.f;cotizaciones()}});
 $('qq').oninput=function(){Q=this.value;pinta()};
 $('bSube').onclick=subir;
 pinta();
 function pinta(){
  var q=Q.toLowerCase();
  var L=MIS.filter(function(x){return(FILT==='todas'||x.estatus===FILT)&&(!q||(x.folio+' '+cliN(x.cliente_id)+' '+x.descripcion).toLowerCase().indexOf(q)>=0)});
  var verQ=A.esDir()||L.some(function(x){return x.owner!==A.me().user_id});
  if(!L.length){$('ct').innerHTML='<div class="empty">'+(MIS.length?'No hay cotizaciones con ese filtro.':'Aún no hay cotizaciones. Use “Subir cotización” para registrar la primera.')+'</div>';return}
  $('ct').innerHTML='<table><tr><th>Folio</th><th>Cliente</th><th>Descripción</th><th class="num">Monto</th><th>Fecha</th><th>'+(FILT==='abierta'?'Días sin respuesta':'Estatus')+'</th>'+(verQ?'<th>Ingeniero</th>':'')+'</tr>'+
   L.map(function(x){
    var est=FILT==='abierta'?(function(d){return'<span class="sem '+(d>30?'r':d>15?'a':'v')+'"><i></i>'+d+' día'+(d===1?'':'s')+'</span>'})(dias(x.fecha)):
     '<span class="st '+(x.estatus==='abierta'?'ab':x.estatus==='aceptada'?'ac':'re')+'">'+x.estatus+'</span>'+(x.motivo_rechazo?'<div class="dim">'+esc(x.motivo_rechazo)+'</div>':'');
    return'<tr class="ck" data-id="'+x.id+'"><td><b>'+esc(x.folio)+'</b>'+(x.compartida?' <span class="dim">· compartida</span>':'')+'</td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+esc(x.descripcion)+'</td><td class="num">'+mx(x.monto,x.moneda)+'</td><td>'+fd(x.fecha)+'</td><td>'+est+'</td>'+(verQ?'<td>'+esc(quien(x.owner))+'</td>':'')+'</tr>'}).join('')+'</table>';
  $('ct').onclick=function(e){var tr=e.target.closest('tr[data-id]');if(tr)verCot(+tr.dataset.id)};
 }
}
async function leerPdf(file){
 try{
  if(!window.pdfjsLib)return'';
  pdfjsLib.GlobalWorkerOptions.workerSrc='/pdfjs/pdf.worker.min.js';
  var doc=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise,t='';
  for(var i=1;i<=Math.min(doc.numPages,3);i++){var c=await(await doc.getPage(i)).getTextContent();t+=c.items.map(function(x){return x.str}).join(' ')+'\n'}
  return t;
 }catch(e){return''}
}
function adivinar(t){
 var o={};if(!t)return o;var T=t.replace(/\s+/g,' ');
 var m=T.match(/(?:oleo\s*)?cot(?:izaci[oó]n)?\.?\s*(?:no\.?|n[uú]m(?:ero)?\.?|#|:)?\s*([A-Z]{0,4}[-\s]?\d{3,6})/i);if(m)o.folio=m[1].replace(/\s/g,'');
 var tot=T.match(/total[^0-9$]{0,25}\$?\s*([\d,]+\.\d{2})/gi);if(tot){var v=tot[tot.length-1].match(/([\d,]+\.\d{2})/);if(v)o.monto=v[1].replace(/,/g,'')}
 if(/\bUSD\b|d[oó]lares/i.test(T))o.moneda='USD';
 var lt=T.toLowerCase(),best=null,bs=0;
 CLIS.forEach(function(c){var s=0;if(lt.indexOf(c.empresa.toLowerCase())>=0)s+=2;if(c.planta&&lt.indexOf(c.planta.toLowerCase())>=0)s+=2;if(s>bs){bs=s;best=c}});
 if(best&&bs>=2)o.cliente=best.id;
 return o;
}
function subir(){
 var o=modal('<div class="mono">Cotizaciones</div><h3>Subir cotización</h3>'+
  '<label>Archivo de la cotización (PDF)</label><input class="inp" type="file" id="sF" accept="application/pdf,.pdf,.xlsx,.xls,.docx,.doc">'+
  '<div class="dim" id="sLee" style="margin-top:6px"></div>'+
  '<div class="two"><div><label>No. de cotización</label><input class="inp" id="sFo" placeholder="Folio"></div><div><label>Fecha</label><input class="inp" type="date" id="sFe" value="'+hoy()+'"></div></div>'+
  '<label>Cliente / planta</label><div>'+selCli('sCl')+'</div>'+
  '<label>Descripción del trabajo</label><textarea class="inp" id="sDe" placeholder="Ej. Reparación de cilindro hidráulico de plato giratorio"></textarea>'+
  '<div class="two"><div><label>Monto (antes de IVA)</label><input class="inp" id="sMo" inputmode="decimal" placeholder="0.00"></div><div><label>Moneda</label><select class="inp" id="sMn"><option>MXN</option><option>USD</option></select></div></div>'+
  '<div class="reco" id="sRe">Escriba la descripción y le muestro cómo se han cotizado trabajos parecidos.</div>'+
  '<label style="display:flex;gap:8px;align-items:center;margin-top:14px;color:var(--tx)"><input type="checkbox" id="sCo"> Compartir con los demás ingenieros (solo podrán verla y comentar)</label>'+
  '<div class="acts"><button class="btn ghost" id="sX">Cancelar</button><button class="btn" id="sOk">Guardar cotización</button></div>');
 var q=function(id){return o.querySelector('#'+id)};
 hookCli(q('sCl'));
 q('sX').onclick=function(){o.remove()};
 q('sF').onchange=async function(){var f=this.files[0];if(!f)return;
  if(!/pdf$/i.test(f.name)){q('sLee').textContent='Archivo listo. Capture los datos abajo.';return}
  q('sLee').textContent='Leyendo el PDF…';var g=adivinar(await leerPdf(f));
  if(g.folio&&!q('sFo').value)q('sFo').value=g.folio;
  if(g.monto&&!q('sMo').value)q('sMo').value=g.monto;
  if(g.moneda)q('sMn').value=g.moneda;
  if(g.cliente&&!q('sCl').value)q('sCl').value=g.cliente;
  q('sLee').textContent=(g.folio||g.monto||g.cliente)?'Llené lo que pude leer del PDF. Revíselo antes de guardar.':'No pude leer datos del PDF; captúrelos abajo.';
  reco();
 };
 var tm;function reco(){clearTimeout(tm);tm=setTimeout(async function(){
  var d=q('sDe').value.trim();if(d.length<6){q('sRe').innerHTML='Escriba la descripción y le muestro cómo se han cotizado trabajos parecidos.';return}
  var r=await sb.rpc('intra_precios_parecidos',{texto:d,cli:+q('sCl').value||null});var s=(r.data||[])[0];
  if(!s||!s.total){q('sRe').innerHTML='Todavía no hay cotizaciones parecidas en la memoria. Conforme se vayan registrando, aquí aparecerán rangos de precio y qué tanto se aceptan.';return}
  var ac=s.total?Math.round(s.aceptadas/s.total*100):0;
  q('sRe').innerHTML='<b>Memoria de precios:</b> hay <b>'+s.total+'</b> cotizacion'+(s.total===1?'':'es')+' parecida'+(s.total===1?'':'s')+' (MXN). '+
   'Rango <b>'+mx(s.minimo)+' – '+mx(s.maximo)+'</b>, promedio <b>'+mx(s.promedio)+'</b>. '+
   (s.prom_aceptadas!=null?'Las que se <b>aceptaron</b> promediaron <b>'+mx(s.prom_aceptadas)+'</b>. ':'')+
   'Se han aceptado <b>'+ac+'%</b>'+(s.rechazadas?' y rechazado '+s.rechazadas:'')+'.'+(s.mismo_cliente?' '+s.mismo_cliente+' fueron para este mismo cliente.':'')+
   (function(){var m=parseFloat(q('sMo').value);if(!m||!s.promedio)return'';var p=Math.round((m/s.promedio-1)*100);
     return'<br>Su monto está <b>'+(p>=0?p+'% arriba':(-p)+'% abajo')+'</b> del promedio'+(s.prom_aceptadas!=null?' y '+(function(){var p2=Math.round((m/s.prom_aceptadas-1)*100);return(p2>=0?p2+'% arriba':(-p2)+'% abajo')+' de lo que se ha aceptado'})():'')+'.'})();
 },450)}
 q('sDe').oninput=reco;q('sMo').oninput=reco;q('sCl').addEventListener('change',reco);
 q('sOk').onclick=async function(){
  var f=q('sF').files[0],fo=q('sFo').value.trim(),cl=+q('sCl').value,de=q('sDe').value.trim();
  if(!f)return alert('Adjunte el archivo de la cotización.');
  if(!fo)return alert('Escriba el número de cotización.');
  if(!cl)return alert('Seleccione el cliente / planta.');
  if(!de)return alert('Escriba la descripción.');
  this.disabled=true;
  var path='ingenieria/'+A.me().user_id+'/cotizaciones/'+limpio(fo)+'__'+Date.now()+'__'+limpio(f.name);
  var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});
  if(u.error){this.disabled=false;return err(u.error)}
  var mo=parseFloat(String(q('sMo').value).replace(/[^\d.]/g,''));
  var r=await sb.from('intra_cotizaciones').insert({folio:fo,cliente_id:cl,descripcion:de,monto:isNaN(mo)?null:mo,moneda:q('sMn').value,fecha:q('sFe').value||hoy(),archivo:path,compartida:q('sCo').checked}).select().single();
  if(r.error){await sb.storage.from('intranet').remove([path]);this.disabled=false;return alert(/duplicate/i.test(r.error.message)?'Ya existe una cotización con el folio '+fo+'.':r.error.message)}
  A.log('cotizacion_alta',fo);o.remove();FILT='abierta';cotizaciones();
 };
}
async function hilo(tipo,id,box){
 var r=await sb.from('intra_comentarios').select('*').eq('tipo',tipo).eq('ref_id',id).order('creado');
 box.innerHTML='<h4 style="margin:0 0 6px;font-size:.9rem">Seguimiento y comentarios</h4>'+((r.data||[]).map(function(c){
  return'<div class="msg'+(c.clase!=='comentario'?' sg':'')+'"><small>'+esc(c.autor_nombre||'')+' · '+new Date(c.creado).toLocaleString('es-MX')+(c.clase!=='comentario'?' · '+c.clase:'')+'</small><div>'+esc(c.texto)+'</div></div>'}).join('')||'<div class="dim">Sin comentarios.</div>')+
  '<div style="display:flex;gap:8px;margin-top:10px"><input class="inp" id="hT" placeholder="Escribir comentario…" style="flex:1"><button class="btn sm" id="hOk">Enviar</button></div>';
 box.querySelector('#hOk').onclick=async function(){var t=box.querySelector('#hT').value.trim();if(!t)return;
  var x=await sb.from('intra_comentarios').insert({tipo:tipo,ref_id:id,texto:t,autor_nombre:A.me().nombre});if(x.error)return err(x.error);hilo(tipo,id,box)};
}
async function nota(tipo,id,clase,texto){return sb.from('intra_comentarios').insert({tipo:tipo,ref_id:id,clase:clase,texto:texto,autor_nombre:A.me().nombre})}
async function abrirArchivo(p){var u=await sb.storage.from('intranet').createSignedUrl(p,60);if(u.error)return err(u.error);A.log('descarga',p);window.open(u.data.signedUrl,'_blank','noopener')}
function verCot(id){
 var x=MIS.filter(function(c){return c.id===id})[0];if(!x)return;var own=mio(x);
 var o=modal('<div class="mono">Cotización</div><h3>'+esc(x.folio)+'</h3>'+
  '<div class="kv"><div>Cliente</div><div>'+esc(cliN(x.cliente_id))+'</div><div>Descripción</div><div>'+esc(x.descripcion)+'</div>'+
  '<div>Monto</div><div>'+mx(x.monto,x.moneda)+'</div><div>Fecha</div><div>'+fd(x.fecha)+'</div><div>Ingeniero</div><div>'+esc(quien(x.owner))+'</div>'+
  '<div>Estatus</div><div><span class="st '+(x.estatus==='abierta'?'ab':x.estatus==='aceptada'?'ac':'re')+'">'+x.estatus+'</span>'+(x.estatus==='abierta'?' <span class="dim">· '+dias(x.fecha)+' días sin respuesta</span>':'')+'</div>'+
  (x.motivo_rechazo?'<div>Motivo de rechazo</div><div><b>'+esc(x.motivo_rechazo)+'</b>'+(x.detalle_rechazo?'<br>'+esc(x.detalle_rechazo):'')+'</div>':'')+
  (x.total_con_iva?'<div>Total con IVA</div><div>'+mx(x.total_con_iva,x.moneda)+'</div>':'')+(x.condiciones_pago?'<div>Pago</div><div>'+esc(x.condiciones_pago)+'</div>':'')+
  (x.tiempo_entrega?'<div>Tiempo de entrega</div><div>'+esc(x.tiempo_entrega)+'</div>':'')+(x.revision?'<div>Revisión</div><div>'+esc(x.revision)+'</div>':'')+'</div>'+
  '<div id="vPart"></div><div id="vMat"></div>'+
  '<div class="acts" style="justify-content:flex-start">'+(x.archivo?'<button class="btn ghost sm" id="vA">Ver archivo</button>':'')+
  (own&&x.estatus==='abierta'?'<button class="btn sm" id="vAc">✓ Aceptada</button><button class="btn ghost sm" id="vRe">✕ Rechazada</button><button class="btn ghost sm" id="vSg">Registrar seguimiento</button>':'')+
  (own?'<button class="btn ghost sm" id="vCo">'+(x.compartida?'Dejar de compartir':'Compartir con ingeniería')+'</button>':'')+
  (own&&x.estatus==='abierta'?'<button class="btn ghost sm" id="vDel">Eliminar</button>':'')+'</div>'+
  '<div class="thread" id="vH"></div><div class="acts"><button class="btn ghost" id="vX">Cerrar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};
 q('vX').onclick=function(){o.remove()};
 if(q('vA'))q('vA').onclick=function(){abrirArchivo(x.archivo)};
 hilo('cotizacion',x.id,q('vH'));detalleCot(x,q('vPart'),q('vMat'));
 if(q('vCo'))q('vCo').onclick=async function(){var r=await sb.from('intra_cotizaciones').update({compartida:!x.compartida}).eq('id',x.id);if(r.error)return err(r.error);o.remove();cotizaciones()};
 if(q('vDel'))q('vDel').onclick=async function(){if(!confirm('¿Eliminar la cotización '+x.folio+'? No se puede deshacer.'))return;
  var r=await sb.from('intra_cotizaciones').delete().eq('id',x.id);if(r.error)return err(r.error);if(x.archivo)await sb.storage.from('intranet').remove([x.archivo]);A.log('cotizacion_baja',x.folio);o.remove();cotizaciones()};
 if(q('vSg'))q('vSg').onclick=async function(){var t=prompt('¿Qué respondió el cliente o qué seguimiento se hizo?');if(!t)return;await nota('cotizacion',x.id,'seguimiento',t);hilo('cotizacion',x.id,q('vH'))};
 if(q('vRe'))q('vRe').onclick=function(){o.remove();rechazar(x)};
 if(q('vAc'))q('vAc').onclick=function(){o.remove();aceptar(x)};
}
function rechazar(x){
 var o=modal('<div class="mono">Cotización '+esc(x.folio)+'</div><h3>Marcar como rechazada</h3>'+
  '<label>Motivo</label><select class="inp" id="rM"><option value="">— Seleccione —</option>'+MOTIVOS.map(function(m){return'<option>'+m+'</option>'}).join('')+'</select>'+
  '<label>Detalle (qué dijo el cliente)</label><textarea class="inp" id="rD" placeholder="Ej. el otro proveedor cotizó 15% abajo; pidieron entrega en 2 semanas"></textarea>'+
  '<label>Fecha de respuesta</label><input class="inp" type="date" id="rF" value="'+hoy()+'">'+
  '<div class="acts"><button class="btn ghost" id="rX">Cancelar</button><button class="btn" id="rOk">Guardar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};q('rX').onclick=function(){o.remove()};
 q('rOk').onclick=async function(){var m=q('rM').value,d=q('rD').value.trim();if(!m)return alert('Seleccione el motivo.');if(m==='Otro'&&!d)return alert('Escriba el detalle.');
  var r=await sb.from('intra_cotizaciones').update({estatus:'rechazada',motivo_rechazo:m,detalle_rechazo:d||null,fecha_respuesta:q('rF').value,actualizado:new Date().toISOString()}).eq('id',x.id);
  if(r.error)return err(r.error);await nota('cotizacion',x.id,'sistema','Rechazada: '+m+(d?' — '+d:''));A.log('cotizacion_rechazada',x.folio);o.remove();cotizaciones()};
}
function formTrabajo(pre,onOk){
 var o=modal('<div class="mono">'+(pre.cot?'Cotización '+esc(pre.cot.folio)+' aceptada':'Trabajo')+'</div><h3>'+(pre.cot?'Liberar trabajo':'Nueva OT')+'</h3>'+
  '<div class="two"><div><label>¿Qué OT será este trabajo?</label><input class="inp" id="tOt" placeholder="No. de OT"></div><div><label>Fecha de entrega comprometida</label><input class="inp" type="date" id="tFe"></div></div>'+
  (pre.cot?'':'<label>Cliente / planta</label><div>'+selCli('tCl')+'</div>')+
  '<label>Descripción</label><textarea class="inp" id="tDe">'+esc(pre.cot?pre.cot.descripcion:'')+'</textarea>'+
  '<label>¿Cómo autorizó el cliente?</label><select class="inp" id="tAu"><option value="orden_compra">Orden de compra</option><option value="telefonica">Autorización telefónica</option><option value="correo">Autorización por correo / WhatsApp</option><option value="mostrador">Trabajo de la calle (autorizado en mostrador)</option></select>'+
  '<div class="two" id="tOcB"><div><label>No. de orden de compra del cliente</label><input class="inp" id="tOc" placeholder="'+(pre.cot?'Requerido':'Opcional')+'"></div><div><label>Archivo de la orden de compra</label><input class="inp" type="file" id="tOf"></div></div>'+
  '<label>¿Está ligada a la OT activa de otro ingeniero?</label><select class="inp" id="tAs"><option value="">No, es un trabajo independiente</option></select>'+
  '<label style="display:flex;gap:8px;align-items:center;margin-top:14px;color:var(--tx)"><input type="checkbox" id="tCo"'+(pre.cot&&pre.cot.compartida?' checked':'')+'> Compartir con los demás ingenieros (solo ver y comentar)</label>'+
  '<div class="acts"><button class="btn ghost" id="tX">Cancelar</button><button class="btn" id="tOk">'+(pre.cot?'Liberar trabajo':'Guardar OT')+'</button></div>');
 var q=function(i){return o.querySelector('#'+i)};q('tX').onclick=function(){o.remove()};
 if(q('tCl'))hookCli(q('tCl'));
 q('tAu').onchange=function(){q('tOcB').style.opacity=this.value==='orden_compra'?1:.5};
 sb.rpc('intra_ots_activas').then(function(r){(r.data||[]).forEach(function(t){var op=document.createElement('option');op.value=t.id;op.textContent='OT '+t.ot+' · '+t.cliente+' · '+t.responsable;q('tAs').appendChild(op)})});
 q('tOk').onclick=async function(){
  var ot=q('tOt').value.trim(),fe=q('tFe').value,de=q('tDe').value.trim(),oc=q('tOc').value.trim(),f=q('tOf').files[0],cl=pre.cot?pre.cot.cliente_id:+q('tCl').value;
  if(!ot)return alert('Escriba el número de OT.');if(!fe)return alert('Ponga la fecha de entrega.');if(!cl)return alert('Seleccione el cliente.');if(!de)return alert('Escriba la descripción.');
  var au=q('tAu').value;if(pre.cot&&au==='orden_compra'&&(!oc||!f))return alert('Para liberar el trabajo adjunte la orden de compra (número y archivo).');
  this.disabled=true;var path=null;
  if(f){path='ingenieria/'+A.me().user_id+'/ordenes-compra/OT'+limpio(ot)+'__'+Date.now()+'__'+limpio(f.name);
   var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error){this.disabled=false;return err(u.error)}}
  var r=await sb.from('intra_trabajos').insert({ot:ot,cotizacion_id:pre.cot?pre.cot.id:null,cliente_id:cl,descripcion:de,oc_numero:oc||null,oc_archivo:path,autorizacion:au,fecha_entrega:fe,ot_asociada:+q('tAs').value||null,compartida:q('tCo').checked}).select().single();
  if(r.error){if(path)await sb.storage.from('intranet').remove([path]);this.disabled=false;return alert(/duplicate/i.test(r.error.message)?'La OT '+ot+' ya existe.':r.error.message)}
  A.log('ot_alta',ot);o.remove();onOk&&onOk(r.data)};
}
function aceptar(x){
 formTrabajo({cot:x},async function(t){
  await sb.from('intra_cotizaciones').update({estatus:'aceptada',fecha_respuesta:hoy(),actualizado:new Date().toISOString()}).eq('id',x.id);
  await nota('cotizacion',x.id,'sistema','Aceptada. Se liberó la OT '+t.ot+(t.oc_numero?' (OC '+t.oc_numero+')':' ('+t.autorizacion+')')+'.');
  A.log('cotizacion_aceptada',x.folio+' → OT '+t.ot);TAB='trab';render(A)});
}

// ---------- trabajos ----------
var TF='curso',TRAB=[];
function semaforo(t){
 if(t.estatus==='terminado')return'<span class="sem g"><i></i>Entregado '+fd(t.terminado_en)+'</span>';
 var d=dias(hoy(),t.fecha_entrega);
 if(d<0)return'<span class="sem r"><i></i>Atrasado '+(-d)+' día'+(d===-1?'':'s')+'</span>';
 if(d<=3)return'<span class="sem a"><i></i>Vence en '+d+' día'+(d===1?'':'s')+'</span>';
 return'<span class="sem v"><i></i>A tiempo · '+d+' días</span>';
}
async function trabajos(){
 var r=await todo(function(){return sb.from('intra_trabajos').select('*').order('fecha_entrega').order('id')});
 if(r.error)return $('ibody').innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';
 TRAB=r.data||[];var byId={};TRAB.forEach(function(t){byId[t.id]=t});
 function falta(t){if(t.origen==='carga_inicial'&&t.estatus==='terminado')return false;return !t.cotizacion_id||(t.autorizacion==='orden_compra'&&!t.oc_archivo)}
 var c={curso:0,atr:0,pau:0,ter:0,doc:0};TRAB.forEach(function(t){if(falta(t))c.doc++;if(t.estatus==='terminado')c.ter++;else{c.curso++;if(t.estatus==='pausado')c.pau++;if(dias(hoy(),t.fecha_entrega)<0)c.atr++}});
 $('ibody').innerHTML='<div class="tool">'+[['curso','En curso',c.curso],['atr','Atrasados',c.atr],['pau','En pausa',c.pau],['ter','Terminados',c.ter],['doc','Faltan documentos',c.doc]].map(function(f){
   return'<button class="chip'+(TF===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+'<b>'+f[2]+'</b></button>'}).join('')+
  '<span style="flex:1"></span><button class="btn" id="bOt">+ Nueva OT</button></div>'+
  '<p class="dim" style="margin:-4px 0 12px">Los trabajos se liberan al marcar una cotización como aceptada. Use “Nueva OT” para trabajos sin cotización registrada o para ligar su OT a la de otro ingeniero.</p><div class="tbl" id="tt"></div>';
 [].forEach.call(document.querySelectorAll('.chip[data-f]'),function(b){b.onclick=function(){TF=b.dataset.f;trabajos()}});
 $('bOt').onclick=function(){formTrabajo({},function(){trabajos()})};
 var L=TRAB.filter(function(t){if(TF==='doc')return falta(t);return TF==='ter'?t.estatus==='terminado':t.estatus!=='terminado'&&(TF==='curso'||(TF==='atr'&&dias(hoy(),t.fecha_entrega)<0)||(TF==='pau'&&t.estatus==='pausado'))});
 if(!L.length){$('tt').innerHTML='<div class="empty">No hay trabajos en esta vista.</div>';return}
 var verQ=A.esDir()||L.some(function(t){return t.owner!==A.me().user_id});
 $('tt').innerHTML='<table><tr><th>OT</th><th>Cliente</th><th>Descripción</th><th>Entrega</th><th>Situación</th>'+(verQ?'<th>Ingeniero</th>':'')+'</tr>'+L.map(function(t){
  return'<tr class="ck" data-id="'+t.id+'"><td><b>'+esc(t.ot)+'</b>'+(t.ot_asociada?'<div class="dim">ligada a OT '+esc(byId[t.ot_asociada]?byId[t.ot_asociada].ot:'#'+t.ot_asociada)+'</div>':'')+'</td><td>'+esc(cliN(t.cliente_id))+'</td><td>'+esc(t.descripcion)+(falta(t)?'<div class="dim" style="color:#FDE047">Falta: '+[!t.cotizacion_id?'cotización':'',(t.autorizacion==='orden_compra'&&!t.oc_archivo)?'orden de compra':''].filter(Boolean).join(' y ')+'</div>':'')+'</td><td>'+fd(t.fecha_entrega)+'</td><td>'+
   (t.estatus==='pausado'?'<span class="st pa">En pausa</span><div class="dim">'+esc(t.motivo_pausa||'')+'</div>':semaforo(t))+'</td>'+(verQ?'<td>'+esc(quien(t.owner))+'</td>':'')+'</tr>'}).join('')+'</table>';
 $('tt').onclick=function(e){var tr=e.target.closest('tr[data-id]');if(tr)verTrab(+tr.dataset.id,byId)};
}
function verTrab(id,byId){
 var t=TRAB.filter(function(x){return x.id===id})[0];if(!t)return;var own=mio(t);
 var o=modal('<div class="mono">Trabajo</div><h3>OT '+esc(t.ot)+'</h3>'+
  '<div class="kv"><div>Cliente</div><div>'+esc(cliN(t.cliente_id))+'</div><div>Descripción</div><div>'+esc(t.descripcion)+'</div>'+
  '<div>Autorización</div><div>'+({orden_compra:'Orden de compra',telefonica:'Telefónica',correo:'Correo / WhatsApp',mostrador:'Trabajo de la calle'}[t.autorizacion]||'—')+(t.oc_numero?' · OC '+esc(t.oc_numero):'')+'</div><div>Inicio</div><div>'+fd(t.fecha_inicio)+'</div><div>Entrega</div><div>'+fd(t.fecha_entrega)+' · '+semaforo(t)+'</div>'+
  (t.ot_asociada?'<div>Ligada a</div><div>OT '+esc(byId[t.ot_asociada]?byId[t.ot_asociada].ot:'#'+t.ot_asociada)+'</div>':'')+
  (t.fecha_ingreso?'<div>Ingreso</div><div>'+fd(t.fecha_ingreso)+'</div>':'')+(t.plazo_dias?'<div>Plazo</div><div>'+t.plazo_dias+' días</div>':'')+
  (t.revisor?'<div>Revisó</div><div>'+esc(t.revisor)+'</div>':'')+(t.tornero?'<div>Tornero</div><div>'+esc(t.tornero)+'</div>':'')+
  (t.etapa?'<div>Etapa</div><div>'+esc({revision:'Revisión',autorizacion:'Autorización',produccion:'Producción',ensamble:'Ensamble',terminado:'Terminado'}[t.etapa])+'</div>':'')+
  (t.estatus==='terminado'&&t.a_tiempo!=null?'<div>Entrega</div><div>'+(t.a_tiempo?'<span class="st ac">A tiempo</span>':'<span class="st re">Tarde</span>')+(t.terminado_en?' · '+fd(t.terminado_en):'')+'</div>':'')+
  (t.notas?'<div>Notas</div><div>'+esc(t.notas)+'</div>':'')+
  '<div>Ingeniero</div><div>'+esc(quien(t.owner))+'</div><div>Estatus</div><div>'+(t.estatus==='pausado'?'<span class="st pa">En pausa</span> '+esc(t.motivo_pausa||''):t.estatus==='terminado'?'<span class="st te">Terminado</span>':'<span class="st ac">Activo</span>')+'</div></div>'+
  '<div class="acts" style="justify-content:flex-start">'+(t.cotizacion_id?'<button class="btn ghost sm" id="wVc">Ver cotización</button>':'')+(t.oc_archivo?'<button class="btn ghost sm" id="wA">Ver orden de compra</button>':'')+
  (own&&!t.cotizacion_id?'<button class="btn sm" id="wAc">+ Adjuntar cotización</button>':'')+(own&&!t.oc_archivo?'<button class="btn sm" id="wAo">+ Adjuntar orden de compra / autorización</button>':'')+
  (own&&t.estatus==='activo'?'<button class="btn ghost sm" id="wP">Pausar</button>':'')+(own&&t.estatus==='pausado'?'<button class="btn sm" id="wR">Reanudar</button>':'')+
  (own&&t.estatus!=='terminado'?'<button class="btn ghost sm" id="wF">Cambiar fecha de entrega</button><button class="btn sm" id="wT">✓ Terminado / entregado</button>':'')+
  (own?'<button class="btn ghost sm" id="wC">'+(t.compartida?'Dejar de compartir':'Compartir con ingeniería')+'</button>':'')+'</div>'+
  '<div class="reco" style="border-color:var(--line2);background:transparent">Próximamente en este trabajo: <b>lista de materiales con fechas → Compras</b>, <b>requisiciones</b>, <b>trabajadores asignados</b> y la <b>carpeta ISO automática</b>.</div>'+
  '<div class="thread" id="wH"></div><div class="acts"><button class="btn ghost" id="wX">Cerrar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};q('wX').onclick=function(){o.remove()};hilo('trabajo',t.id,q('wH'));
 function upd(ch,txt,clase){return async function(){var r=await sb.from('intra_trabajos').update(ch).eq('id',t.id);if(r.error)return err(r.error);if(txt)await nota('trabajo',t.id,clase||'sistema',txt);o.remove();trabajos()}}
 if(q('wA'))q('wA').onclick=function(){abrirArchivo(t.oc_archivo)};
 if(q('wVc'))q('wVc').onclick=async function(){var r=await sb.from('intra_cotizaciones').select('*').eq('id',t.cotizacion_id).single();if(r.error)return err(r.error);MIS=[r.data];o.remove();verCot(r.data.id)};
 if(q('wAc'))q('wAc').onclick=function(){o.remove();adjCot(t)};
 if(q('wAo'))q('wAo').onclick=function(){o.remove();adjOc(t)};
 if(q('wP'))q('wP').onclick=function(){var m=prompt('¿Por qué se pausa la OT '+t.ot+'? (obligatorio)');if(!m||!m.trim())return;upd({estatus:'pausado',motivo_pausa:m.trim()},'Pausa: '+m.trim(),'pausa')()};
 if(q('wR'))q('wR').onclick=upd({estatus:'activo',motivo_pausa:null},'Se reanudó el trabajo.','reanuda');
 if(q('wT'))q('wT').onclick=function(){if(confirm('¿Marcar la OT '+t.ot+' como terminada/entregada hoy?'))upd({estatus:'terminado',terminado_en:hoy()},'Trabajo terminado y entregado.')()};
 if(q('wF'))q('wF').onclick=function(){var f=prompt('Nueva fecha de entrega (AAAA-MM-DD):',t.fecha_entrega);if(!f||!/^\d{4}-\d{2}-\d{2}$/.test(f))return;var m=prompt('¿Motivo del cambio de fecha?')||'';upd({fecha_entrega:f},'Fecha de entrega cambiada de '+fd(t.fecha_entrega)+' a '+fd(f)+(m?' — '+m:''))()};
 if(q('wC'))q('wC').onclick=upd({compartida:!t.compartida});
}

async function detalleCot(x,bp,bm){
 var p=await sb.from('intra_cot_partidas').select('cantidad,descripcion,importe').eq('cotizacion_id',x.id).order('orden');
 if(p.data&&p.data.length)bp.innerHTML='<div class="mono" style="margin:14px 0 6px">Partidas</div><div class="tbl"><table><tr><th class="num">Cant.</th><th>Concepto</th><th class="num">Importe</th></tr>'+
  p.data.map(function(r){return'<tr><td class="num">'+(r.cantidad==null?'':+r.cantidad)+'</td><td>'+esc(r.descripcion)+'</td><td class="num">'+(r.importe==null?'':mx(r.importe,x.moneda))+'</td></tr>'}).join('')+'</table></div>';
 var m=await sb.from('intra_cot_materiales').select('cantidad,unidad,en_stock,descripcion,precio').eq('cotizacion_id',x.id).order('orden');
 if(m.data&&m.data.length)bm.innerHTML='<div class="mono" style="margin:14px 0 6px">Materiales requeridos</div><div class="tbl"><table><tr><th class="num">Cant.</th><th>Unidad</th><th>Material</th><th>Stock</th><th class="num">Precio</th></tr>'+
  m.data.map(function(r){return'<tr><td class="num">'+(r.cantidad==null?'':+r.cantidad)+'</td><td>'+esc(r.unidad||'')+'</td><td>'+esc(r.descripcion)+'</td><td>'+esc(r.en_stock||'')+'</td><td class="num">'+(r.precio==null?'':mx(r.precio))+'</td></tr>'}).join('')+'</table></div>';
}
var HQ='';
async function historial(){
 var r=await todo(function(){return sb.from('intra_historial_ot').select('*').order('fecha_ingreso',{ascending:false,nullsFirst:false}).order('id')});
 if(r.error)return $('ibody').innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';
 var H=r.data||[];
 $('ibody').innerHTML='<div class="tool"><input class="inp" id="hq" placeholder="Buscar OT, cliente o descripción" style="flex:1;min-width:200px" value="'+esc(HQ)+'"><span class="dim">'+H.length+' OT · solo consulta</span></div><div class="tbl" id="ht"></div>';
 $('hq').oninput=function(){HQ=this.value;pinta()};pinta();
 function pinta(){var q=HQ.toLowerCase();
  var L=H.filter(function(x){return!q||(x.ot+' '+cliN(x.cliente_id)+' '+(x.descripcion||'')).toLowerCase().indexOf(q)>=0}).slice(0,400);
  if(!L.length){$('ht').innerHTML='<div class="empty">'+(H.length?'Sin resultados.':'No hay historial registrado.')+'</div>';return}
  $('ht').innerHTML='<table><tr><th>OT</th><th>Cliente</th><th>Descripción</th><th>Ingreso</th><th>Autorización</th><th>Terminó</th><th>Estatus</th>'+(A.esDir()?'<th>Ingeniero</th>':'')+'</tr>'+L.map(function(x){
   return'<tr><td><b>'+esc(x.ot)+'</b></td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+esc(x.descripcion||'')+'</td><td>'+fd(x.fecha_ingreso)+'</td><td>'+fd(x.fecha_autorizacion)+'</td><td>'+fd(x.fecha_termino||x.fecha_entrega)+'</td><td>'+esc((x.estatus||'').replace(/_/g,' '))+'</td>'+(A.esDir()?'<td>'+esc(quien(x.owner))+'</td>':'')+'</tr>'}).join('')+'</table>'+(L.length===400?'<div class="dim" style="padding:8px">Mostrando 400; use el buscador para encontrar más.</div>':'');
 }
}
function adjCot(t){
 var o=modal('<div class="mono">OT '+esc(t.ot)+'</div><h3>Adjuntar cotización</h3>'+
  '<label>Archivo de la cotización</label><input class="inp" type="file" id="aF" accept="application/pdf,.pdf,.xlsx,.xls,.docx,.doc"><div class="dim" id="aL" style="margin-top:6px"></div>'+
  '<div class="two"><div><label>No. de cotización</label><input class="inp" id="aFo"></div><div><label>Fecha de la cotización</label><input class="inp" type="date" id="aFe" value="'+(t.fecha_inicio||hoy())+'"></div></div>'+
  '<div class="two"><div><label>Monto (antes de IVA)</label><input class="inp" id="aMo" inputmode="decimal"></div><div><label>Moneda</label><select class="inp" id="aMn"><option>MXN</option><option>USD</option></select></div></div>'+
  '<div class="acts"><button class="btn ghost" id="aX">Cancelar</button><button class="btn" id="aOk">Guardar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};q('aX').onclick=function(){o.remove()};
 q('aF').onchange=async function(){var f=this.files[0];if(!f||!/pdf$/i.test(f.name))return;q('aL').textContent='Leyendo el PDF…';var g=adivinar(await leerPdf(f));
  if(g.folio&&!q('aFo').value)q('aFo').value=g.folio;if(g.monto&&!q('aMo').value)q('aMo').value=g.monto;if(g.moneda)q('aMn').value=g.moneda;
  q('aL').textContent=(g.folio||g.monto)?'Llené lo que pude leer. Revíselo.':'Capture los datos abajo.'};
 q('aOk').onclick=async function(){var f=q('aF').files[0],fo=q('aFo').value.trim();if(!f)return alert('Adjunte el archivo.');if(!fo)return alert('Escriba el número de cotización.');
  this.disabled=true;var path='ingenieria/'+t.owner+'/cotizaciones/'+limpio(fo)+'__'+Date.now()+'__'+limpio(f.name);
  var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error){this.disabled=false;return err(u.error)}
  var mo=parseFloat(String(q('aMo').value).replace(/[^\d.]/g,''));
  var r=await sb.from('intra_cotizaciones').insert({folio:fo,cliente_id:t.cliente_id,descripcion:t.descripcion,monto:isNaN(mo)?null:mo,moneda:q('aMn').value,fecha:q('aFe').value||hoy(),archivo:path,estatus:'aceptada',fecha_respuesta:t.fecha_inicio,compartida:t.compartida,owner:t.owner}).select().single();
  if(r.error){await sb.storage.from('intranet').remove([path]);this.disabled=false;return alert(/duplicate/i.test(r.error.message)?'Ya existe una cotización con el folio '+fo+'.':r.error.message)}
  await sb.from('intra_trabajos').update({cotizacion_id:r.data.id}).eq('id',t.id);
  await nota('trabajo',t.id,'sistema','Se adjuntó la cotización '+fo+'.');A.log('cotizacion_adjunta','OT '+t.ot+' ← '+fo);o.remove();trabajos()};
}
function adjOc(t){
 var o=modal('<div class="mono">OT '+esc(t.ot)+'</div><h3>Orden de compra / autorización</h3>'+
  '<label>¿Cómo autorizó el cliente?</label><select class="inp" id="bAu"><option value="orden_compra">Orden de compra</option><option value="telefonica">Autorización telefónica</option><option value="correo">Autorización por correo / WhatsApp</option><option value="mostrador">Trabajo de la calle (autorizado en mostrador)</option></select>'+
  '<div class="two"><div><label>No. de orden de compra</label><input class="inp" id="bOc" value="'+esc(t.oc_numero||'')+'"></div><div><label>Archivo (OC, correo o captura)</label><input class="inp" type="file" id="bF"></div></div>'+
  '<div class="acts"><button class="btn ghost" id="bX">Cancelar</button><button class="btn" id="bOk">Guardar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};q('bX').onclick=function(){o.remove()};q('bAu').value=t.autorizacion||'orden_compra';
 q('bOk').onclick=async function(){var au=q('bAu').value,oc=q('bOc').value.trim(),f=q('bF').files[0];
  if(au==='orden_compra'&&(!oc||!f))return alert('Escriba el número y adjunte el archivo de la orden de compra.');
  this.disabled=true;var path=null;
  if(f){path='ingenieria/'+t.owner+'/ordenes-compra/OT'+limpio(t.ot)+'__'+Date.now()+'__'+limpio(f.name);var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error){this.disabled=false;return err(u.error)}}
  var ch={autorizacion:au,oc_numero:oc||null};if(path)ch.oc_archivo=path;
  var r=await sb.from('intra_trabajos').update(ch).eq('id',t.id);if(r.error){this.disabled=false;return err(r.error)}
  await nota('trabajo',t.id,'sistema','Se registró la autorización del cliente'+(oc?' (OC '+oc+')':'')+'.');A.log('oc_adjunta','OT '+t.ot);o.remove();trabajos()};
}

// ---------- clientes ----------
async function clientes(){
 var g={};CLIS.forEach(function(c){(g[c.empresa]=g[c.empresa]||[]).push(c)});
 var em=Object.keys(g).sort();
 $('ibody').innerHTML='<div class="tool"><p class="dim" style="margin:0;flex:1">Cada empresa puede tener varias plantas. Las cotizaciones y trabajos se ligan a la planta.</p><button class="btn" id="bCl">+ Cliente / planta</button></div>'+
  (em.length?'<div class="grid">'+em.map(function(e){return'<div class="card"><h3>'+esc(e)+'</h3><p>'+g[e].map(function(c){return esc(c.planta||'(sin planta)')}).join('<br>')+'</p></div>'}).join('')+'</div>':
  '<div class="empty card">El catálogo está vacío. Agregue el primer cliente.</div>');
 $('bCl').onclick=async function(){await nuevoCliente();clientes()};
}

// ---------- indicadores (Dirección) ----------
async function indicadores(){
 var r=await todo(function(){return sb.from('intra_cotizaciones').select('*').order('id')});var C=r.data||[];
 var t=await sb.from('intra_trabajos').select('*').neq('estatus','terminado');var T=t.data||[];
 var agr={},mot={};
 C.forEach(function(x){var k=cliN(x.cliente_id);var a=agr[k]=agr[k]||{n:0,ab:0,ac:0,re:0,mc:0,mg:0};a.n++;
  if(x.estatus==='abierta')a.ab++;if(x.estatus==='aceptada'){a.ac++;a.mg+=+x.monto||0}if(x.estatus==='rechazada'){a.re++;mot[x.motivo_rechazo]=(mot[x.motivo_rechazo]||0)+1}a.mc+=+x.monto||0});
 var tot=C.length,ac=C.filter(function(x){return x.estatus==='aceptada'}).length,re=C.filter(function(x){return x.estatus==='rechazada'}).length;
 var viejas=C.filter(function(x){return x.estatus==='abierta'&&dias(x.fecha)>15}).sort(function(a,b){return a.fecha<b.fecha?-1:1});
 var atr=T.filter(function(x){return dias(hoy(),x.fecha_entrega)<0});
 var mx2=Math.max.apply(null,Object.values(mot).concat([1]));
 $('ibody').innerHTML='<div class="grid">'+
  [['Cotizaciones',tot],['Aceptación',tot?Math.round(ac/(ac+re||1)*100)+'%':'—'],['Abiertas +15 días',viejas.length],['Trabajos atrasados',atr.length]].map(function(k){
   return'<div class="card"><p>'+k[0]+'</p><h3 style="font-size:2rem;margin:6px 0 0">'+k[1]+'</h3></div>'}).join('')+'</div>'+
  '<div class="sec"><h4>Por cliente / planta</h4><div class="tbl"><table><tr><th>Cliente</th><th class="num">Cotizadas</th><th class="num">Abiertas</th><th class="num">Aceptadas</th><th class="num">Rechazadas</th><th class="num">% acept.</th><th class="num">Monto cotizado</th><th class="num">Monto ganado</th></tr>'+
  (Object.keys(agr).sort(function(a,b){return agr[b].n-agr[a].n}).map(function(k){var a=agr[k];
   return'<tr><td>'+esc(k)+'</td><td class="num">'+a.n+'</td><td class="num">'+a.ab+'</td><td class="num">'+a.ac+'</td><td class="num">'+a.re+'</td><td class="num">'+(a.ac+a.re?Math.round(a.ac/(a.ac+a.re)*100)+'%':'—')+'</td><td class="num">'+mx(a.mc)+'</td><td class="num">'+mx(a.mg)+'</td></tr>'}).join('')||'<tr><td colspan="8" class="dim">Sin datos todavía.</td></tr>')+'</table></div></div>'+
  '<div class="sec"><h4>¿Por qué nos rechazan?</h4><div class="card bars">'+(Object.keys(mot).length?Object.keys(mot).sort(function(a,b){return mot[b]-mot[a]}).map(function(m){
   return'<div><span>'+esc(m)+'</span><i style="width:'+Math.max(6,mot[m]/mx2*260)+'px"></i>'+mot[m]+'</div>'}).join(''):'<p class="dim">Sin rechazos registrados.</p>')+'</div></div>'+
  '<div class="sec"><h4>Pedir retroalimentación (abiertas con más de 15 días)</h4><div class="tbl"><table><tr><th>Folio</th><th>Cliente</th><th>Descripción</th><th class="num">Monto</th><th>Días</th><th>Ingeniero</th></tr>'+
  (viejas.map(function(x){return'<tr><td>'+esc(x.folio)+'</td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+esc(x.descripcion)+'</td><td class="num">'+mx(x.monto,x.moneda)+'</td><td>'+dias(x.fecha)+'</td><td>'+esc(quien(x.owner))+'</td></tr>'}).join('')||'<tr><td colspan="6" class="dim">Ninguna.</td></tr>')+'</table></div></div>'+
  '<div class="sec"><h4>Trabajos atrasados</h4><div class="tbl"><table><tr><th>OT</th><th>Cliente</th><th>Entrega</th><th>Situación</th><th>Ingeniero</th></tr>'+
  (atr.map(function(x){return'<tr><td>'+esc(x.ot)+'</td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+fd(x.fecha_entrega)+'</td><td>'+semaforo(x)+'</td><td>'+esc(quien(x.owner))+'</td></tr>'}).join('')||'<tr><td colspan="5" class="dim">Ninguno.</td></tr>')+'</table></div></div>';
}

window.INGE={render:render};
})();
