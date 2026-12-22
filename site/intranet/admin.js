// Área de Administración: facturas por cobrar (emitida → subida al portal del cliente → pagada) con aviso al ingeniero
(function(){
var A,sb,esc,$,TAB='fac',Q={f:'cobrar',c:'',q:''},L=[];
var css=document.createElement('style');css.textContent=
'.ad-t{width:100%;border-collapse:collapse;font-size:.86rem}.ad-t th,.ad-t td{border-bottom:1px solid var(--line);padding:9px 8px;text-align:left;vertical-align:top}.ad-t th{color:var(--tx3);font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;font-weight:700}.ad-t td.n,.ad-t th.n{text-align:right;white-space:nowrap}.ad-t tr.ck{cursor:pointer}.ad-t tr.ck:hover td{background:rgba(255,121,0,.05)}'+
'.ad-kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:0 0 16px}.ad-kpi div{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px}.ad-kpi p{margin:0;color:var(--tx3);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;font-weight:700}.ad-kpi h3{margin:6px 0 2px;font-size:1.35rem}.ad-kpi small{color:var(--tx3)}'+
'.ad-st{display:inline-block;border-radius:999px;padding:3px 10px;font-size:.74rem;font-weight:700;white-space:nowrap}.ad-st.emitida{background:rgba(202,138,4,.16);color:#CA8A04}.ad-st.en_portal{background:rgba(37,99,235,.18);color:#60A5FA}.ad-st.pagada{background:rgba(22,163,74,.16);color:#16A34A}.ad-st.cancelada{background:var(--card2);color:var(--tx3)}'+
'.ad-lk{font-size:.78rem;color:var(--tx2)}.ad-lk b{color:var(--tx)}.ad-warn{color:#CA8A04;font-size:.78rem}'+
'.ad-tg{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:12px}.ad-tc{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;cursor:pointer}.ad-tc:hover{border-color:rgba(255,121,0,.5)}.ad-mini{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-size:.8rem;color:var(--tx2)}.ad-mini b{color:var(--tx)}'+
'.ad-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.ad-form label{display:flex;flex-direction:column;gap:4px;font-size:.78rem;color:var(--tx3)}.ad-fold{display:flex;flex-wrap:wrap;gap:8px}.ad-f{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:9px 12px;cursor:pointer;font-size:.86rem}.ad-f.on{border-color:#FF7900;background:rgba(255,121,0,.08)}';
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
async function carga(){var r=await sb.rpc('adm_facturas_lista');if(r.error)throw r.error;L=r.data||[];if(!T.length){var q=await sb.rpc('adm_trabajos_lista');if(!q.error)T=q.data||[]}return L}
async function render(api){A=api;sb=api.sb;esc=api.esc;$=api.$;
 var tabs=[['fac','Facturas por cobrar'],['trab','Trabajos'],['doc','Documentos']];
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Administración</h2></div></div><div class="tabs" id="adT">'+tabs.map(function(t){return'<div class="tab'+(TAB===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('')+'</div><div id="adB"><div class="empty">Cargando…</div></div>';
 $('adT').onclick=function(e){var t=e.target.closest('[data-t]');if(t){TAB=t.dataset.t;TV=null;render(api)}};
 if(TAB==='trab')return trabajos();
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
   R.map(function(f){var d=dias(f.fecha);return'<tr class="ck" data-id="'+f.id+'"><td><b>'+esc(f.folio)+'</b>'+(f.archivo?'':'<div class="ad-warn">sin PDF</div>')+(f.metodo?'<div class="dim">'+esc(f.metodo)+'</div>':'')+'</td><td>'+fd(f.fecha)+(f.estatus!=='pagada'&&d!=null?'<div class="dim">hace '+d+' día'+(d===1?'':'s')+'</div>':'')+'</td><td>'+esc(f.cliente||'—')+'</td><td>'+esc(String(f.descripcion||'').slice(0,90))+(f.oc?'<div class="dim">OC '+esc(f.oc)+'</div>':'')+'</td><td class="n"><b>'+mx(f.total)+'</b><div class="dim">'+mx(f.subtotal)+' sin IVA</div></td><td>'+st(f.estatus)+(f.estatus==='en_portal'&&f.fecha_portal?'<div class="dim">desde '+fd(f.fecha_portal)+'</div>':'')+(f.estatus==='pagada'?'<div class="dim">'+fd(f.fecha_pago)+'</div>':'')+'</td><td class="ad-lk">'+(f.ingeniero_nombre?'<b>'+esc(f.ingeniero_nombre)+'</b>'+(f.cot_folio?'<div>Cot. '+esc(f.cot_folio)+(f.ot?' · OT '+esc(f.ot):'')+'</div>':f.cot_folio_ref?'<div>Cot. '+esc(f.cot_folio_ref)+' <span class="dim">(se liga al cargar sus expedientes)</span></div>':''):'<span class="dim">Sin ligar</span>')+(f.trabajo_nombre?'<div class="dim">📁 '+esc(f.trabajo_nombre)+'</div>':'')+(f.notas?'<div class="ad-warn">'+esc(f.notas)+'</div>':'')+'</td></tr>'}).join('')+'</table></div>':'<div class="empty">No hay facturas con ese filtro.</div>'}
 b.querySelector('.tool').onclick=function(e){var c=e.target.closest('[data-f]');if(c){Q.f=c.dataset.f;facturas()}};
 var t;$('adQ').oninput=function(){clearTimeout(t);t=setTimeout(pinta,200)};$('adC').onchange=pinta;
 $('adUp').onclick=function(){subir(null)};
 b.onclick=function(e){var r=e.target.closest('tr[data-id]');if(r)ver(+r.dataset.id)};pinta()}
async function abrePdf(f){if(!f.archivo)return alert('Esta factura aún no tiene PDF: use "Subir PDF de esta factura".');var u=await sb.storage.from('intranet').createSignedUrl(f.archivo,120);if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank','noopener')}
function ver(id){var f=L.filter(function(x){return x.id===id})[0];if(!f)return;
 var o=modal('<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div class="mono">Factura</div>'+st(f.estatus)+'</div><h3 style="margin:6px 0">'+esc(f.folio)+' · '+esc(f.cliente||'')+'</h3>'+
  '<div class="kv"><div>Fecha</div><div>'+fd(f.fecha)+'</div><div>RFC</div><div>'+esc(f.rfc||'—')+'</div><div>Concepto</div><div>'+esc(f.descripcion||'—')+'</div>'+(f.oc?'<div>Orden de compra</div><div>'+esc(f.oc)+'</div>':'')+
  '<div>Subtotal sin IVA</div><div>'+mx(f.subtotal)+'</div><div>IVA</div><div>'+mx(f.iva)+'</div>'+(Number(f.retencion)?'<div>Retención</div><div>'+mx(f.retencion)+'</div>':'')+'<div>Total con IVA</div><div><b>'+mx(f.total)+'</b></div><div>Método de pago</div><div>'+esc(f.metodo||'—')+'</div><div>Folio fiscal</div><div class="dim">'+esc(f.uuid||'—')+'</div>'+
  (f.fecha_portal?'<div>Subida al portal</div><div>'+fd(f.fecha_portal)+'</div>':'')+(f.fecha_pago?'<div>Pagada</div><div>'+fd(f.fecha_pago)+(f.monto_pagado?' · '+mx(f.monto_pagado):'')+'</div>':'')+'</div>'+
  '<div class="mono" style="margin:14px 0 6px">Trabajo de Administración</div><div class="tool"><select class="inp" id="vfT" style="flex:1"><option value="">Sin trabajo</option>'+T.filter(function(x){return x.estatus==='activo'||x.id===f.adm_trabajo_id}).map(function(x){return'<option value="'+x.id+'"'+(x.id===f.adm_trabajo_id?' selected':'')+'>'+esc(x.nombre+(x.cliente?' · '+x.cliente:''))+'</option>'}).join('')+'</select></div><div class="mono" style="margin:14px 0 6px">Ligada a</div><div class="ad-lk" id="vfL">'+(f.ingeniero_nombre?'<b>'+esc(f.ingeniero_nombre)+'</b>'+(f.cot_folio?' · cotización '+esc(f.cot_folio):'')+(f.ot?' · OT '+esc(f.ot):'')+(f.cot_folio_ref&&!f.cot_folio?' · cotización '+esc(f.cot_folio_ref)+' (se liga sola cuando se cargue en el portal)':''):'<span class="dim">Sin ligar a una cotización. Al ligarla, el ingeniero recibe los avisos.</span>')+(f.notas?'<div class="ad-warn" style="margin-top:4px">'+esc(f.notas)+'</div>':'')+'</div>'+
  '<div class="tool" style="margin-top:8px"><input class="inp" id="vfQ" placeholder="Ligar: buscar cotización por folio, cliente o monto" style="flex:1"><button class="btn ghost sm" id="vfQb">Buscar</button>'+(f.cotizacion_id||f.cot_folio_ref?'<button class="btn ghost sm" id="vfQu">Quitar liga</button>':'')+'</div><div id="vfR"></div>'+
  '<div class="acts" style="flex-wrap:wrap;justify-content:flex-start">'+(f.archivo?'<button class="btn ghost" id="vfP">📄 Ver PDF</button>':'<label class="btn ghost" style="cursor:pointer">📄 Subir PDF de esta factura<input type="file" id="vfU" accept=".pdf" hidden></label>')+'<span style="flex:1"></span>'+
  (f.estatus==='emitida'?'<button class="btn" data-s="en_portal">✓ Ya se subió al portal del cliente</button>':'')+
  (f.estatus!=='pagada'&&f.estatus!=='cancelada'?'<button class="btn" data-s="pagada">✓ Pagada</button>':'')+
  (f.estatus!=='emitida'?'<button class="btn ghost" data-s="emitida">Regresar a "por subir"</button>':'')+
  (f.estatus!=='cancelada'?'<button class="btn ghost" data-s="cancelada">Cancelada</button>':'')+'<button class="btn ghost" data-x>Cerrar</button></div>','820px');
 var q=function(i){return o.querySelector('#'+i)};
 if(q('vfP'))q('vfP').onclick=function(){abrePdf(f)};
 q('vfT').onchange=async function(){var x=await sb.from('adm_facturas').update({adm_trabajo_id:this.value?+this.value:null}).eq('id',f.id);if(x.error)return err(x.error);o.remove();await carga();TAB==='trab'?trabajos():facturas()};
 if(q('vfU'))q('vfU').onchange=async function(){var fl=this.files[0];if(!fl)return;try{var d=await leePdf(fl);
   if(d.uuid&&d.uuid!==String(f.uuid||'').toLowerCase())throw new Error('Ese PDF es de otra factura (folio '+(d.folio||'?')+'). Elija el PDF de la factura '+f.folio+'.');
   var ruta='adm/facturas/'+String(f.fecha||hoy()).slice(0,4)+'/'+f.folio+'_'+(f.uuid||'sin-uuid')+'.pdf';
   var up=await sb.storage.from('intranet').upload(ruta,fl,{upsert:true,contentType:'application/pdf'});if(up.error)throw up.error;
   var x=await sb.from('adm_facturas').update({archivo:ruta,archivo_nombre:fl.name}).eq('id',f.id);if(x.error)throw x.error;
   o.remove();await carga();TAB==='trab'?trabajos():facturas()}catch(e){err(e)}};
 o.querySelector('.mdl').addEventListener('click',async function(e){var b=e.target.closest('[data-s]');if(!b)return;var s=b.dataset.s,c={estatus:s};
  if(s==='en_portal'){var fp=prompt('¿Qué día se subió al portal del cliente? (aaaa-mm-dd)',hoy());if(fp==null)return;c.fecha_portal=fp}
  if(s==='pagada'){var fq=prompt('¿Qué día se pagó? (aaaa-mm-dd)',hoy());if(fq==null)return;var mp=prompt('Monto pagado con IVA',String(f.total));if(mp==null)return;c.fecha_pago=fq;c.monto_pagado=num(mp)}
  if(s==='cancelada'&&!confirm('¿Marcar la factura '+f.folio+' como cancelada?'))return;
  if(s==='emitida'){c.fecha_pago=null;c.monto_pagado=null}
  b.disabled=true;var x=await sb.from('adm_facturas').update(c).eq('id',f.id);if(x.error){b.disabled=false;return err(x.error)}
  o.remove();await carga();TAB==='trab'?trabajos():facturas()});
 async function busca(){var t=q('vfQ').value.trim();if(t.length<2)return;var r=await sb.rpc('adm_buscar_cot',{q:t});if(r.error)return err(r.error);var R=r.data||[];
  q('vfR').innerHTML=R.length?'<table class="ad-t">'+R.map(function(c){return'<tr><td><b>'+esc(c.folio)+'</b><div class="dim">'+esc(c.cliente||'')+'</div></td><td>'+esc(String(c.descripcion||'').slice(0,70))+'</td><td class="n">'+mx(c.monto)+'</td><td>'+esc(c.ingeniero||'')+(c.ot?'<div class="dim">OT '+esc(c.ot)+'</div>':'')+'</td><td><button class="btn sm" data-lg="'+c.id+'">Ligar</button></td></tr>'}).join('')+'</table>':'<div class="dim">No encontré cotizaciones con eso.</div>'}
 q('vfQb').onclick=busca;q('vfQ').onkeydown=function(e){if(e.key==='Enter')busca()};
 if(q('vfQu'))q('vfQu').onclick=async function(){var x=await sb.rpc('adm_fac_ligar',{fid:f.id,cid:null});if(x.error)return err(x.error);o.remove();await carga();TAB==='trab'?trabajos():facturas()};
 q('vfR').onclick=async function(e){var b=e.target.closest('[data-lg]');if(!b)return;var x=await sb.rpc('adm_fac_ligar',{fid:f.id,cid:+b.dataset.lg});if(x.error)return err(x.error);o.remove();await carga();TAB==='trab'?trabajos():facturas()}}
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
function subir(tid){var tn=tid&&(T.filter(function(x){return x.id===tid})[0]||{}).nombre;var o=modal('<div class="mono">Administración</div><h3>Subir facturas'+(tn?' de '+esc(tn):'')+'</h3><p class="dim">Elija o arrastre los PDF de las facturas (pueden ser varios). El sistema lee folio, cliente, montos y OC; si la factura ya está cargada solo le pone el PDF. Si la OC coincide con un trabajo, la liga al ingeniero.</p><div class="tool"><label class="btn" style="cursor:pointer">📁 Elegir la carpeta completa<input type="file" id="suD" webkitdirectory multiple hidden></label><label class="btn ghost" style="cursor:pointer">Elegir archivos PDF<input type="file" id="suF" multiple accept=".pdf" hidden></label></div><div id="suM" class="dim" style="margin-top:10px"></div><div class="acts"><button class="btn ghost" data-x>Cerrar</button></div>');
 o.querySelector('#suD').onchange=o.querySelector('#suF').onchange=async function(){var fs=[].slice.call(this.files).filter(function(f){return/\.pdf$/i.test(f.name)}),m=o.querySelector('#suM'),ok=0,nu=0,mal=[];
  for(var i=0;i<fs.length;i++){var f=fs[i];m.textContent='Leyendo '+(i+1)+' de '+fs.length+'…';
   try{var d=await leePdf(f);if(!d.uuid||!d.folio)throw new Error('no parece factura');
    var ruta='adm/facturas/'+d.fecha.slice(0,4)+'/'+d.folio+'_'+d.uuid+'.pdf';
    var up=await sb.storage.from('intranet').upload(ruta,f,{upsert:true,contentType:'application/pdf'});if(up.error)throw up.error;
    var r=await sb.rpc('adm_fac_cargar',{d:Object.assign({archivo:ruta,archivo_nombre:f.name},d)});if(r.error)throw r.error;if(tid){var lt=await sb.from('adm_facturas').update({adm_trabajo_id:tid}).eq('uuid',d.uuid);if(lt.error)throw lt.error}if(r.data==='nueva')nu++;else ok++}
   catch(e){mal.push(f.name+': '+(e.message||e))}}
  m.innerHTML='✓ '+nu+' factura(s) nuevas, '+ok+' ya estaban (se les puso el PDF).'+(mal.length?'<div class="ad-warn">No se pudieron leer: '+mal.map(esc).join('<br>')+'</div>':'');await carga();TAB==='trab'?trabajos():facturas()}}
// ===== Trabajos / carpetas de Administración =====
var T=[],TQ={f:'activo',q:''},TV=null,TS='datos',GQ={c:'',q:''};
function esDir(){return!!(A.esDir&&A.esDir())}
function mon(n,m){if(n==null||n===''||isNaN(n))return'—';m=m||'MXN';return new Intl.NumberFormat('es-MX',{style:'currency',currency:m}).format(n)+(m==='MXN'?'':' '+m)}
async function cargaT(){var r=await sb.rpc('adm_trabajos_lista');if(r.error)throw r.error;T=r.data||[];return T}
async function trabajos(){var b=$('adB');try{await Promise.all([cargaT(),carga()])}catch(e){b.innerHTML='<div class="empty">No se pudo cargar: '+esc(e.message||e)+'</div>';return}
 if(TV){var t=T.filter(function(x){return x.id===TV})[0];if(t)return trabajo(t);TV=null}
 var q=norm(TQ.q),R=T.filter(function(t){return(TQ.f==='todos'||t.estatus===TQ.f)&&(!q||norm([t.nombre,t.cliente,t.contrato,t.oc,t.descripcion].join(' ')).indexOf(q)>=0)});
 b.innerHTML='<div class="tool"><button class="btn" id="tN">+ Nuevo trabajo / carpeta</button>'+['activo','cerrado','todos'].map(function(k){return'<button class="chip'+(TQ.f===k?' on':'')+'" data-tf="'+k+'">'+({activo:'Activos',cerrado:'Cerrados',todos:'Todos'})[k]+'</button>'}).join('')+'<input class="inp" id="tQ" placeholder="Buscar trabajo, cliente, contrato" style="flex:1;min-width:200px" value="'+esc(TQ.q)+'"></div>'+
  (R.length?'<div class="ad-tg">'+R.map(function(t){var c=t.cifras;return'<div class="ad-tc" data-tid="'+t.id+'"><div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start"><div><b style="font-size:1.02rem">'+esc(t.nombre)+'</b><div class="dim">'+esc(t.cliente||'')+(t.contrato?' · '+esc(t.contrato):'')+'</div></div><span class="ad-st '+(t.estatus==='activo'?'en_portal':t.estatus==='cerrado'?'pagada':'cancelada')+'">'+({activo:'Activo',cerrado:'Cerrado',cancelado:'Cancelado'})[t.estatus]+'</span></div>'+
   '<div class="ad-lk" style="margin-top:8px">'+(t.fecha_inicio?fd(t.fecha_inicio)+' – '+fd(t.fecha_fin):'Sin fechas')+(t.monto_contrato?' · Contrato '+mon(t.monto_contrato,t.moneda)+' sin IVA':'')+'</div>'+
   '<div class="ad-lk">'+t.n_facturas+' factura'+(t.n_facturas==1?'':'s')+' · '+t.n_docs+' archivo'+(t.n_docs==1?'':'s')+' · '+(t.carpetas||[]).length+' carpetas</div>'+
   (c?'<div class="ad-mini"><span>Cobrado <b>'+mx(c.cobrado)+'</b></span><span>Por cobrar <b>'+mx(c.por_cobrar)+'</b></span><span>Gastado <b>'+mx(c.gastado_mxn)+'</b>'+(Number(c.gastado_usd)?' + '+mon(c.gastado_usd,'USD'):'')+'</span></div>':'')+'</div>'}).join('')+'</div>':'<div class="empty">No hay trabajos con ese filtro.</div>');
 b.querySelector('.tool').onclick=function(e){var c=e.target.closest('[data-tf]');if(c){TQ.f=c.dataset.tf;trabajos()}};
 var tt;$('tQ').oninput=function(){clearTimeout(tt);var v=this.value;tt=setTimeout(function(){TQ.q=v;trabajos().then(function(){var i=$('tQ');i.focus();i.setSelectionRange(v.length,v.length)})},300)};
 $('tN').onclick=function(){editaT(null)};
 b.querySelectorAll('[data-tid]').forEach(function(el){el.onclick=function(){TV=+el.dataset.tid;TS='datos';trabajos()}})}
function editaT(t){t=t||{};var F=[['nombre','Nombre del trabajo o carpeta *'],['cliente','Cliente'],['rfc','RFC del cliente'],['contrato','Contrato'],['oc','Orden de compra'],['descripcion','Descripción','ta'],['ubicacion','Ubicación'],['responsable','Responsable / ingeniero'],['contacto','Contacto del cliente'],['fecha_inicio','Fecha de inicio','date'],['fecha_fin','Fecha de término','date'],['monto_contrato','Monto del contrato (sin IVA)','num'],['notas','Notas','ta']];
 var o=modal('<div class="mono">Administración</div><h3>'+(t.id?'Editar trabajo':'Nuevo trabajo / carpeta')+'</h3><div class="ad-form">'+F.map(function(f){var v=t[f[0]]==null?'':t[f[0]];return'<label>'+f[1]+(f[2]==='ta'?'<textarea class="inp" data-k="'+f[0]+'" rows="3">'+esc(v)+'</textarea>':'<input class="inp" data-k="'+f[0]+'" type="'+(f[2]==='date'?'date':'text')+'" value="'+esc(f[2]==='date'?String(v).slice(0,10):v)+'"'+(f[2]==='num'?' inputmode="decimal"':'')+'>')+'</label>'}).join('')+
  '<label>Moneda del contrato<select class="inp" data-k="moneda">'+['MXN','USD','EUR'].map(function(m){return'<option'+((t.moneda||'MXN')===m?' selected':'')+'>'+m+'</option>'}).join('')+'</select></label></div>'+
  '<div class="acts"><button class="btn ghost" data-x>Cancelar</button><button class="btn" id="eG">Guardar</button></div>','720px');
 o.querySelector('#eG').onclick=async function(){var d={};o.querySelectorAll('[data-k]').forEach(function(i){var v=i.value.trim();d[i.dataset.k]=v===''?null:v});
  if(!d.nombre)return alert('Ponga el nombre del trabajo.');d.monto_contrato=d.monto_contrato==null?null:num(d.monto_contrato);
  this.disabled=true;var r;if(t.id){d.actualizado=new Date().toISOString();r=await sb.from('adm_trabajos').update(d).eq('id',t.id)}else{r=await sb.from('adm_trabajos').insert(d).select('id').single()}
  if(r.error){this.disabled=false;return err(r.error)}
  if(!t.id){TV=r.data.id;TS='archivos';await sb.from('adm_trab_carpetas').insert(['Contrato y anexos','Facturas','Gastos y comprobantes','Documentos del cliente','Fotos y reportes'].map(function(n){return{trabajo_id:TV,nombre:n}}))}
  o.remove();trabajos()}}
function trabajo(t){var b=$('adB'),c=t.cifras,FT=L.filter(function(f){return f.adm_trabajo_id===t.id});
 var subs=[['datos','Datos del trabajo'],['facturas','Facturas ('+FT.length+')'],['archivos','Archivos ('+t.n_docs+')']];if(esDir())subs.push(['dir','Cobrado y gastos · Dirección']);
 b.innerHTML='<div class="tool"><button class="btn ghost sm" id="tB">← Trabajos</button><span style="flex:1"></span><button class="btn ghost sm" id="tE">Editar</button>'+(t.estatus==='activo'?'<button class="btn sm" id="tC">✓ Cerrar trabajo</button>':'<button class="btn ghost sm" id="tR">Reabrir</button>')+'</div>'+
  '<h3 style="margin:4px 0 2px">'+esc(t.nombre)+'</h3><div class="dim">'+esc(t.cliente||'')+(t.contrato?' · Contrato '+esc(t.contrato):'')+' · '+({activo:'Activo',cerrado:'Cerrado el '+fd(t.fecha_cierre),cancelado:'Cancelado'})[t.estatus]+'</div>'+
  (t.estatus==='activo'&&!FT.length?'<div class="ad-warn" style="margin-top:6px">Para cerrar este trabajo primero suba o ligue al menos una factura.</div>':'')+
  '<div class="tabs" id="tSb" style="margin-top:12px">'+subs.map(function(s){return'<div class="tab'+(TS===s[0]?' on':'')+'" data-s="'+s[0]+'">'+s[1]+'</div>'}).join('')+'</div><div id="tBd"></div>';
 $('tB').onclick=function(){TV=null;trabajos()};$('tE').onclick=function(){editaT(t)};
 if($('tC'))$('tC').onclick=async function(){if(!FT.length)return alert('Para cerrar el trabajo primero suba o ligue al menos una factura (pestaña Facturas).');var f=prompt('Fecha de cierre (aaaa-mm-dd)',hoy());if(f==null)return;var r=await sb.rpc('adm_trab_cerrar',{tid:t.id,fecha:f});if(r.error)return err(r.error);alert('Trabajo cerrado. Dirección recibió el resumen de cobrado y gastado.');trabajos()};
 if($('tR'))$('tR').onclick=async function(){if(!confirm('¿Reabrir el trabajo?'))return;var r=await sb.rpc('adm_trab_reabrir',{tid:t.id});if(r.error)return err(r.error);trabajos()};
 $('tSb').onclick=function(e){var s=e.target.closest('[data-s]');if(s){TS=s.dataset.s;trabajo(t)}};
 ({datos:tDatos,facturas:tFacturas,archivos:tArchivos,dir:tDir}[TS]||tDatos)(t,$('tBd'),FT)}
function tDatos(t,el){var kv=[['Cliente',t.cliente],['RFC',t.rfc],['Contrato',t.contrato],['Orden de compra',t.oc],['Descripción',t.descripcion],['Ubicación',t.ubicacion],['Responsable',t.responsable],['Contacto',t.contacto],['Inicio',t.fecha_inicio&&fd(t.fecha_inicio)],['Término',t.fecha_fin&&fd(t.fecha_fin)],['Monto del contrato',t.monto_contrato!=null&&mon(t.monto_contrato,t.moneda)+' sin IVA · '+mon(t.monto_contrato*1.16,t.moneda)+' con IVA']].filter(function(x){return x[1]});
 (t.datos||[]).forEach(function(d){kv.push([d.k,d.v])});
 var h='<div class="kv">'+kv.map(function(x){return'<div>'+esc(x[0])+'</div><div>'+esc(x[1])+'</div>'}).join('')+'</div>'+(t.notas?'<p class="dim">'+esc(t.notas)+'</p>':'');
 if((t.estimaciones||[]).length){var s=function(k){return t.estimaciones.reduce(function(a,e){return a+Number(e[k]||0)},0)};
  h+='<div class="mono" style="margin:18px 0 6px">Estimaciones</div><div class="tbl"><table class="ad-t"><tr><th>No.</th><th>Periodo</th><th class="n">Sin IVA</th><th class="n">IVA</th><th class="n">Con IVA</th></tr>'+t.estimaciones.map(function(e){return'<tr><td>'+e.no+'</td><td>'+esc(e.periodo)+'</td><td class="n">'+mx(e.subtotal)+'</td><td class="n">'+mx(e.iva)+'</td><td class="n"><b>'+mx(e.total)+'</b></td></tr>'}).join('')+'<tr><td></td><td><b>Total</b></td><td class="n"><b>'+mx(s('subtotal'))+'</b></td><td class="n">'+mx(s('iva'))+'</td><td class="n"><b>'+mx(s('total'))+'</b></td></tr></table></div>'}
 if((t.conceptos||[]).length){h+='<div class="mono" style="margin:18px 0 6px">Catálogo de conceptos (precios sin IVA)</div><div class="tbl"><table class="ad-t"><tr><th>No.</th><th>Concepto</th><th class="n">P.U.</th><th class="n">Cant. contrato</th><th class="n">Importe</th><th>Avance / nota</th></tr>'+t.conceptos.filter(function(c){return c.desc}).map(function(c){return'<tr><td>'+c.no+'</td><td style="min-width:260px">'+esc(c.desc)+'</td><td class="n">'+mx(c.pu)+'</td><td class="n">'+c.cant+' '+esc(c.unidad||'')+'</td><td class="n">'+mx((c.pu||0)*(c.cant||0))+'</td><td class="ad-lk">'+(c.estimado!=null?'Estimado: <b>'+c.estimado+'</b><br>':'')+(c.nota?esc(c.nota):'')+(c.a_adicionar?'<div class="ad-warn">A adicionar: '+esc(c.a_adicionar)+'</div>':'')+'</td></tr>'}).join('')+'</table></div>'}
 el.innerHTML=h}
function tFacturas(t,el,FT){var sum=function(a,k){return a.reduce(function(s,f){return s+Number(f[k]||0)},0)};
 var libres=L.filter(function(f){return!f.adm_trabajo_id&&f.estatus!=='cancelada'});
 el.innerHTML='<div class="tool"><button class="btn" id="fU">+ Subir facturas de este trabajo (PDF)</button><select class="inp" id="fL" style="flex:1;min-width:240px"><option value="">Ligar una factura ya cargada…</option>'+libres.sort(function(a,b){return(norm(a.cliente)===norm(t.cliente)?0:1)-(norm(b.cliente)===norm(t.cliente)?0:1)}).map(function(f){return'<option value="'+f.id+'">'+esc(f.folio+' · '+(f.cliente||'')+' · '+mx(f.total))+'</option>'}).join('')+'</select></div>'+
  (FT.length?'<p class="dim">'+FT.length+' factura'+(FT.length===1?'':'s')+' · '+mx(sum(FT,'subtotal'))+' sin IVA · '+mx(sum(FT,'total'))+' con IVA</p><div class="tbl"><table class="ad-t"><tr><th>Folio</th><th>Fecha</th><th>Concepto</th><th class="n">Total con IVA</th><th>Estado</th><th></th></tr>'+FT.map(function(f){return'<tr class="ck" data-fid="'+f.id+'"><td><b>'+esc(f.folio)+'</b>'+(f.archivo?'':'<div class="ad-warn">sin PDF</div>')+'</td><td>'+fd(f.fecha)+'</td><td>'+esc(String(f.descripcion||'').slice(0,90))+'</td><td class="n"><b>'+mx(f.total)+'</b><div class="dim">'+mx(f.subtotal)+' sin IVA</div></td><td>'+st(f.estatus)+'</td><td><button class="btn ghost sm" data-quita="'+f.id+'">Quitar</button></td></tr>'}).join('')+'</table></div>':'<div class="empty">Este trabajo todavía no tiene facturas. Súbalas (pueden ser una o varias) o ligue una que ya esté cargada.</div>');
 $('fU').onclick=function(){subir(t.id)};
 $('fL').onchange=async function(){if(!this.value)return;var x=await sb.from('adm_facturas').update({adm_trabajo_id:t.id}).eq('id',+this.value);if(x.error)return err(x.error);trabajos()};
 el.onclick=async function(e){var q=e.target.closest('[data-quita]');if(q){e.stopPropagation();if(!confirm('¿Quitar esta factura del trabajo? (la factura no se borra)'))return;var x=await sb.from('adm_facturas').update({adm_trabajo_id:null}).eq('id',+q.dataset.quita);if(x.error)return err(x.error);return trabajos()}
  var r=e.target.closest('[data-fid]');if(r)ver(+r.dataset.fid)}}
var TC=null;
async function tArchivos(t,el){var carps=(t.carpetas||[]).slice();var r=await sb.from('adm_trab_docs').select('*').eq('trabajo_id',t.id).order('subido',{ascending:false});if(r.error){el.innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';return}
 var D=r.data||[];D.forEach(function(d){if(carps.indexOf(d.carpeta)<0)carps.push(d.carpeta)});if(TC&&carps.indexOf(TC)<0)TC=null;if(!TC)TC=carps[0]||null;
 var n=function(c){return D.filter(function(d){return d.carpeta===c}).length};
 el.innerHTML='<div class="ad-fold">'+carps.map(function(c){return'<div class="ad-f'+(TC===c?' on':'')+'" data-c="'+esc(c)+'">📁 '+esc(c)+' <span class="dim">'+n(c)+'</span></div>'}).join('')+'<div class="ad-f" id="aN">+ Nueva carpeta</div></div>'+
  (TC?'<div class="tool" style="margin-top:12px"><b style="flex:1">📁 '+esc(TC)+'</b><label class="btn sm" style="cursor:pointer">Subir archivos<input type="file" id="aU" multiple hidden></label><label class="btn ghost sm" style="cursor:pointer">Subir carpeta<input type="file" id="aUd" webkitdirectory multiple hidden></label>'+(n(TC)?'':'<button class="btn ghost sm" id="aDel">Borrar carpeta</button>')+'</div><div id="aM" class="dim"></div>'+
   (n(TC)?'<div class="tbl"><table class="ad-t"><tr><th>Archivo</th><th>Subido</th><th class="n">Tamaño</th><th></th></tr>'+D.filter(function(d){return d.carpeta===TC}).map(function(d){return'<tr><td><a href="#" data-ver="'+d.id+'">'+esc(d.nombre)+'</a></td><td>'+fd(d.subido)+'</td><td class="n">'+(d.tamano?(d.tamano/1048576).toFixed(2)+' MB':'')+'</td><td><button class="btn ghost sm" data-bo="'+d.id+'">Borrar</button></td></tr>'}).join('')+'</table></div>':'<div class="empty">Carpeta vacía. Suba archivos o una carpeta completa.</div>'):'<div class="empty">Cree una carpeta para empezar.</div>');
 el.onclick=async function(e){var c=e.target.closest('[data-c]');if(c){TC=c.dataset.c;return tArchivos(t,el)}
  if(e.target.id==='aN'){var nm=prompt('Nombre de la carpeta');if(!nm||!nm.trim())return;var x=await sb.from('adm_trab_carpetas').insert({trabajo_id:t.id,nombre:nm.trim()});if(x.error)return err(x.error);TC=nm.trim();return trabajos()}
  if(e.target.id==='aDel'){if(!confirm('¿Borrar la carpeta vacía "'+TC+'"?'))return;var y=await sb.from('adm_trab_carpetas').delete().eq('trabajo_id',t.id).eq('nombre',TC);if(y.error)return err(y.error);TC=null;return trabajos()}
  var v=e.target.closest('[data-ver]');if(v){e.preventDefault();var d=D.filter(function(x){return x.id==v.dataset.ver})[0];var u=await sb.storage.from('intranet').createSignedUrl(d.archivo,300);if(u.error)return err(u.error);return window.open(u.data.signedUrl,'_blank','noopener')}
  var bo=e.target.closest('[data-bo]');if(bo){var d2=D.filter(function(x){return x.id==bo.dataset.bo})[0];if(!confirm('¿Borrar "'+d2.nombre+'"? No se puede deshacer.'))return;var s=await sb.storage.from('intranet').remove([d2.archivo]);if(s.error)return err(s.error);var z=await sb.from('adm_trab_docs').delete().eq('id',d2.id);if(z.error)return err(z.error);return trabajos()}};
 var up=async function(){var fs=[].slice.call(this.files),m=$('aM'),ok=0,mal=[];
  for(var i=0;i<fs.length;i++){var f=fs[i];m.textContent='Subiendo '+(i+1)+' de '+fs.length+'…';
   try{var rel=(f.webkitRelativePath||f.name).split('/').slice(f.webkitRelativePath?1:0).join('/')||f.name;var nombre=rel.replace(/[\\]/g,'/');
    var ruta='adm/trabajos/'+t.id+'/'+Date.now().toString(36)+'_'+i+'_'+nombre.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9._-]+/g,'_').slice(-120);
    var u=await sb.storage.from('intranet').upload(ruta,f,{contentType:f.type||'application/octet-stream'});if(u.error)throw u.error;
    var x=await sb.from('adm_trab_docs').insert({trabajo_id:t.id,carpeta:TC,nombre:nombre,archivo:ruta,tamano:f.size});if(x.error)throw x.error;ok++}catch(e){mal.push(f.name+': '+(e.message||e))}}
  alert('✓ '+ok+' archivo(s) subidos a "'+TC+'".'+(mal.length?'\nNo se pudieron subir:\n'+mal.join('\n'):''));trabajos()};
 if($('aU'))$('aU').onchange=up;if($('aUd'))$('aUd').onchange=up}
async function tDir(t,el){if(!esDir()){el.innerHTML='';return}var c=t.cifras||{};
 var r=await sb.from('adm_trab_gastos').select('*').eq('trabajo_id',t.id).order('fecha',{ascending:false});if(r.error){el.innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';return}
 var G=r.data||[],cats={};G.forEach(function(g){var k=g.categoria||'Sin categoría';cats[k]=cats[k]||{MXN:0,USD:0,EUR:0,n:0};cats[k][g.moneda]+=Number(g.monto);cats[k].n++});
 var est=(t.estimaciones||[]).reduce(function(a,e){return a+Number(e.total||0)},0);
 el.innerHTML='<p class="dim">Solo Dirección ve esta pestaña.</p><div class="ad-kpi">'+
  (t.monto_contrato?'<div><p>Contrato (sin IVA)</p><h3>'+mon(t.monto_contrato,t.moneda)+'</h3><small>'+mon(t.monto_contrato*1.16,t.moneda)+' con IVA</small></div>':'')+
  (est?'<div><p>Estimado en Excel (con IVA)</p><h3>'+mx(est)+'</h3><small>'+(t.estimaciones||[]).length+' estimaciones · falta confirmar su cobro</small></div>':'')+
  '<div><p>Facturado en el portal (con IVA)</p><h3>'+mx(c.facturado)+'</h3><small>'+mx(c.facturado_sin_iva)+' sin IVA</small></div>'+
  '<div><p>Cobrado (con IVA)</p><h3>'+mx(c.cobrado)+'</h3><small>'+mx(c.cobrado_sin_iva)+' sin IVA · facturas marcadas como pagadas</small></div>'+
  '<div><p>Por cobrar (con IVA)</p><h3>'+mx(c.por_cobrar)+'</h3><small>facturas emitidas o en portal</small></div>'+
  '<div><p>Gastado</p><h3>'+mx(c.gastado_mxn)+'</h3><small>'+G.length+' gastos'+(Number(c.gastado_usd)?' · además '+mon(c.gastado_usd,'USD'):'')+(Number(c.gastado_eur)?' · además '+mon(c.gastado_eur,'EUR'):'')+'</small></div></div>'+
  '<p class="dim" style="margin-top:-6px">Los gastos son lo pagado según los comprobantes y el Excel (no se separa el IVA). Los dólares se muestran aparte.</p>'+
  '<div class="mono" style="margin:14px 0 6px">Gastos por categoría</div><div class="tbl"><table class="ad-t"><tr><th>Categoría</th><th class="n">Registros</th><th class="n">Pesos</th><th class="n">Dólares</th></tr>'+Object.keys(cats).sort(function(a,b){return cats[b].MXN-cats[a].MXN}).map(function(k){return'<tr class="ck" data-gc="'+esc(k)+'"><td>'+esc(k)+'</td><td class="n">'+cats[k].n+'</td><td class="n"><b>'+mx(cats[k].MXN)+'</b></td><td class="n">'+(cats[k].USD?mon(cats[k].USD,'USD'):'')+'</td></tr>'}).join('')+'</table></div>'+
  '<div class="tool" style="margin-top:14px"><b>Detalle</b><select class="inp" id="gC" style="max-width:280px"><option value="">Todas las categorías</option>'+Object.keys(cats).sort().map(function(k){return'<option'+(GQ.c===k?' selected':'')+'>'+esc(k)+'</option>'}).join('')+'</select><input class="inp" id="gQ" placeholder="Buscar concepto" style="flex:1" value="'+esc(GQ.q)+'"><button class="btn sm" id="gN">+ Agregar gasto</button></div><div id="gR"></div>';
 function pg(){GQ.c=$('gC').value;GQ.q=$('gQ').value;var q=norm(GQ.q),R=G.filter(function(g){return(!GQ.c||g.categoria===GQ.c)&&(!q||norm(g.concepto+' '+(g.nota||'')).indexOf(q)>=0)});
  var tm=R.filter(function(g){return g.moneda==='MXN'}).reduce(function(a,g){return a+Number(g.monto)},0);
  $('gR').innerHTML='<p class="dim">'+R.length+' gastos · '+mx(tm)+' en pesos</p><div class="tbl"><table class="ad-t"><tr><th>Fecha</th><th>Categoría</th><th>Concepto</th><th class="n">Monto</th></tr>'+R.slice(0,400).map(function(g){return'<tr><td>'+fd(g.fecha)+'</td><td class="dim">'+esc(g.categoria||'')+'</td><td>'+esc(g.concepto)+(g.nota?'<div class="ad-warn">'+esc(g.nota)+'</div>':'')+'</td><td class="n"><b>'+mon(g.monto,g.moneda)+'</b></td></tr>'}).join('')+'</table></div>'+(R.length>400?'<p class="dim">Mostrando 400 de '+R.length+'; use el filtro.</p>':'')}
 $('gC').onchange=pg;var gt;$('gQ').oninput=function(){clearTimeout(gt);gt=setTimeout(pg,200)};
 el.querySelectorAll('[data-gc]').forEach(function(x){x.onclick=function(){$('gC').value=x.dataset.gc;pg()}});
 $('gN').onclick=function(){var o=modal('<div class="mono">Dirección</div><h3>Agregar gasto a '+esc(t.nombre)+'</h3><div class="ad-form"><label>Fecha<input class="inp" type="date" id="nF" value="'+hoy()+'"></label><label>Categoría<input class="inp" id="nC" list="nCl"><datalist id="nCl">'+Object.keys(cats).map(function(k){return'<option value="'+esc(k)+'">'}).join('')+'</datalist></label><label>Concepto<input class="inp" id="nT"></label><label>Monto<input class="inp" id="nM" inputmode="decimal"></label><label>Moneda<select class="inp" id="nO"><option>MXN</option><option>USD</option><option>EUR</option></select></label><label>Nota<input class="inp" id="nN"></label></div><div class="acts"><button class="btn ghost" data-x>Cancelar</button><button class="btn" id="nG">Guardar</button></div>','620px');
  o.querySelector('#nG').onclick=async function(){var m=num(o.querySelector('#nM').value);if(!m||!o.querySelector('#nT').value.trim())return alert('Ponga concepto y monto.');
   var x=await sb.from('adm_trab_gastos').insert({trabajo_id:t.id,fecha:o.querySelector('#nF').value||null,categoria:o.querySelector('#nC').value.trim()||null,concepto:o.querySelector('#nT').value.trim(),monto:m,moneda:o.querySelector('#nO').value,nota:o.querySelector('#nN').value.trim()||null,fuente:'Captura en portal'});if(x.error)return err(x.error);o.remove();trabajos()}};
 pg()}
window.ADMIN={render:render};
})();
