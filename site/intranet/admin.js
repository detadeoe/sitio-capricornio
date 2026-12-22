// Área de Administración: facturas por cobrar (emitida → subida al portal del cliente → pagada) con aviso al ingeniero
(function(){
var A,sb,esc,$,TAB='fac',Q={f:'cobrar',c:'',q:''},L=[];
var css=document.createElement('style');css.textContent=
'.ad-t{width:100%;border-collapse:collapse;font-size:.86rem}.ad-t th,.ad-t td{border-bottom:1px solid var(--line);padding:9px 8px;text-align:left;vertical-align:top}.ad-t th{color:var(--tx3);font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;font-weight:700}.ad-t td.n,.ad-t th.n{text-align:right;white-space:nowrap}.ad-t tr.ck{cursor:pointer}.ad-t tr.ck:hover td{background:rgba(255,121,0,.05)}'+
'.ad-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:0 0 16px}.ad-kpi div{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px}.ad-kpi p{margin:0;color:var(--tx3);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;font-weight:700}.ad-kpi h3{margin:6px 0 2px;font-size:1.35rem}.ad-kpi small{color:var(--tx3)}'+
'.ad-st{display:inline-block;border-radius:999px;padding:3px 10px;font-size:.74rem;font-weight:700;white-space:nowrap}.ad-st.emitida{background:rgba(202,138,4,.16);color:#CA8A04}.ad-st.en_portal{background:rgba(37,99,235,.18);color:#60A5FA}.ad-st.pagada{background:rgba(22,163,74,.16);color:#16A34A}.ad-st.cancelada{background:var(--card2);color:var(--tx3)}'+
'.ad-lk{font-size:.78rem;color:var(--tx2)}.ad-lk b{color:var(--tx)}.ad-warn{color:#CA8A04;font-size:.78rem}';
document.head.appendChild(css);
var EST={emitida:'Por subir al portal',en_portal:'En portal del cliente',pagada:'Pagada',cancelada:'Cancelada'};
function mx(n){if(n==null||n===''||isNaN(n))return'—';return new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n)}
function fd(d){if(!d)return'—';var p=String(d).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function hoy(){var d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}
function dias(f){if(!f)return null;return Math.round((new Date(hoy()+'T12:00:00')-new Date(String(f).slice(0,10)+'T12:00:00'))/864e5)}
function num(v){var n=parseFloat(String(v==null?'':v).replace(/[$,\s]/g,''));return isNaN(n)?null:n}
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase()}
function st(s){return'<span class="ad-st '+s+'">'+(EST[s]||s)+'</span>'}
function err(e){alert((e&&e.message)||e)}
function modal(h,w){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl" style="max-width:'+(w||'760px')+'">'+h+'</div>';document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-x]'))o.remove()});return o}
async function carga(){var r=await sb.rpc('adm_facturas_lista');if(r.error)throw r.error;L=r.data||[];return L}
async function render(api){A=api;sb=api.sb;esc=api.esc;$=api.$;
 var tabs=[['fac','Facturas por cobrar'],['doc','Documentos']];
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Administración</h2></div></div><div class="tabs" id="adT">'+tabs.map(function(t){return'<div class="tab'+(TAB===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('')+'</div><div id="adB"><div class="empty">Cargando…</div></div>';
 $('adT').onclick=function(e){var t=e.target.closest('[data-t]');if(t){TAB=t.dataset.t;render(api)}};
 if(TAB==='doc'){$('adB').innerHTML='<p class="dim">'+(A.esDir&&A.esDir()?'Dirección ve las carpetas de todo el personal del área.':'Solo usted y Dirección pueden ver esta carpeta.')+'</p><div id="docs"></div>';return A.docs&&A.docs()}
 try{await carga()}catch(e){$('adB').innerHTML='<div class="empty">No se pudo cargar: '+esc(e.message||e)+'</div>';return}
 facturas()}
function facturas(){var b=$('adB');
 var viv=L.filter(function(f){return f.estatus==='emitida'||f.estatus==='en_portal'});
 var sum=function(a){return a.reduce(function(s,f){return s+Number(f.total||0)},0)};
 var sinPortal=viv.filter(function(f){return f.estatus==='emitida'}),enPortal=viv.filter(function(f){return f.estatus==='en_portal'});
 var mes=hoy().slice(0,7),pagMes=L.filter(function(f){return f.estatus==='pagada'&&String(f.fecha_pago||'').slice(0,7)===mes});
 var clientes={};L.forEach(function(f){clientes[f.cliente||'—']=1});
 b.innerHTML='<div class="ad-kpi"><div><p>Por cobrar (con IVA)</p><h3>'+mx(sum(viv))+'</h3><small>'+viv.length+' factura'+(viv.length===1?'':'s')+'</small></div>'+
  '<div><p>Por subir al portal</p><h3>'+mx(sum(sinPortal))+'</h3><small>'+sinPortal.length+' factura'+(sinPortal.length===1?'':'s')+'</small></div>'+
  '<div><p>En portal del cliente</p><h3>'+mx(sum(enPortal))+'</h3><small>'+enPortal.length+' esperando pago</small></div>'+
  '<div><p>Cobrado este mes</p><h3>'+mx(sum(pagMes))+'</h3><small>'+pagMes.length+' factura'+(pagMes.length===1?'':'s')+'</small></div></div>'+
  (function(){var sp=L.filter(function(f){return!f.archivo&&f.estatus!=='cancelada'}).length;return sp?'<div class="ad-warn" style="background:rgba(202,138,4,.1);border:1px solid rgba(202,138,4,.35);border-radius:12px;padding:10px 12px;margin:0 0 12px;font-size:.86rem">📄 <b>'+sp+' factura'+(sp===1?'':'s')+' sin PDF.</b> Toque <b>+ Subir facturas (PDF)</b> y seleccione todos los PDF juntos: cada uno se pega solo a su factura por el folio fiscal.</div>':''})()+'<div class="tool"><button class="btn" id="adUp">+ Subir facturas (PDF)</button>'+
  ['cobrar','emitida','en_portal','pagada','todas'].map(function(k){return'<button class="chip'+(Q.f===k?' on':'')+'" data-f="'+k+'">'+({cobrar:'Por cobrar',emitida:'Por subir al portal',en_portal:'En portal',pagada:'Pagadas',todas:'Todas'})[k]+'</button>'}).join('')+
  '<select class="inp" id="adC" style="max-width:260px"><option value="">Todos los clientes</option>'+Object.keys(clientes).sort().map(function(c){return'<option'+(Q.c===c?' selected':'')+'>'+esc(c)+'</option>'}).join('')+'</select>'+
  '<input class="inp" id="adQ" placeholder="Folio, OC, descripción" style="flex:1;min-width:200px" value="'+esc(Q.q)+'"></div><div id="adR"></div>';
 function pinta(){Q.q=$('adQ').value;Q.c=$('adC').value;var q=norm(Q.q);
  var R=L.filter(function(f){return(Q.f==='todas'||(Q.f==='cobrar'?(f.estatus==='emitida'||f.estatus==='en_portal'):f.estatus===Q.f))&&(!Q.c||(f.cliente||'—')===Q.c)&&(!q||norm([f.folio,f.oc,f.descripcion,f.cliente,f.cot_folio].join(' ')).indexOf(q)>=0)});
  $('adR').innerHTML=R.length?'<p class="dim">'+R.length+' factura'+(R.length===1?'':'s')+' · '+mx(sum(R))+' con IVA</p><div class="tbl"><table class="ad-t"><tr><th>Folio</th><th>Fecha</th><th>Cliente</th><th>Concepto</th><th class="n">Total con IVA</th><th>Estado</th><th>Ingeniero</th></tr>'+
   R.map(function(f){var d=dias(f.fecha);return'<tr class="ck" data-id="'+f.id+'"><td><b>'+esc(f.folio)+'</b>'+(f.archivo?'':'<div class="ad-warn">sin PDF</div>')+(f.metodo?'<div class="dim">'+esc(f.metodo)+'</div>':'')+'</td><td>'+fd(f.fecha)+(f.estatus!=='pagada'&&d!=null?'<div class="dim">hace '+d+' día'+(d===1?'':'s')+'</div>':'')+'</td><td>'+esc(f.cliente||'—')+'</td><td>'+esc(String(f.descripcion||'').slice(0,90))+(f.oc?'<div class="dim">OC '+esc(f.oc)+'</div>':'')+'</td><td class="n"><b>'+mx(f.total)+'</b><div class="dim">'+mx(f.subtotal)+' sin IVA</div></td><td>'+st(f.estatus)+(f.estatus==='en_portal'&&f.fecha_portal?'<div class="dim">desde '+fd(f.fecha_portal)+'</div>':'')+(f.estatus==='pagada'?'<div class="dim">'+fd(f.fecha_pago)+'</div>':'')+'</td><td class="ad-lk">'+(f.ingeniero_nombre?'<b>'+esc(f.ingeniero_nombre)+'</b>'+(f.cot_folio?'<div>Cot. '+esc(f.cot_folio)+(f.ot?' · OT '+esc(f.ot):'')+'</div>':f.cot_folio_ref?'<div>Cot. '+esc(f.cot_folio_ref)+' <span class="dim">(se liga al cargar sus expedientes)</span></div>':''):'<span class="dim">Sin ligar</span>')+(f.notas?'<div class="ad-warn">'+esc(f.notas)+'</div>':'')+'</td></tr>'}).join('')+'</table></div>':'<div class="empty">No hay facturas con ese filtro.</div>'}
 b.querySelector('.tool').onclick=function(e){var c=e.target.closest('[data-f]');if(c){Q.f=c.dataset.f;facturas()}};
 var t;$('adQ').oninput=function(){clearTimeout(t);t=setTimeout(pinta,200)};$('adC').onchange=pinta;
 $('adUp').onclick=subir;
 b.onclick=function(e){var r=e.target.closest('tr[data-id]');if(r)ver(+r.dataset.id)};pinta()}
async function abrePdf(f){if(!f.archivo)return alert('Esta factura aún no tiene PDF: use "Subir PDF de esta factura".');var u=await sb.storage.from('intranet').createSignedUrl(f.archivo,120);if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank','noopener')}
function ver(id){var f=L.filter(function(x){return x.id===id})[0];if(!f)return;
 var o=modal('<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div class="mono">Factura</div>'+st(f.estatus)+'</div><h3 style="margin:6px 0">'+esc(f.folio)+' · '+esc(f.cliente||'')+'</h3>'+
  '<div class="kv"><div>Fecha</div><div>'+fd(f.fecha)+'</div><div>RFC</div><div>'+esc(f.rfc||'—')+'</div><div>Concepto</div><div>'+esc(f.descripcion||'—')+'</div>'+(f.oc?'<div>Orden de compra</div><div>'+esc(f.oc)+'</div>':'')+
  '<div>Subtotal sin IVA</div><div>'+mx(f.subtotal)+'</div><div>IVA</div><div>'+mx(f.iva)+'</div>'+(Number(f.retencion)?'<div>Retención</div><div>'+mx(f.retencion)+'</div>':'')+'<div>Total con IVA</div><div><b>'+mx(f.total)+'</b></div><div>Método de pago</div><div>'+esc(f.metodo||'—')+'</div><div>Folio fiscal</div><div class="dim">'+esc(f.uuid||'—')+'</div>'+
  (f.fecha_portal?'<div>Subida al portal</div><div>'+fd(f.fecha_portal)+'</div>':'')+(f.fecha_pago?'<div>Pagada</div><div>'+fd(f.fecha_pago)+(f.monto_pagado?' · '+mx(f.monto_pagado):'')+'</div>':'')+'</div>'+
  '<div class="mono" style="margin:14px 0 6px">Ligada a</div><div class="ad-lk" id="vfL">'+(f.ingeniero_nombre?'<b>'+esc(f.ingeniero_nombre)+'</b>'+(f.cot_folio?' · cotización '+esc(f.cot_folio):'')+(f.ot?' · OT '+esc(f.ot):'')+(f.cot_folio_ref&&!f.cot_folio?' · cotización '+esc(f.cot_folio_ref)+' (se liga sola cuando se cargue en el portal)':''):'<span class="dim">Sin ligar a una cotización. Al ligarla, el ingeniero recibe los avisos.</span>')+(f.notas?'<div class="ad-warn" style="margin-top:4px">'+esc(f.notas)+'</div>':'')+'</div>'+
  '<div class="tool" style="margin-top:8px"><input class="inp" id="vfQ" placeholder="Ligar: buscar cotización por folio, cliente o monto" style="flex:1"><button class="btn ghost sm" id="vfQb">Buscar</button>'+(f.cotizacion_id||f.cot_folio_ref?'<button class="btn ghost sm" id="vfQu">Quitar liga</button>':'')+'</div><div id="vfR"></div>'+
  '<div class="acts" style="flex-wrap:wrap;justify-content:flex-start">'+(f.archivo?'<button class="btn ghost" id="vfP">📄 Ver PDF</button>':'<label class="btn ghost" style="cursor:pointer">📄 Subir PDF de esta factura<input type="file" id="vfU" accept=".pdf" hidden></label>')+'<span style="flex:1"></span>'+
  (f.estatus==='emitida'?'<button class="btn" data-s="en_portal">✓ Ya se subió al portal del cliente</button>':'')+
  (f.estatus!=='pagada'&&f.estatus!=='cancelada'?'<button class="btn" data-s="pagada">✓ Pagada</button>':'')+
  (f.estatus!=='emitida'?'<button class="btn ghost" data-s="emitida">Regresar a "por subir"</button>':'')+
  (f.estatus!=='cancelada'?'<button class="btn ghost" data-s="cancelada">Cancelada</button>':'')+'<button class="btn ghost" data-x>Cerrar</button></div>','820px');
 var q=function(i){return o.querySelector('#'+i)};
 if(q('vfP'))q('vfP').onclick=function(){abrePdf(f)};
 if(q('vfU'))q('vfU').onchange=async function(){var fl=this.files[0];if(!fl)return;try{var d=await leePdf(fl);
   if(d.uuid&&d.uuid!==String(f.uuid||'').toLowerCase())throw new Error('Ese PDF es de otra factura (folio '+(d.folio||'?')+'). Elija el PDF de la factura '+f.folio+'.');
   var ruta='adm/facturas/'+String(f.fecha||hoy()).slice(0,4)+'/'+f.folio+'_'+(f.uuid||'sin-uuid')+'.pdf';
   var up=await sb.storage.from('intranet').upload(ruta,fl,{upsert:true,contentType:'application/pdf'});if(up.error)throw up.error;
   var x=await sb.from('adm_facturas').update({archivo:ruta,archivo_nombre:fl.name}).eq('id',f.id);if(x.error)throw x.error;
   o.remove();await carga();facturas()}catch(e){err(e)}};
 o.querySelector('.mdl').addEventListener('click',async function(e){var b=e.target.closest('[data-s]');if(!b)return;var s=b.dataset.s,c={estatus:s};
  if(s==='en_portal'){var fp=prompt('¿Qué día se subió al portal del cliente? (aaaa-mm-dd)',hoy());if(fp==null)return;c.fecha_portal=fp}
  if(s==='pagada'){var fq=prompt('¿Qué día se pagó? (aaaa-mm-dd)',hoy());if(fq==null)return;var mp=prompt('Monto pagado con IVA',String(f.total));if(mp==null)return;c.fecha_pago=fq;c.monto_pagado=num(mp)}
  if(s==='cancelada'&&!confirm('¿Marcar la factura '+f.folio+' como cancelada?'))return;
  if(s==='emitida'){c.fecha_pago=null;c.monto_pagado=null}
  b.disabled=true;var x=await sb.from('adm_facturas').update(c).eq('id',f.id);if(x.error){b.disabled=false;return err(x.error)}
  o.remove();await carga();facturas()});
 async function busca(){var t=q('vfQ').value.trim();if(t.length<2)return;var r=await sb.rpc('adm_buscar_cot',{q:t});if(r.error)return err(r.error);var R=r.data||[];
  q('vfR').innerHTML=R.length?'<table class="ad-t">'+R.map(function(c){return'<tr><td><b>'+esc(c.folio)+'</b><div class="dim">'+esc(c.cliente||'')+'</div></td><td>'+esc(String(c.descripcion||'').slice(0,70))+'</td><td class="n">'+mx(c.monto)+'</td><td>'+esc(c.ingeniero||'')+(c.ot?'<div class="dim">OT '+esc(c.ot)+'</div>':'')+'</td><td><button class="btn sm" data-lg="'+c.id+'">Ligar</button></td></tr>'}).join('')+'</table>':'<div class="dim">No encontré cotizaciones con eso.</div>'}
 q('vfQb').onclick=busca;q('vfQ').onkeydown=function(e){if(e.key==='Enter')busca()};
 if(q('vfQu'))q('vfQu').onclick=async function(){var x=await sb.rpc('adm_fac_ligar',{fid:f.id,cid:null});if(x.error)return err(x.error);o.remove();await carga();facturas()};
 q('vfR').onclick=async function(e){var b=e.target.closest('[data-lg]');if(!b)return;var x=await sb.rpc('adm_fac_ligar',{fid:f.id,cid:+b.dataset.lg});if(x.error)return err(x.error);o.remove();await carga();facturas()}}
// Subir facturas: lee el PDF (o XML del SAT) y crea o completa la factura; liga sola por OC
async function leePdf(file){if(!window.pdfjsLib)throw new Error('Falta el lector de PDF');pdfjsLib.GlobalWorkerOptions.workerSrc='/pdfjs/pdf.worker.min.js';
 var doc=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise,t='';for(var p=1;p<=Math.min(doc.numPages,3);p++){var c=await(await doc.getPage(p)).getTextContent();t+=c.items.map(function(i){return i.str}).join(' ')+' '}
 t=t.replace(/\s+/g,' ');var g=function(r){var m=t.match(r);return m?m[1]:null};
 var rfcs=t.match(/R\.?F\.?C\.?:?\s*([A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3})/g)||[];
 var tot=(t.match(/Total\s+([\d,]+\.\d\d)/g)||[]).pop();
 var desc=g(/Importe\s+(?:[\d.,]+\s+)?(?:\d+\s+[A-Z0-9]{2,3}\s+\d{8}\s+)?(.+?)\s+Importe con letra/i)||'';desc=desc.replace(/[\d,]+\.\d\d/g,'').replace(/\s+/g,' ').trim().slice(0,300);
 return{folio:g(/Folio\s+(\d+)/),uuid:(g(/([0-9a-fA-F]{8}\s*-\s*[0-9a-fA-F]{4}\s*-\s*[0-9a-fA-F]{4}\s*-\s*[0-9a-fA-F]{4}\s*-\s*[0-9a-fA-F]{12})/)||'').replace(/\s+/g,'').toLowerCase()||null,fecha:(g(/Fecha\s+(\d{4}\s*-\s*\d\d\s*-\s*\d\d)/)||'').replace(/\s+/g,'')||null,
  cliente:g(/Cliente:\s+(.+?)\s+R\.F\.C/),rfc:rfcs.length>1?rfcs[1].replace(/.*:\s*/,''):null,metodo:g(/(PPD|PUE)\s*-/),
  subtotal:num(g(/Subtotal\s+([\d,]+\.\d\d)/)),iva:num(g(/Impuestos Trasladados\s+([\d,]+\.\d\d)/)),total:tot?num(tot.replace('Total','')):null,
  oc:g(/Orden de Compra:?\s*(\d{6,13})/i),descripcion:desc}}
function subir(){var o=modal('<div class="mono">Administración</div><h3>Subir facturas</h3><p class="dim">Elija o arrastre los PDF de las facturas (pueden ser varios). El sistema lee folio, cliente, montos y OC; si la factura ya está cargada solo le pone el PDF. Si la OC coincide con un trabajo, la liga al ingeniero.</p><div class="tool"><label class="btn" style="cursor:pointer">📁 Elegir la carpeta completa<input type="file" id="suD" webkitdirectory multiple hidden></label><label class="btn ghost" style="cursor:pointer">Elegir archivos PDF<input type="file" id="suF" multiple accept=".pdf" hidden></label></div><div id="suM" class="dim" style="margin-top:10px"></div><div class="acts"><button class="btn ghost" data-x>Cerrar</button></div>');
 o.querySelector('#suD').onchange=o.querySelector('#suF').onchange=async function(){var fs=[].slice.call(this.files).filter(function(f){return/\.pdf$/i.test(f.name)}),m=o.querySelector('#suM'),ok=0,nu=0,mal=[];
  for(var i=0;i<fs.length;i++){var f=fs[i];m.textContent='Leyendo '+(i+1)+' de '+fs.length+'…';
   try{var d=await leePdf(f);if(!d.uuid||!d.folio)throw new Error('no parece factura');
    var ruta='adm/facturas/'+d.fecha.slice(0,4)+'/'+d.folio+'_'+d.uuid+'.pdf';
    var up=await sb.storage.from('intranet').upload(ruta,f,{upsert:true,contentType:'application/pdf'});if(up.error)throw up.error;
    var r=await sb.rpc('adm_fac_cargar',{d:Object.assign({archivo:ruta,archivo_nombre:f.name},d)});if(r.error)throw r.error;if(r.data==='nueva')nu++;else ok++}
   catch(e){mal.push(f.name+': '+(e.message||e))}}
  m.innerHTML='✓ '+nu+' factura(s) nuevas, '+ok+' ya estaban (se les puso el PDF).'+(mal.length?'<div class="ad-warn">No se pudieron leer: '+mal.map(esc).join('<br>')+'</div>':'');await carga();facturas()}}
window.ADMIN={render:render};
})();
