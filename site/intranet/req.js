// Ingeniería ↔ Refacciones: compartir con montos o sin montos, costeo real por colaborador (formato Oleo) y requisiciones de compra (F-COM-004)
(function(){
var A,sb,esc,H={},MIEM=null,OTS=null,TAR={lydg:200,honear:350,fabricar:450,suministro:200,ayrph:350,pintar:250};
var css=document.createElement('style');css.textContent=
'.rq-t{width:100%;border-collapse:collapse;font-size:.84rem}.rq-t th,.rq-t td{border:1px solid var(--line);padding:5px 7px;text-align:left;vertical-align:middle}.rq-t th{background:var(--card2);color:var(--tx3);font-size:.7rem;text-transform:uppercase;letter-spacing:.05em;font-weight:700}'+
'.rq-t td.n,.rq-t th.n{text-align:right;white-space:nowrap}.rq-t input,.rq-t select{width:100%;background:var(--bg);border:1px solid var(--line2);color:var(--tx);border-radius:6px;padding:5px 6px;font:inherit;font-size:.84rem}'+
'.rq-t input.n{text-align:right}.rq-t tr.tot td{font-weight:800;background:var(--card2)}.rq-t .x{cursor:pointer;color:var(--tx3);font-weight:700;border:0;background:none;font-size:1rem}'+
'.rq-sug{display:grid;grid-template-columns:auto 90px 130px;gap:6px 10px;justify-content:end;align-items:center;margin-top:10px;font-size:.88rem}.rq-sug input{width:70px;text-align:right;background:var(--bg);border:1px solid var(--line2);color:var(--tx);border-radius:6px;padding:4px 6px;font:inherit}'+
'.rq-tot1{background:#E8650F;color:#fff;font-weight:800;padding:5px 10px;border-radius:6px;text-align:right}.rq-sg{background:#16A34A;color:#fff;font-weight:800;padding:6px 10px;border-radius:6px;text-align:right}.rq-p{background:var(--card2);padding:5px 10px;border-radius:6px;text-align:right;font-weight:700}'+
'.rq-box{border:1px solid var(--line);border-radius:14px;padding:14px;margin-top:14px;background:var(--card2)}.rq-box h4{margin:0 0 8px;font-size:.95rem}'+
'.rq-lock{display:inline-flex;gap:6px;align-items:center;font-size:.78rem;color:var(--tx3);background:var(--card2);border:1px dashed var(--line2);border-radius:999px;padding:3px 10px}'+
'.rq-sh{display:grid;grid-template-columns:1fr 120px 150px;gap:8px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);font-size:.9rem}.rq-sh input[type=text]{grid-column:1/-1}'+
'.rq-tg{display:inline-flex;border:1px solid var(--line2);border-radius:999px;overflow:hidden}.rq-tg b{padding:5px 10px;font-size:.78rem;cursor:pointer;color:var(--tx3);font-weight:700}.rq-tg b.on{background:rgba(255,121,0,.18);color:var(--tx)}'+
'.rq-st{display:inline-block;font-size:.7rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;padding:4px 9px;border-radius:999px}'+
'.rq-st.pendiente{background:rgba(234,179,8,.16);color:#CA8A04}.rq-st.cotizado{background:rgba(59,130,246,.16);color:#3B82F6}.rq-st.cambios{background:rgba(249,115,22,.16);color:#EA580C}.rq-st.autorizada{background:rgba(34,197,94,.16);color:#16A34A}.rq-st.rechazada{background:rgba(239,68,68,.16);color:#DC2626}.rq-st.cancelada{background:var(--card2);color:var(--tx3)}'+
'.rq-f{border:2px solid var(--line2);border-radius:10px;overflow:hidden;margin:10px 0}.rq-fh{display:grid;grid-template-columns:1fr auto;gap:10px;padding:10px 12px;border-bottom:2px solid var(--line2);align-items:center}.rq-fh h3{margin:0;font-size:1.05rem}.rq-fh .no{color:#DC2626;font-weight:900}'+
'.rq-fr{display:flex;flex-wrap:wrap;gap:6px 18px;padding:8px 12px;border-bottom:1px solid var(--line);font-size:.85rem}.rq-fr b{color:var(--tx3);font-weight:700;font-size:.72rem;text-transform:uppercase;letter-spacing:.05em;margin-right:4px}'+
'.rq-tiempo{display:flex;gap:6px;flex-wrap:wrap}.rq-tiempo label{display:flex;gap:6px;align-items:center;border:1px solid var(--line2);border-radius:8px;padding:6px 10px;cursor:pointer;font-size:.85rem;margin:0;color:var(--tx)}.rq-tiempo label.on{border-color:var(--or);background:rgba(255,121,0,.1)}'+
'.rq-rsp{font-size:.78rem;color:var(--tx2);margin-top:3px}.rq-rsp b{color:#3B82F6}.rq-alt{color:#EA580C!important}.rq-no{color:#DC2626!important}'+
'.rq-ok{display:inline-flex;gap:4px}.rq-ok b{width:28px;height:28px;border-radius:50%;border:1px solid var(--line2);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:.85rem}.rq-ok b.si.on{background:#16A34A;color:#fff;border-color:#16A34A}.rq-ok b.no.on{background:#DC2626;color:#fff;border-color:#DC2626}'+
'.rq-an{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:8px 0 12px}.rq-an div{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:10px 12px}.rq-an p{margin:0;font-size:.72rem;color:var(--tx3);text-transform:uppercase;letter-spacing:.05em;font-weight:700}.rq-an h3{margin:4px 0 0;font-size:1.25rem}.rq-an small{color:var(--tx3);font-size:.75rem}'+
'.rq-bar{height:10px;border-radius:6px;background:var(--line);overflow:hidden;display:flex;margin:6px 0 2px}.rq-bar i{display:block;height:100%}'+
'.rq-ej{display:inline-block;font-size:.66rem;font-weight:800;letter-spacing:.08em;background:#7C3AED;color:#fff;border-radius:4px;padding:2px 6px;margin-left:6px;vertical-align:middle}';
document.head.appendChild(css);

function mx(n){if(n==null||n===''||isNaN(n))return'—';return new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN',minimumFractionDigits:2,maximumFractionDigits:2}).format(n)}
function num(v){var n=parseFloat(String(v==null?'':v).replace(/[$,\s]/g,''));return isNaN(n)?0:n}
function fd(d){if(!d)return'—';var p=String(d).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function hoy(){var d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)}
function masDias(n){var d=new Date(hoy()+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)}
function me(){return A.me().user_id}
function esDir(){return A.esDir()}
function nom(uid){var m=(MIEM||[]).filter(function(x){return x.user_id===uid})[0];return m?m.nombre:(A.nombres&&A.nombres[uid])||'—'}
function esPaulin(){var m=A.me()||{};return /^paulin/i.test(m.nombre||'')||String(m.email||'').toLowerCase()==='pascualzamora@capricornioirapuato.com'}
function err(e){alert((e&&e.message)||e)}
function modal(html,ancho){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl">'+html+'</div>';if(ancho)o.querySelector('.mdl').style.maxWidth=ancho;document.body.appendChild(o);o.addEventListener('mousedown',function(e){if(e.target===o)o.remove()});return o}
function cliN(id){return H.cliN?H.cliN(id):''}
async function miembros(){if(MIEM)return MIEM;var r=await sb.rpc('intra_companeros');MIEM=(r.data||[]).filter(function(x){return x.user_id});return MIEM}
async function misOts(){if(OTS)return OTS;var r=await sb.rpc('intra_ots_req');OTS=r.data||[];return OTS}
function ini(api,h){A=api;sb=api.sb;esc=api.esc;if(h)H=h}
// Buscador de productos de Refacciones al escribir (clave o descripción)
var AUL=null;
function autoProd(inp,onPick){var t,R=[],k=-1;
 if(!AUL){AUL=document.createElement('div');AUL.className='bsc-l';AUL.style.position='fixed';AUL.style.zIndex=200;document.body.appendChild(AUL)}
 function cierra(){AUL.style.display='none';AUL.dueno=null}
 function pinta(){if(!R.length){cierra();return}var b=inp.getBoundingClientRect();AUL.style.left=b.left+'px';AUL.style.top=(b.bottom+3)+'px';AUL.style.width=Math.max(b.width,420)+'px';AUL.dueno=inp;
  AUL.innerHTML=R.map(function(p,i){return'<div data-i="'+i+'" class="'+(i===k?'on':'')+'"><b style="color:var(--or)">'+esc(p.codigo)+'</b> '+esc(p.descripcion)+'<span style="float:right;color:var(--tx3);font-size:.78rem">'+(p.existencia!=null?'Exist. '+(+p.existencia):'')+(p.precio!=null?' · lista '+mx(+p.precio):'')+'</span></div>'}).join('');AUL.style.display='block';
  AUL.onmousedown=function(e){e.preventDefault();var d=e.target.closest('[data-i]');if(d){onPick(R[+d.dataset.i]);cierra()}}}
 inp.addEventListener('input',function(){clearTimeout(t);var v=inp.value.trim();if(v.length<2){R=[];cierra();return}t=setTimeout(async function(){var r=await sb.rpc('ref_buscar_productos',{q:v});if(inp.value.trim()!==v)return;R=r.data||[];k=-1;pinta()},250)});
 inp.addEventListener('keydown',function(e){if(AUL.dueno!==inp)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();k=Math.max(0,Math.min(R.length-1,k+(e.key==='ArrowDown'?1:-1)));pinta()}else if(e.key==='Enter'&&k>=0){e.preventDefault();onPick(R[k]);cierra()}else if(e.key==='Escape')cierra()});
 inp.addEventListener('blur',function(){setTimeout(function(){if(AUL.dueno===inp)cierra()},150)})}

// =============== 1) ¿Quién puede ver? (con o sin montos) ===============
// Lista de ingenieros con 3 opciones: No ve · Ve sin montos · Ve todo (montos y archivo)
function pickerHTML(pre,todos){return'<div class="rq-box" id="'+pre+'Box"><h4>¿Quién puede ver esta cotización?</h4><p class="dim" style="margin:-2px 0 8px;font-size:.84rem">“Sin montos”: ve cliente, descripción y partidas, pero <b>no</b> los precios ni el archivo. Sirve para que un compañero haga su parte y capture sus costos. Dirección siempre ve todo.</p><div id="'+pre+'L"><span class="dim">Cargando…</span></div>'+
 '<label style="display:flex;gap:8px;align-items:center;margin-top:10px;color:var(--tx);font-size:.88rem"><input type="checkbox" id="'+pre+'Todos"'+(todos?' checked':'')+'> Todos los de Ingeniería pueden verla completa (como antes)</label></div>'}
async function pickerLlenar(o,pre,owner,actual){var M=await miembros();var L=M.filter(function(m){return m.departamento==='ingenieria'&&m.user_id!==owner});var cur={};(actual||[]).forEach(function(s){cur[s.usuario]=s});
 var box=o.querySelector('#'+pre+'L');
 box.innerHTML=L.map(function(m){var s=cur[m.user_id],v=s?(s.ver_montos?'todo':'sin'):'no';
  return'<div class="rq-sh" data-u="'+m.user_id+'"><b>'+esc(m.nombre)+'</b><span></span><span class="rq-tg">'+[['no','No ve'],['sin','Sin montos'],['todo','Todo']].map(function(t){return'<b data-v="'+t[0]+'" class="'+(v===t[0]?'on':'')+'">'+t[1]+'</b>'}).join('')+'</span>'+
   '<input type="text" class="inp" placeholder="¿Para qué? Ej. trabajar el cilindro de la mesa" value="'+esc(s&&s.para||'')+'" style="'+(v==='no'?'display:none':'')+'"></div>'}).join('')||'<span class="dim">No hay más ingenieros.</span>';
 box.onclick=function(e){var b=e.target.closest('.rq-tg b');if(!b)return;var row=b.closest('.rq-sh');[].forEach.call(row.querySelectorAll('.rq-tg b'),function(x){x.classList.toggle('on',x===b)});row.querySelector('input').style.display=b.dataset.v==='no'?'none':''}}
function pickerLeer(o,pre){return{todos:o.querySelector('#'+pre+'Todos').checked,L:[].map.call(o.querySelectorAll('#'+pre+'L .rq-sh'),function(r){return{usuario:r.dataset.u,v:r.querySelector('.rq-tg b.on').dataset.v,para:r.querySelector('input').value.trim()||null}})}}
async function pickerGuardar(cid,P,prev){
 var cur={};(prev||[]).forEach(function(s){cur[s.usuario]=s});
 for(var i=0;i<P.L.length;i++){var x=P.L[i],s=cur[x.usuario];
  if(x.v==='no'){if(s){var d=await sb.from('intra_comparte').delete().eq('tipo','cotizacion').eq('ref_id',cid).eq('usuario',x.usuario);if(d.error)return d.error}continue}
  if(s){if(s.ver_montos!==(x.v==='todo')||(s.para||null)!==x.para){var u=await sb.from('intra_comparte').update({ver_montos:x.v==='todo',para:x.para}).eq('tipo','cotizacion').eq('ref_id',cid).eq('usuario',x.usuario);if(u.error)return u.error}}
  else{var n=await sb.from('intra_comparte').insert({tipo:'cotizacion',ref_id:cid,usuario:x.usuario,ver_montos:x.v==='todo',para:x.para});if(n.error)return n.error}}
 var c=await sb.from('intra_cotizaciones').update({compartida:P.todos}).eq('id',cid);return c.error||null}
async function compartir(api,x,onOk){ini(api);
 var o=modal('<div class="mono">Cotización '+esc(x.folio)+'</div><h3>¿Quién puede verla?</h3>'+pickerHTML('cp',x.compartida)+'<div class="acts"><button class="btn ghost" id="cpX">Cancelar</button><button class="btn" id="cpOk">Guardar</button></div>','620px');
 var r=await sb.rpc('intra_comparte_de',{t:'cotizacion',rid:x.id});var prev=r.data||[];await pickerLlenar(o,'cp',x.owner,prev);
 o.querySelector('#cpX').onclick=function(){o.remove()};
 o.querySelector('#cpOk').onclick=async function(){this.disabled=true;var e=await pickerGuardar(x.id,pickerLeer(o,'cp'),prev);if(e){this.disabled=false;return err(e)}o.remove();onOk&&onOk()}}
async function compartidaCon(api,x,box){ini(api);var r=await sb.rpc('intra_comparte_de',{t:'cotizacion',rid:x.id});var L=r.data||[];
 box.innerHTML=(L.length||x.compartida)?'<div class="dim" style="font-size:.84rem;margin:6px 0">Compartida con: '+(x.compartida?'<b>todo Ingeniería</b>'+(L.length?' · ':''):'')+L.map(function(s){return'<b>'+esc(s.nombre||'—')+'</b> '+(s.ver_montos?'(todo)':'<span class="rq-lock">🔒 archivo oculto</span>')+(s.para?' <span class="dim">— '+esc(s.para)+'</span>':'')}).join(' · ')+'</div>':''}

// =============== 2) Cotizaciones compartidas conmigo SIN montos ===============
async function compartidasConmigo(api,box,h){ini(api,h);var r=await sb.rpc('intra_cots_sin_montos');var L=r.data||[];
 if(!L.length){box.innerHTML='';return}
 box.innerHTML='<div class="rq-box" style="margin:0 0 14px"><h4>Compartidas conmigo</h4><div class="tbl"><table><tr><th>Folio</th><th>Cliente</th><th>Descripción</th><th>De</th><th>Para qué</th><th></th></tr>'+
  L.map(function(c){return'<tr class="ck" data-c="'+c.id+'"><td><b>'+esc(c.folio)+'</b></td><td>'+esc(cliN(c.cliente_id))+'</td><td>'+esc(c.descripcion)+'</td><td>'+esc(nom(c.owner))+'</td><td class="dim">'+esc(c.para||'')+'</td><td><button class="btn sm">Abrir</button></td></tr>'}).join('')+'</table></div></div>';
 box.onclick=function(e){var tr=e.target.closest('tr[data-c]');if(tr)verSinMontos(L.filter(function(c){return c.id===+tr.dataset.c})[0])}}
async function verSinMontos(c){
 var o=modal('<div class="mono">Cotización '+esc(c.folio)+' · de '+esc(nom(c.owner))+'</div><h3>'+esc(c.descripcion||c.folio)+'</h3>'+
  '<div class="kv"><div>Cliente</div><div>'+esc(cliN(c.cliente_id))+'</div><div>Descripción</div><div>'+esc(c.descripcion)+'</div><div>Cotización</div><div><span class="rq-lock">🔒 Archivo de cotización oculto</span></div>'+
  (c.tiempo_entrega?'<div>Tiempo de entrega</div><div>'+esc(c.tiempo_entrega)+'</div>':'')+(c.ot?'<div>OT de '+esc(nom(c.owner))+'</div><div>'+esc(c.ot)+'</div>':'')+(c.para?'<div>Le toca</div><div><b>'+esc(c.para)+'</b></div>':'')+'</div>'+
  '<div id="smP"></div><div id="smC"></div><div class="thread" id="smH"></div><div class="acts"><button class="btn ghost" id="smX">Cerrar</button></div>','980px');
 o.querySelector('#smX').onclick=function(){o.remove()};
 var p=await sb.rpc('intra_cot_partidas_sin_montos',{cid:c.id});
 if(p.data&&p.data.length)o.querySelector('#smP').innerHTML='<div class="mono" style="margin:12px 0 6px">Partidas</div><table class="rq-t"><tr><th class="n" style="width:60px">Cant.</th><th>Concepto</th></tr>'+p.data.map(function(r){return'<tr><td class="n">'+(r.cantidad==null?'':+r.cantidad)+'</td><td>'+esc(r.descripcion)+'</td></tr>'}).join('')+'</table>';
 costeo(o.querySelector('#smC'),{cot:c,puedeVerMontos:false});
 if(H.hilo)H.hilo('cotizacion',c.id,o.querySelector('#smH'))}

// =============== 3) Costeo real (formato Oleo: materiales + mano de obra → precio sugerido) ===============
// cfg: {cot:{id,owner,monto,moneda,folio}, trab:{id,ot}, puedeVerMontos}
async function costeo(box,cfg){
 var cid=cfg.cot?cfg.cot.id:null,tid=cfg.trab?cfg.trab.id:null;
 box.innerHTML='<div class="dim">Cargando costos…</div>';await miembros();
 var r=cid?await sb.from('intra_costos').select('*').eq('cotizacion_id',cid).order('orden'):await sb.from('intra_costos').select('*').eq('trabajo_id',tid).order('orden');
 var T=r.data||[];var M=T.filter(function(x){return x.autor===me()});var otros=T.filter(function(x){return x.autor!==me()});
 var pc=await sb.from('intra_costeo_cfg').select('*').eq('autor',me()).eq('cotizacion_id',cid||0).eq('trabajo_id',cid?0:(tid||0));var cf=(pc.data&&pc.data[0])||{pct1:10,pct2:10};
 var ots=await misOts();var mias=ots.filter(function(t){return t.owner===me()});ots=mias.concat(ots.filter(function(t){return t.owner!==me()}));
 var miOt=(M[0]&&M[0].trabajo_id)||tid||(mias.length===1?mias[0].id:'');
 var puede=A.me().departamento==='ingenieria'||esDir();
 var filas=M.map(function(x){return Object.assign({},x)});if(!filas.length&&puede)filas.push({});
 var html='<div class="rq-box"><h4>Costeo real · su parte '+(cfg.cot?'de la cotización '+esc(cfg.cot.folio):'de la OT '+esc(cfg.trab.ot))+'</h4>'+
  '<p class="dim" style="margin:-2px 0 10px;font-size:.84rem">Lo que realmente cuesta su trabajo: materiales y horas de mano de obra. Mismo formato que la hoja de costos de Oleo. Importes <b>sin IVA</b>.</p>'+
  (cfg.cot&&!tid?'<div style="display:flex;gap:10px;align-items:center;margin-bottom:10px;flex-wrap:wrap"><b style="font-size:.86rem">Su OT:</b><select class="inp" id="csOt" style="max-width:360px"><option value="">— Elija su OT —</option>'+ots.map(function(t){return'<option value="'+t.id+'"'+(String(t.id)===String(miOt)?' selected':'')+'>OT '+esc(t.ot)+' · '+esc(t.cliente||'')+' · '+esc(t.descripcion||'')+'</option>'}).join('')+'</select><span class="dim" style="font-size:.8rem">Así el sistema liga su OT con esta cotización.</span></div>':'')+
  '<div style="overflow:auto"><table class="rq-t" id="csT" style="min-width:880px;table-layout:fixed"></table></div>'+
  (puede?'<div class="reco" style="margin:0 0 10px"><b>📎 Suba su hoja de costos (Excel)</b> y el sistema llena todo solo: piezas, actividades, materiales, horas, tarifas y porcentajes. Si después cambia algo, suba la hoja nueva: queda como <b>nueva versión</b> y las anteriores se guardan. <label class="btn sm" style="display:inline-flex;width:auto;margin:6px 0 0 6px;cursor:pointer;color:#fff">📎 Subir archivo<input type="file" id="csF" accept=".xlsx,.xls,.xlsm" style="display:none"></label> <span id="csFm" style="font-weight:600"></span></div>':'')+
  (cf.version>1||cf.archivo?'<div class="dim" style="font-size:.82rem;margin:-4px 0 8px">Versión actual: <b>'+(cf.version||1)+'</b>'+(cf.nombre_archivo?' · archivo <a href="#" id="csVa">'+esc(cf.nombre_archivo)+'</a>':'')+(cf.actualizado?' · '+fd(cf.actualizado):'')+'</div>':'')+
  (puede?'<div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap"><button class="btn ghost sm" id="csAdd">+ Renglón</button><button class="btn sm" id="csOk">Guardar costos</button><span class="dim" id="csMsg" style="align-self:center;font-size:.82rem"></span></div>':'')+
  '<div class="rq-sug" id="csSug"></div><div id="csVer"></div></div><div id="csAn"></div>';
 box.innerHTML=html;
 var q=function(i){return box.querySelector('#'+i)};
 function lee(){[].forEach.call(box.querySelectorAll('#csT tr[data-i]'),function(tr){var f=filas[+tr.dataset.i];['pieza','actividad','descripcion'].forEach(function(k){f[k]=tr.querySelector('[data-k="'+k+'"]').value.trim()});['mat_costo','mat_venta','horas','tarifa'].forEach(function(k){f[k]=num(tr.querySelector('[data-k="'+k+'"]').value)})})}
 function tot(L){var s={c:0,v:0,h:0,mo:0,t:0,co:0};L.forEach(function(f){var mo=(+f.horas||0)*(+f.tarifa||0);s.c+=+f.mat_costo||0;s.v+=+f.mat_venta||0;s.h+=+f.horas||0;s.mo+=mo;s.t+=(+f.mat_venta||0)+mo;s.co+=(+f.mat_costo||0)+mo});return s}
 function pinta(){var s=tot(filas);
  q('csT').innerHTML='<tr><th style="width:95px">Pza.</th><th style="width:92px">Actividad</th><th>Descripción</th><th class="n" style="width:88px">Material<br>$ costo</th><th class="n" style="width:88px">Material<br>$ venta</th><th class="n" style="width:62px">M.O.<br>horas</th><th class="n" style="width:72px">$/hr</th><th class="n" style="width:96px">Subtotal<br>M.O.</th><th class="n" style="width:100px">Total</th>'+(puede?'<th style="width:28px"></th>':'')+'</tr>'+
   filas.map(function(f,i){var mo=(+f.horas||0)*(+f.tarifa||0),ro=!puede||f.origen==='requisicion';
    function inp(k,cl,ph){return ro?'<span>'+(cl?(k==='horas'?(+f[k]||0):mx(+f[k]||0)):esc(f[k]||''))+'</span>':'<input data-k="'+k+'"'+(cl?' class="n" inputmode="decimal"':'')+(k==='actividad'?' list="csAct"':'')+' value="'+esc(f[k]==null?'':f[k])+'" placeholder="'+(ph||'')+'">'}
    return'<tr data-i="'+i+'"><td>'+inp('pieza',0,'cilindro')+'</td><td>'+inp('actividad',0,'fabricar')+'</td><td>'+inp('descripcion',0,'mano de obra')+(f.origen==='requisicion'?'<div class="rq-rsp"><b>Viene de requisición autorizada</b></div>':'')+'</td><td class="n">'+inp('mat_costo',1)+'</td><td class="n">'+inp('mat_venta',1)+'</td><td class="n">'+inp('horas',1)+'</td><td class="n">'+inp('tarifa',1)+'</td><td class="n">'+mx(mo)+'</td><td class="n"><b>'+mx((+f.mat_venta||0)+mo)+'</b></td>'+(puede?'<td>'+(f.origen==='requisicion'?'':'<button class="x" data-del="'+i+'" title="Quitar">×</button>')+'</td>':'')+'</tr>'}).join('')+
   '<tr class="tot"><td colspan="3">Totales</td><td class="n">'+mx(s.c)+'</td><td class="n">'+mx(s.v)+'</td><td class="n">'+s.h+' h</td><td></td><td class="n">'+mx(s.mo)+'</td><td class="n">'+mx(s.t)+'</td>'+(puede?'<td></td>':'')+'</tr>'+
   '<datalist id="csAct">'+Object.keys(TAR).map(function(k){return'<option value="'+k+'">'}).join('')+'</datalist>';
  var p1=+cf.pct1||0,p2=+cf.pct2||0;
  q('csSug').innerHTML='<span></span><span></span><div class="rq-tot1">'+mx(s.t)+'</div>'+
   '<span class="dim">Porcentaje</span><span>'+(puede?'<input id="csP1" value="'+p1+'"> %':p1+' %')+'</span><div class="rq-p">'+mx(s.t*p1/100)+'</div>'+
   '<span class="dim">Porcentaje</span><span>'+(puede?'<input id="csP2" value="'+p2+'"> %':p2+' %')+'</span><div class="rq-p">'+mx(s.t*p2/100)+'</div>'+
   '<b>Precio sugerido</b><span class="dim">sin IVA</span><div class="rq-sg">'+mx(s.t*(1+(p1+p2)/100))+'</div>'+
   '<span></span><span class="dim">con IVA</span><div class="rq-p">'+mx(s.t*(1+(p1+p2)/100)*1.16)+'</div>';
  if(q('csP1'))[q('csP1'),q('csP2')].forEach(function(e){e.onchange=function(){lee();cf.pct1=num(q('csP1').value);cf.pct2=num(q('csP2').value);pinta()}});
 }
 pinta();var ARCH=null;
 if(q('csVa'))q('csVa').onclick=function(e){e.preventDefault();abrir(cf.archivo)};
 versiones(q('csVer'),cid,tid,cfg.puedeVerMontos);
 if(q('csF'))q('csF').onchange=async function(){var f=this.files[0];if(!f)return;q('csFm').textContent='Leyendo…';
  var R=null;try{R=await leerCosteo(f)}catch(e){R=null}
  if(!R||!R.filas.length){q('csFm').innerHTML='<span style="color:#DC2626">No encontré la tabla de costos en ese archivo (busco las columnas Pza., Actividad, Descripción, $ Costo, $ Venta, horas y $/hr).</span>';return}
  lee();filas=filas.filter(function(x){return x.origen==='requisicion'}).concat(R.filas.map(function(x){return Object.assign({},x)}));
  if(R.pct1!=null)cf.pct1=R.pct1;if(R.pct2!=null)cf.pct2=R.pct2;ARCH=f;pinta();
  var s=tot(filas.filter(function(x){return x.origen!=='requisicion'}));
  q('csFm').innerHTML='✓ Leí '+R.filas.length+' renglones de “'+esc(f.name)+'”: total '+mx(s.t)+(R.sugerido?' · precio sugerido en la hoja '+mx(R.sugerido)+(Math.abs(R.sugerido-s.t*(1+((+cf.pct1||0)+(+cf.pct2||0))/100))<1?' ✓ coincide':' <span style="color:#DC2626">(no coincide con el cálculo; revise)</span>'):'')+'. Revise y pulse <b>Guardar costos</b>.'};
 if(puede){
  q('csT').addEventListener('change',function(e){var t=e.target;if(t.dataset.k==='actividad'){var tr=t.closest('tr'),ta=tr.querySelector('[data-k="tarifa"]');var k=t.value.trim().toLowerCase();if(TAR[k]&&!num(ta.value))ta.value=TAR[k]}lee();pinta()});
  q('csT').addEventListener('click',function(e){var b=e.target.closest('[data-del]');if(!b)return;lee();filas.splice(+b.dataset.del,1);pinta()});
  q('csAdd').onclick=function(){lee();filas.push({});pinta();var L=box.querySelectorAll('#csT tr[data-i]');L[L.length-1].querySelector('input').focus()};
  q('csOk').onclick=async function(){lee();var ot=q('csOt')?(+q('csOt').value||null):tid;
   if(cfg.cot&&!tid&&!ot)return alert('Elija su OT para ligarla con esta cotización.');
   var previas=M.filter(function(x){return x.origen!=='requisicion'});var motivo=null;
   if(previas.length&&(ARCH||cf.archivo)){motivo=prompt('Va a guardar la versión '+((cf.version||1)+1)+' de sus costos. ¿Qué cambió? (la versión anterior se guarda)','');if(motivo==null)return}
   var btn=this;btn.disabled=true;q('csMsg').textContent='Guardando…';
   var vivas=filas.filter(function(f){return f.origen!=='requisicion'&&(f.descripcion||f.pieza||f.actividad||+f.mat_costo||+f.mat_venta||+f.horas)});
   var ids=vivas.filter(function(f){return f.id}).map(function(f){return f.id});
   var quitar=M.filter(function(x){return x.origen!=='requisicion'&&ids.indexOf(x.id)<0}).map(function(x){return x.id});
   try{
    var nv=cf.version||1,ruta=cf.archivo||null,nomA=cf.nombre_archivo||null;
    if(previas.length&&(ARCH||cf.archivo)){var sp=tot(previas);var h=await sb.from('intra_costeo_hist').insert({cotizacion_id:cid,trabajo_id:ot||tid,version:nv,archivo:cf.archivo||null,nombre_archivo:cf.nombre_archivo||null,motivo:motivo||null,
      filas:previas.map(function(x){return{pieza:x.pieza,actividad:x.actividad,descripcion:x.descripcion,mat_costo:x.mat_costo,mat_venta:x.mat_venta,horas:x.horas,tarifa:x.tarifa}}),total:sp.t,pct1:cf.pct1,pct2:cf.pct2});if(h.error)throw h.error;nv++}
    if(ARCH){ruta='costeos/'+(cid?'c'+cid:'t'+(ot||tid))+'/'+me()+'/'+Date.now()+'__'+ARCH.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w.\- ]+/g,'_');
     var up=await sb.storage.from('intranet').upload(ruta,ARCH,{contentType:ARCH.type||undefined});if(up.error)throw up.error;nomA=ARCH.name}
    var quitarIds=M.filter(function(x){return x.origen!=='requisicion'&&(ARCH||ids.indexOf(x.id)<0)}).map(function(x){return x.id});if(ARCH){vivas.forEach(function(f){delete f.id})}quitar=quitarIds;
    if(quitar.length){var d=await sb.from('intra_costos').delete().in('id',quitar);if(d.error)throw d.error}
    var cidU=cid||(M.filter(function(x){return x.cotizacion_id})[0]||{}).cotizacion_id||null;
    for(var i=0;i<vivas.length;i++){var f=vivas[i],row={trabajo_id:ot||tid,orden:i+1,pieza:f.pieza||null,actividad:f.actividad||null,descripcion:f.descripcion||null,mat_costo:+f.mat_costo||0,mat_venta:+f.mat_venta||0,horas:+f.horas||0,tarifa:+f.tarifa||0};if(cidU)row.cotizacion_id=cidU;
     var x=f.id?await sb.from('intra_costos').update(row).eq('id',f.id):await sb.from('intra_costos').insert(row);if(x.error)throw x.error}
    var c2=await sb.from('intra_costeo_cfg').upsert({autor:me(),cotizacion_id:cid||0,trabajo_id:cid?0:(tid||0),pct1:+cf.pct1||0,pct2:+cf.pct2||0,version:nv,archivo:ruta,nombre_archivo:nomA,actualizado:new Date().toISOString()});if(c2.error)throw c2.error;
   }catch(e){btn.disabled=false;q('csMsg').textContent='';return err(e)}
   costeo(box,cfg)};
 }
 if(cfg.puedeVerMontos&&cfg.cot)analisis(q('csAn'),cfg.cot,T,ots);
}
async function abrir(p){var u=await sb.storage.from('intranet').createSignedUrl(p,60);if(u.error)return err(u.error);window.open(u.data.signedUrl,'_blank','noopener')}
async function versiones(box,cid,tid,todos){if(!box)return;var r=cid?await sb.from('intra_costeo_hist').select('*').eq('cotizacion_id',cid).order('creado',{ascending:false}):await sb.from('intra_costeo_hist').select('*').eq('trabajo_id',tid).order('creado',{ascending:false});
 var L=(r.data||[]).filter(function(h){return todos||h.autor===me()});if(!L.length){box.innerHTML='';return}
 box.innerHTML='<div class="mono" style="margin:14px 0 6px">Versiones anteriores del costeo</div><table class="rq-t"><tr><th>Versión</th><th>Quién</th><th>Fecha</th><th class="n">Total</th><th>Qué cambió</th><th></th></tr>'+
  L.map(function(h){return'<tr><td><b>'+h.version+'</b></td><td>'+esc(nom(h.autor))+'</td><td>'+fd(h.creado)+'</td><td class="n">'+mx(h.total)+'</td><td class="dim">'+esc(h.motivo||'')+'</td><td>'+(h.archivo?'<button class="btn ghost sm" data-a="'+esc(h.archivo)+'">Archivo</button>':'')+' <button class="btn ghost sm" data-v="'+h.id+'">Ver</button></td></tr>'}).join('')+'</table>';
 box.onclick=function(e){var a=e.target.closest('[data-a]');if(a)return abrir(a.dataset.a);var v=e.target.closest('[data-v]');if(!v)return;var h=L.filter(function(x){return x.id===+v.dataset.v})[0];
  modal('<div class="mono">Costeo · versión '+h.version+' · '+esc(nom(h.autor))+' · '+fd(h.creado)+'</div><h3>'+mx(h.total)+' <span class="dim" style="font-size:.9rem;font-weight:400">sin IVA</span></h3>'+(h.motivo?'<p class="dim">Cambió después: '+esc(h.motivo)+'</p>':'')+
   '<table class="rq-t"><tr><th>Pza.</th><th>Actividad</th><th>Descripción</th><th class="n">$ costo</th><th class="n">$ venta</th><th class="n">Horas</th><th class="n">$/hr</th><th class="n">Total</th></tr>'+(h.filas||[]).map(function(f){return'<tr><td>'+esc(f.pieza||'')+'</td><td>'+esc(f.actividad||'')+'</td><td>'+esc(f.descripcion||'')+'</td><td class="n">'+mx(+f.mat_costo||0)+'</td><td class="n">'+mx(+f.mat_venta||0)+'</td><td class="n">'+(+f.horas||0)+'</td><td class="n">'+mx(+f.tarifa||0)+'</td><td class="n">'+mx((+f.mat_venta||0)+(+f.horas||0)*(+f.tarifa||0))+'</td></tr>'}).join('')+'</table><div class="acts"><button class="btn ghost" onclick="this.closest(\'.ov\').remove()">Cerrar</button></div>','900px')}}
// Lee la hoja de costos de Oleo (Excel): encuentra la fila de encabezados y toma piezas, actividades, materiales y mano de obra
async function leerCosteo(file){if(!window.XLSX)throw new Error('Falta el lector de Excel');
 var wb=XLSX.read(await file.arrayBuffer(),{type:'array'});var best=null;
 wb.SheetNames.forEach(function(sn){var R=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,raw:true,defval:null});var r=leerHoja(R);if(r&&(!best||r.filas.length>best.filas.length))best=r});return best}
function txt(v){return String(v==null?'':v).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}
function nm(v){if(typeof v==='number')return v;var n=parseFloat(String(v==null?'':v).replace(/[$,\s]/g,''));return isNaN(n)?null:n}
function leerHoja(R){var h=-1,C={};
 for(var i=0;i<Math.min(R.length,40);i++){var row=R[i]||[];var ia=row.findIndex(function(c){return/^actividad/.test(txt(c))}),id=row.findIndex(function(c){return/^descrip/.test(txt(c))});if(ia>=0&&id>=0){h=i;C.act=ia;C.des=id;break}}
 if(h<0)return null;var H=R[h].map(txt);
 C.pza=H.findIndex(function(c){return/^(pza|pieza)/.test(c)});
 C.costo=H.findIndex(function(c){return/costo/.test(c)});C.venta=H.findIndex(function(c){return/venta/.test(c)});
 C.hrs=H.findIndex(function(c){return/(hrs|horas|cant)/.test(c)});
 if(C.hrs<0){var up=(R[h-1]||[]).map(txt);C.hrs=up.findIndex(function(c){return/mano de obra/.test(c)})}
 if(C.hrs<0)return null;C.tar=C.hrs+1;
 var F=[],fin=R.length;for(var j=h+1;j<R.length;j++){var r=R[j]||[];var pz=r[C.pza],ac=r[C.act],de=r[C.des];
  var tiene=[pz,ac,de].some(function(v){return v!=null&&String(v).trim()!==''});
  if(!tiene){if(F.length&&r.some(function(v){return typeof v==='number'})){fin=j;break}continue}
  var f={pieza:pz==null?'':String(pz).trim(),actividad:ac==null?'':String(ac).trim(),descripcion:de==null?'':String(de).trim(),mat_costo:nm(r[C.costo])||0,mat_venta:nm(r[C.venta])||0,horas:nm(r[C.hrs])||0,tarifa:nm(r[C.tar])||0};
  F.push(f)}
 var out={filas:F,pct1:null,pct2:null,sugerido:null},P=[];
 for(var k=fin;k<R.length;k++){var rr=R[k]||[];rr.forEach(function(c,ci){var t=txt(c);if(/precio sugerido/.test(t)){for(var z=ci+1;z<rr.length;z++){var v=nm(rr[z]);if(v!=null){out.sugerido=v;break}}}
   if(typeof c==='number'&&c>0&&c<1&&ci>C.des){P.push(Math.round(c*1000)/10)}else if(/^\d+(\.\d+)?\s*%$/.test(String(c==null?'':c).trim()))P.push(parseFloat(c))})}
 if(P.length)out.pct1=P[0];if(P.length>1)out.pct2=P[1];return out}
// Análisis: cuánto cuesta de verdad el trabajo contra lo cotizado (dueño de la cotización y Dirección)
function analisis(box,cot,T,ots){
 var por={};T.forEach(function(x){var k=x.autor;var p=por[k]=por[k]||{autor:k,ot:x.trabajo_id,mat:0,mo:0,co:0,ve:0};var mo=(+x.horas||0)*(+x.tarifa||0);p.mat+=+x.mat_costo||0;p.mo+=mo;p.co+=(+x.mat_costo||0)+mo;p.ve+=(+x.mat_venta||0)+mo;if(x.trabajo_id)p.ot=x.trabajo_id});
 var L=Object.keys(por).map(function(k){return por[k]});var co=L.reduce(function(s,p){return s+p.co},0);var monto=+cot.monto||0;
 if(!L.length){box.innerHTML='<div class="rq-box"><h4>Análisis: costo real contra lo cotizado</h4><p class="dim" style="margin:0">Todavía nadie captura costos. Cuando usted o los compañeros con quienes la compartió capturen materiales y mano de obra, aquí verá si el trabajo deja utilidad.</p></div>';return}
 var ut=monto-co,pct=monto?ut/monto*100:null,usd=cot.moneda&&cot.moneda!=='MXN';
 var col=pct==null?'var(--tx3)':pct<0?'#DC2626':pct<20?'#CA8A04':'#16A34A',txt=pct==null?'Sin monto cotizado':pct<0?'Se está perdiendo dinero':pct<20?'Utilidad baja':'Dentro de lo cotizado';
 function otN(id){var t=(ots||[]).filter(function(x){return x.id===id})[0];return t?'OT '+t.ot:(id?'OT #'+id:'—')}
 var colores=['#3B82F6','#E8650F','#7C3AED','#0D9488','#DB2777'];
 box.innerHTML='<div class="rq-box"><h4>Análisis: costo real contra lo cotizado <span class="dim" style="font-weight:400;font-size:.8rem">· sólo lo ven usted y Dirección · sin IVA</span></h4>'+
  (usd?'<p class="dim" style="margin:0 0 8px;font-size:.84rem">La cotización está en '+esc(cot.moneda)+'; los costos están en pesos. Compare con cuidado.</p>':'')+
  '<div class="rq-an"><div><p>Cotizado</p><h3>'+mx(monto)+'</h3><small>'+esc(cot.moneda||'MXN')+' sin IVA</small></div><div><p>Costo real</p><h3>'+mx(co)+'</h3><small>'+L.length+' persona'+(L.length>1?'s':'')+' capturando</small></div>'+
  '<div><p>Utilidad</p><h3 style="color:'+col+'">'+mx(ut)+'</h3><small>'+(pct==null?'':Math.round(pct)+' % del cotizado')+'</small></div><div><p>Semáforo</p><h3 style="color:'+col+';font-size:1rem;margin-top:8px">● '+txt+'</h3></div></div>'+
  (monto?'<div class="rq-bar">'+L.map(function(p,i){return'<i style="width:'+Math.min(100,p.co/Math.max(monto,co)*100)+'%;background:'+colores[i%5]+'" title="'+esc(nom(p.autor))+'"></i>'}).join('')+(ut>0?'<i style="width:'+(ut/monto*100)+'%;background:#16A34A55"></i>':'')+'</div><div class="dim" style="font-size:.75rem;margin-bottom:10px">Barra = cotizado. Colores = costo de cada quien; verde claro = utilidad.</div>':'')+
  '<table class="rq-t"><tr><th>Quién</th><th>OT</th><th class="n">Materiales (costo)</th><th class="n">Mano de obra</th><th class="n">Costo real</th><th class="n">Su total (venta)</th></tr>'+
  L.map(function(p,i){return'<tr><td><span style="display:inline-block;width:9px;height:9px;border-radius:3px;background:'+colores[i%5]+';margin-right:6px"></span>'+esc(nom(p.autor))+'</td><td>'+esc(otN(p.ot))+'</td><td class="n">'+mx(p.mat)+'</td><td class="n">'+mx(p.mo)+'</td><td class="n"><b>'+mx(p.co)+'</b></td><td class="n">'+mx(p.ve)+'</td></tr>'}).join('')+
  '<tr class="tot"><td colspan="2">Total</td><td class="n">'+mx(L.reduce(function(s,p){return s+p.mat},0))+'</td><td class="n">'+mx(L.reduce(function(s,p){return s+p.mo},0))+'</td><td class="n">'+mx(co)+'</td><td class="n">'+mx(L.reduce(function(s,p){return s+p.ve},0))+'</td></tr></table></div>'}

// =============== 4) Requisiciones de compra a Refacciones (F-COM-004) ===============
var TIEMPOS=[['planeado','Planeado 21 días',21],['mediano','Mediano 10 días',10],['urgente','Urgente 5 días o menor',5]];
var EST={pendiente:'Pendiente',cotizado:'Cotizado',cambios:'Pidió cambios',autorizada:'Autorizada',rechazada:'Rechazada',cancelada:'Cancelada'};
function st(s){return'<span class="rq-st '+s+'">'+(EST[s]||s)+'</span>'}
var ESTC={recibida:['Recibida por Compras','pendiente'],cotizando:['Cotizando','cotizado'],pedida:['Pedida','cambios'],en_camino:['En camino','cambios'],parcial:['Llegó una parte','cambios'],completa:['Recibida completa','autorizada'],cancelada:['Cancelada','cancelada']};
function stR(r){if(r.destino==='compras'){var e=ESTC[r.compra_estatus||'recibida']||[r.compra_estatus,''];return'<span class="rq-st '+e[1]+'">🛒 '+e[0]+'</span>'}return st(r.estatus)}
function lineaCompra(r){var pasos=[['recibida','Recibida'],['cotizando','Cotizando'],['pedida','Pedida'],['en_camino','En camino'],['completa','Recibida']];var orden=['recibida','cotizando','pedida','en_camino','parcial','completa'];var k=orden.indexOf(r.compra_estatus||'recibida');if(r.compra_estatus==='parcial')k=3.5;
 return'<div style="display:flex;gap:4px;margin:10px 0;flex-wrap:wrap">'+pasos.map(function(p){var i=orden.indexOf(p[0]);var ok=k>=i;return'<div style="flex:1;min-width:90px;text-align:center;padding:8px 6px;border-radius:10px;font-size:.8rem;font-weight:700;background:'+(ok?'rgba(22,163,74,.15)':'var(--card2)')+';color:'+(ok?'#16A34A':'var(--tx3)')+'">'+(ok?'✓ ':'')+p[1]+'</div>'}).join('')+'</div>'+
  '<div class="dim" style="font-size:.84rem">'+(r.fecha_pedido?'Pedida el '+fd(r.fecha_pedido)+' · ':'')+(r.fecha_promesa?'Llega aprox. el <b>'+fd(r.fecha_promesa)+'</b> · ':'')+(r.fecha_recibido?'Recibida el '+fd(r.fecha_recibido)+' · ':'')+'Se necesita para el '+fd(r.fecha_requerida)+(r.compra_notas?'<br>Compras: '+esc(r.compra_notas):'')+'</div>'}
function tiempoN(t){var x=TIEMPOS.filter(function(z){return z[0]===t})[0];return x?x[1]:'—'}
async function cargaReqs(){var r=await sb.from('ref_requisiciones').select('*').order('id',{ascending:false});return r.data||[]}
async function partidas(id){var r=await sb.from('ref_req_partidas').select('*').eq('req_id',id).order('orden');return r.data||[]}
function totales(P,desc){var s=0;P.forEach(function(p){if(p.disponible!=='no'&&p.precio!=null)s+=(+p.cantidad||0)*(+p.precio||0)});var d=+desc||0;var b=s-d;return{sub:s,desc:d,iva:b*.16,tot:b*1.16}}

// --- Lado Ingeniería ---
async function paraIng(box,api,h){ini(api,h);await miembros();await misOts();
 var L=await cargaReqs();var F=paraIng.F||'activas';
 var n={pendiente:0,cotizado:0,cambios:0};L.forEach(function(r){if(n[r.estatus]!=null)n[r.estatus]++});
 var act=L.filter(function(r){return['pendiente','cotizado','cambios'].indexOf(r.estatus)>=0});
 var V=F==='activas'?act:F==='todas'?L:L.filter(function(r){return r.estatus===F});
 box.innerHTML='<div class="tool">'+[['activas','En proceso',act.length],['cotizado','Por autorizar',n.cotizado],['autorizada','Autorizadas'],['todas','Todas',L.length]].map(function(f){return'<button class="chip'+(F===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+(f[2]!=null?'<b>'+f[2]+'</b>':'')+'</button>'}).join('')+
  '<span style="flex:1"></span><button class="btn" id="rqN">+ Nueva requisición</button></div>'+
  (n.cotizado?'<div class="reco" style="border-color:rgba(59,130,246,.5);background:rgba(59,130,246,.07)"><b>'+n.cotizado+' requisición'+(n.cotizado>1?'es':'')+' ya cotizada'+(n.cotizado>1?'s':'')+' por Refacciones</b> — revísela'+(n.cotizado>1?'s':'')+' para autorizar, rechazar o pedir cambios.</div>':'')+
  (V.length?'<div class="tbl" style="margin-top:12px"><table><tr><th>No.</th><th>Fecha</th><th>OT</th><th>Solicitó</th><th>Tiempo</th><th class="num">Total con IVA</th><th>Cotización Ref.</th><th>Estatus</th></tr>'+
   V.map(function(r){var t=OTS.filter(function(x){return x.id===r.trabajo_id})[0];return'<tr class="ck" data-r="'+r.id+'"><td><b>'+esc(r.folio)+'</b></td><td>'+fd(r.creado)+'</td><td>'+(t?'OT '+esc(t.ot)+' <span class="dim">'+esc(t.cliente||'')+'</span>':'—')+'</td><td>'+esc(nom(r.solicitante))+'</td><td>'+esc(tiempoN(r.tiempo))+'</td><td class="num">'+(r.total!=null?mx(r.total*1.16):'—')+'</td><td>'+(r.destino==='compras'?'<span class="dim">Compras</span>':esc(r.ref_cot_numero||'—'))+'</td><td>'+stR(r)+'</td></tr>'}).join('')+'</table></div>':'<div class="empty">No hay requisiciones '+(F==='activas'?'en proceso':'con ese filtro')+'. Use “Nueva requisición” para pedir material a Refacciones.</div>');
 [].forEach.call(box.querySelectorAll('.chip[data-f]'),function(c){c.onclick=function(){paraIng.F=c.dataset.f;paraIng(box,api,h)}});
 box.querySelector('#rqN').onclick=function(){nueva(null,function(){paraIng(box,api,h)})};
 box.onclick=function(e){var tr=e.target.closest('tr[data-r]');if(tr)ver(+tr.dataset.r,'ing',function(){paraIng(box,api,h)})};
}
async function nueva(base,onOk,pre){var FOL=null;await misOts();var P=base?await partidas(base.id):[];if(!P.length)P=[{},{},{}];
 var r0=base||{tiempo:'planeado',trabajo_id:pre&&pre.trabajo_id||null};
 var o=modal('<div class="rq-f"><div class="rq-fh"><h3>REQUISICIÓN DE COMPRA '+(base?'<span class="no">'+esc(base.folio)+'</span>':'<span class="no" id="nqNo"></span><span class="dim" style="font-weight:400" id="nqNoT">· el número sale del archivo que suba</span>')+'</h3><span class="dim" style="font-size:.8rem">F-COM-004 · Versión 002</span></div>'+
  '<div style="padding:12px"><div class="reco" style="margin:0 0 12px"><b>📎 Suba su requisición (foto, Excel o PDF)</b> y el sistema llena todo solo: proveedor, tiempo, OT y partidas. Usted sólo revisa y envía. <label class="btn sm" style="display:inline-flex;width:auto;margin:6px 0 0 6px;cursor:pointer;color:#fff">📎 Subir requisición<input type="file" id="nqF" accept=".xlsx,.xls,.xlsm,.pdf,image/*" style="display:none"></label> <span id="nqFm" style="font-weight:600"></span></div><input type="hidden" id="nqPr" value="'+esc(r0.proveedor_sugerido||'')+'"><div class="two"><div><label>Fecha</label><input class="inp" value="'+fd(hoy())+'" disabled></div><div></div></div>'+
  '<label>¿A quién se la manda?</label><div class="rq-tiempo" id="nqDe">'+[['compras','🛒 Compras (material, herramienta, servicios)'],['refacciones','🔧 Refacciones (sellos y piezas de mostrador)']].map(function(d){var on=(r0.destino||'compras')===d[0];return'<label class="'+(on?'on':'')+'"><input type="radio" name="nqDe" value="'+d[0]+'"'+(on?' checked':'')+'> '+d[1]+'</label>'}).join('')+'</div>'+
  '<label>Tiempo requerido</label><div class="rq-tiempo" id="nqTi">'+TIEMPOS.map(function(t){return'<label class="'+(r0.tiempo===t[0]?'on':'')+'"><input type="radio" name="nqTi" value="'+t[0]+'"'+(r0.tiempo===t[0]?' checked':'')+'> '+t[1]+'</label>'}).join('')+'</div>'+
  '<label>O.T. (para qué trabajo es)</label><select class="inp" id="nqOt"><option value="">— Elija la OT —</option>'+OTS.map(function(t){return'<option value="'+t.id+'"'+(t.id===r0.trabajo_id?' selected':'')+'>OT '+esc(t.ot)+' · '+esc(t.cliente||'')+' · '+esc(t.descripcion||'')+'</option>'}).join('')+'</select>'+
  '<label>Material</label><table class="rq-t" id="nqT"></table><button class="btn ghost sm" id="nqAdd" style="margin-top:6px">+ Partida</button>'+
  '<label>Observaciones / detalles necesarios</label><textarea class="inp" id="nqOb" placeholder="Ej. REP. CIL. CHAPOLL — sellos del émbolo">'+esc(r0.notas||'')+'</textarea>'+
  (base&&base.comentario_ing?'<div class="reco">Cambios que pidió: <b>'+esc(base.comentario_ing)+'</b></div>':'')+'</div></div>'+
  '<div class="acts"><button class="btn ghost" id="nqX">Cancelar</button><button class="btn" id="nqOk">'+(base?'Reenviar':'Enviar requisición')+'</button></div>','900px');
 var q=function(i){return o.querySelector('#'+i)};
 function lee(){P=[].map.call(o.querySelectorAll('#nqT tr[data-i]'),function(tr,i){var p=P[+tr.dataset.i];return Object.assign(p,{cantidad:num(tr.querySelector('[data-k=cantidad]').value)||null,unidad:tr.querySelector('[data-k=unidad]').value.trim(),en_stock:tr.querySelector('[data-k=en_stock]').value===''?null:tr.querySelector('[data-k=en_stock]').value==='si',descripcion:tr.querySelector('[data-k=descripcion]').value.trim(),codigo:tr.querySelector('[data-k=descripcion]').dataset.cod||p.codigo||null})})}
 function pinta(){q('nqT').innerHTML='<tr><th style="width:44px">Part.</th><th style="width:70px" class="n">Cant.</th><th style="width:80px">Unidad</th><th style="width:100px">En stock</th><th>Descripción</th><th style="width:30px"></th></tr>'+
  P.map(function(p,i){return'<tr data-i="'+i+'"><td class="n"><b>'+(i+1)+'</b></td><td><input data-k="cantidad" class="n" inputmode="decimal" value="'+(p.cantidad==null?'':+p.cantidad)+'"></td><td><input data-k="unidad" list="nqU" value="'+esc(p.unidad||'')+'" placeholder="PZA"></td><td><select data-k="en_stock"><option value="">—</option><option value="si"'+(p.en_stock===true?' selected':'')+'>Sí ✓</option><option value="no"'+(p.en_stock===false?' selected':'')+'>No ✕</option></select></td><td><input data-k="descripcion" value="'+esc(p.descripcion||'')+'" placeholder="Escriba clave o descripción; si existe en Refacciones, elíjala"'+(p.codigo?' data-cod="'+esc(p.codigo)+'"':'')+'></td><td><button class="x" data-del="'+i+'">×</button></td></tr>'}).join('')+
  '<datalist id="nqU"><option value="PZA"><option value="JGO"><option value="KIT"><option value="MT"><option value="KG"><option value="LT"></datalist>'}
 function engancha(){[].forEach.call(o.querySelectorAll('#nqT [data-k=descripcion]'),function(inp){if(inp.__a)return;inp.__a=1;inp.addEventListener('input',function(){delete inp.dataset.cod});
  autoProd(inp,function(pr){inp.value=pr.descripcion;inp.dataset.cod=pr.codigo;var tr=inp.closest('tr');var u=tr.querySelector('[data-k=unidad]');if(!u.value&&pr.unidad)u.value=pr.unidad;var es=tr.querySelector('[data-k=en_stock]');if(es&&es.value==='')es.value=(+pr.existencia>0?'si':'no')})})}
 var _p=pinta;pinta=function(){_p();engancha()};
 pinta();
 q('nqF').onchange=async function(){var f=this.files[0];if(!f)return;q('nqFm').textContent='Leyendo…';var R=null;
  try{R=/\.pdf$/i.test(f.name)?await leerReqPdf(f):/^image\//.test(f.type)||/\.(jpe?g|png|heic|webp)$/i.test(f.name)?await leerReqImg(f,function(p){q('nqFm').textContent='Leyendo la foto… '+p+' %'}):await leerReqXls(f)}catch(e){R=null}
  if(!R||!R.partidas.length){q('nqFm').innerHTML='<span style="color:#DC2626">No encontré las partidas en ese archivo. Revise que sea el formato de requisición (PART., CANT, UNIDAD, EN STOCK, DESCRIPCIÓN).</span>';return}
  if(R.proveedor)q('nqPr').value=R.proveedor;FOL=R.folio||null;if(q('nqNo')){q('nqNo').textContent=FOL?'No. '+FOL:'';q('nqNoT').textContent=FOL?'':'· sin número en el archivo: lo pone el sistema'}
  if(R.tiempo){var rb=o.querySelector('input[name=nqTi][value='+R.tiempo+']');if(rb){rb.checked=true;q('nqTi').onchange()}}
  var falta=[];
  if(R.ot){var t=OTS.filter(function(x){return String(x.ot).replace(/\D/g,'')===R.ot})[0];if(t){q('nqOt').value=String(t.id);q('nqOt').dispatchEvent(new Event('change'))}else falta.push('la OT '+R.ot+' no está entre las OT activas: elíjala')}else falta.push('no encontré la OT: elíjala');
  P=R.partidas;pinta();
  // si la descripción coincide con una pieza de Refacciones, se liga su clave
  for(var i=0;i<P.length;i++){try{var rr=await sb.rpc('ref_buscar_productos',{q:P[i].descripcion.slice(0,60)});var L=rr.data||[];if(L.length===1){P[i].codigo=L[0].codigo}}catch(e){}}
  pinta();
  if(R.notas)q('nqOb').value=R.notas;
  q('nqFm').innerHTML='✓ Leí '+(R.folio?'la requisición No. '+esc(R.folio)+': ':'')+P.length+' partida'+(P.length>1?'s':'')+' de “'+esc(f.name)+'”'+(R.proveedor?' · proveedor '+esc(R.proveedor):'')+(R.tiempo?' · '+esc(tiempoN(R.tiempo)):'')+'.'+(falta.length?' <span style="color:#DC2626">Revise: '+falta.join('; ')+'.</span>':' Revise y envíe.')};
 q('nqDe').onchange=function(){[].forEach.call(o.querySelectorAll('#nqDe label'),function(l){l.classList.toggle('on',l.querySelector('input').checked)})};
 q('nqTi').onchange=function(){[].forEach.call(o.querySelectorAll('#nqTi label'),function(l){l.classList.toggle('on',l.querySelector('input').checked)})};
 q('nqAdd').onclick=function(){lee();P.push({});pinta()};
 q('nqT').onclick=function(e){var b=e.target.closest('[data-del]');if(!b)return;lee();P.splice(+b.dataset.del,1);if(!P.length)P.push({});pinta()};
 q('nqX').onclick=function(){o.remove()};
 q('nqOk').onclick=async function(){lee();var V=P.filter(function(p){return p.descripcion});
  if(!V.length)return alert('Escriba al menos una partida con su descripción.');
  if(V.some(function(p){return!p.cantidad}))return alert('Falta la cantidad en alguna partida.');
  var ot=+q('nqOt').value||null;if(!ot)return alert('Elija la OT para la que es el material.');
  var ti=(o.querySelector('input[name=nqTi]:checked')||{}).value||'planeado',dd=TIEMPOS.filter(function(t){return t[0]===ti})[0][2];
  var t=OTS.filter(function(x){return x.id===ot})[0];
  var cab={destino:(o.querySelector('input[name=nqDe]:checked')||{}).value||'compras',proveedor_sugerido:q('nqPr').value.trim()||null,tiempo:ti,fecha_requerida:masDias(dd),trabajo_id:ot,cotizacion_id:t&&t.cotizacion_id||null,notas:q('nqOb').value.trim()||null};
  var btn=this;btn.disabled=true;btn.textContent='Enviando…';var id;
  try{
   if(base){var u=await sb.from('ref_requisiciones').update(Object.assign(cab,{estatus:'pendiente',actualizado:new Date().toISOString()})).eq('id',base.id);if(u.error)throw u.error;id=base.id;
    var d=await sb.from('ref_req_partidas').delete().eq('req_id',id);if(d.error)throw d.error}
   else{if(FOL)cab.folio=FOL;var r=await sb.from('ref_requisiciones').insert(cab).select().single();if(r.error)throw r.error;id=r.data.id}
   var ins=await sb.from('ref_req_partidas').insert(V.map(function(p,i){return{req_id:id,orden:i+1,cantidad:p.cantidad,unidad:p.unidad||null,en_stock:p.en_stock,descripcion:p.descripcion,codigo:p.codigo||null}}));if(ins.error)throw ins.error;
  }catch(e){btn.disabled=false;btn.textContent='Enviar requisición';return err(e)}
  o.remove();onOk&&onOk()}
}
// Lectura del formato de requisición F-COM-004 (Excel o PDF)
function tiempoDe(t){t=txt(t);if(/_+\s*urgente|urgente\s*_|<u>[^<]*urgente/.test(t))return'urgente';if(/_+\s*mediano|mediano\s*_|<u>[^<]*mediano/.test(t))return'mediano';if(/_+\s*planeado|<u>[^<]*planeado/.test(t))return'planeado';return null}
function otDe(t){var m=String(t||'').match(/O\.?\s*T\.?\s*[-#:\s]*?(\d{3,5})/i);return m?m[1]:null}
async function leerReqXls(file){if(!window.XLSX)throw new Error('Falta el lector de Excel');
 var wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellHTML:true,cellStyles:true});var best=null;
 wb.SheetNames.forEach(function(sn){var ws=wb.Sheets[sn];var R=XLSX.utils.sheet_to_json(ws,{header:1,raw:true,defval:null});
  var Hs={};Object.keys(ws).forEach(function(k){if(k[0]!=='!'&&ws[k]&&ws[k].h)Hs[k]=ws[k].h});
  var r=leerReqFilas(R,Hs);if(r&&(!best||r.partidas.length>best.partidas.length))best=r});return best}
function leerReqFilas(R,Hs){var h=-1,C={};
 for(var i=0;i<Math.min(R.length,60);i++){var row=(R[i]||[]).map(txt);var ic=row.findIndex(function(c){return/^cant/.test(c)}),id=row.findIndex(function(c){return/^descrip/.test(c)});if(ic>=0&&id>=0){h=i;C.cant=ic;C.des=id;C.uni=row.findIndex(function(c){return/^unidad/.test(c)});C.st=row.findIndex(function(c){return/stock/.test(c)});break}}
 if(h<0)return null;var out={partidas:[],proveedor:null,tiempo:null,ot:null,notas:null};
 var todo=[];R.forEach(function(r){todo.push((r||[]).filter(function(v){return v!=null&&String(v).trim()!==''}).join(' '))});
 for(var z=0;z<h;z++){var mf=todo[z].match(/requisici[oó]n\s+de\s+compra\s*(?:no\.?|n[°º]\.?|#)?\s*_*\s*(\d{2,7})/i);if(mf){out.folio=mf[1];break}}
 for(var i=0;i<h;i++){var line=todo[i];var m=line.match(/proveedor\s+sugerido\s*:?\s*(.*?)(\s+fecha.*)?$/i);if(m&&m[1]&&!out.proveedor){var pv=m[1].replace(/fecha.*$/i,'').trim();if(pv)out.proveedor=pv}
  if(/planeado/i.test(line)){out.tiempo=tiempoDe(line)}}
 if(!out.tiempo)Object.keys(Hs).forEach(function(k){if(/planeado/i.test(Hs[k]))out.tiempo=out.tiempo||tiempoDe(Hs[k])});
 for(var j=h+1;j<R.length;j++){var r=R[j]||[];var line=txt(todo[j]);if(/^(descuento|subtotal|iva|total)/.test(txt(r[C.des]))||/descuento|observaciones|solicitante/.test(line)&&!r[C.des])break;
  var de=r[C.des],ca=nm(r[C.cant]);if(de==null||String(de).trim()==='')continue;
  if(/^(descuento|iva|total)/.test(txt(de)))break;
  var es=C.st>=0?txt(r[C.st]):'';out.partidas.push({cantidad:ca,unidad:C.uni>=0&&r[C.uni]!=null?String(r[C.uni]).trim().toUpperCase():null,en_stock:/^(si|sí|✓|✔|ok)$/.test(es)?true:/^(no|x|✕|✗|⊗)$/.test(es)?false:null,descripcion:String(de).replace(/\s+/g,' ').trim()})}
 for(var k=h+1;k<R.length;k++){var t2=todo[k];if(!t2)continue;if(!out.ot){var o2=otDe(t2);if(o2){out.ot=o2;out.notas=t2.replace(/observaciones\s*\/?[^:]*:/i,'').replace(/\s+/g,' ').trim()}}
  if(/^o\.?\s*t\.?$/i.test(String((R[k]||[]).filter(Boolean)[0]||'').trim())&&R[k+1]){var nx=todo[k+1];var o3=String(nx).match(/\b(\d{3,5})\b/);if(o3&&!out.ot){out.ot=o3[1];out.notas=nx.replace(o3[1],'').replace(/cliente\s*:?/i,'').replace(/\s+/g,' ').trim()}}}
 if(!out.ot){var tt=todo.join(' ');var m3=tt.match(/O\.?T\.?\s*[-:]?\s*(?:CLIENTE:)?\s*(\d{3,5})/i);if(m3)out.ot=m3[1]}
 return out}
async function leerReqPdf(file){if(!window.pdfjsLib)throw new Error('Falta el lector de PDF');pdfjsLib.GlobalWorkerOptions.workerSrc='/pdfjs/pdf.worker.min.js';
 var doc=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise;var filas=[];
 for(var pg=1;pg<=Math.min(doc.numPages,2);pg++){var c=await(await doc.getPage(pg)).getTextContent();var Y={};c.items.forEach(function(it){var y=Math.round(it.transform[5]/3);(Y[y]=Y[y]||[]).push({x:it.transform[4],s:it.str})});
  Object.keys(Y).map(Number).sort(function(a,b){return b-a}).forEach(function(y){filas.push(Y[y].sort(function(a,b){return a.x-b.x}).map(function(z){return z.s}).filter(function(s){return s.trim()}))})}
 return parseTokens(filas)}
// Filas de texto (de PDF o de foto) → requisición. Orden esperado: PART CANT UNIDAD [STOCK] DESCRIPCIÓN
function parseTokens(filas){
 var R=filas.map(function(f){return f}),h=R.findIndex(function(f){return f.some(function(s){return/^cant/i.test(s.trim())})&&f.some(function(s){return/descrip/i.test(s)})});var out={partidas:[],proveedor:null,tiempo:null,ot:null,notas:null};
 if(h<0){// sin encabezado (lista a mano): cada renglón que empieza con cantidad es una partida
  R.forEach(function(f){var t=f.join(' ').trim();var m=t.match(/^(\d+(?:[.,]\d+)?)\s*(PZA?S?|PZ|PIEZAS?|JGO|JUEGOS?|KIT|KG|MTS?|M|LTS?|L|CAJAS?|ROLLOS?)?\.?\s+(.{4,})$/i);if(m)out.partidas.push({cantidad:nm(m[1].replace(',','.')),unidad:m[2]?m[2].toUpperCase():null,en_stock:null,descripcion:m[3].trim()})});
  var tt0=R.map(function(f){return f.join(' ')}).join(' ');var o0=otDe(tt0);if(o0)out.ot=o0;return out.partidas.length?out:null}
 var todo=R.map(function(f){return f.join(' ')});var mf=todo.join(' ').match(/requisici[oó]n\s+de\s+compra\s*(?:no\.?|n[°º]\.?|#)?\s*_*\s*(\d{2,7})/i);if(mf)out.folio=mf[1];
 for(var i=0;i<h;i++){var m=todo[i].match(/proveedor\s+sugerido\s*:?\s*(.*?)(\s+fecha.*)?$/i);if(m&&m[1].trim())out.proveedor=m[1].trim();if(/planeado/i.test(todo[i]))out.tiempo=tiempoDe(todo[i])}
 for(var j=h+1;j<R.length;j++){var f=R[j];if(!f.length)continue;if(/descuento|^iva|total/i.test(f[0]))break;
  if(!/^\d{1,2}$/.test(f[0]))continue;var rest=f.slice(1);if(rest.length<2)continue;var ca=nm(rest[0]);if(ca==null)continue;var un=rest[1]&&!/\d/.test(rest[1])&&rest[1].length<=5?rest[1].toUpperCase():null;var ini=un?2:1;
  var es=null;if(rest[ini]&&/^(si|sí|no|x|✓|✕)$/i.test(rest[ini])){es=/^(si|sí|✓)$/i.test(rest[ini]);ini++}
  var de=rest.slice(ini).filter(function(s){return!/^\$|^-$/.test(s.trim())&&nm(s)==null}).join(' ').trim();if(de)out.partidas.push({cantidad:ca,unidad:un,en_stock:es,descripcion:de})}
 var tt=todo.join(' ');var o=otDe(tt);if(o)out.ot=o;var mo=tt.match(/O\.?\s*T\.?\s*[-#:\s]*?\d{3,5}\s+([^\n]{0,80}?)\s+(SOLICITANTE|$)/i);if(mo)out.notas=mo[1].trim();return out}
async function cargaScript(u){if(document.querySelector('script[src="'+u+'"]'))return;await new Promise(function(ok,ko){var s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=ko;document.head.appendChild(s)})}
async function leerReqImg(file,avance){await cargaScript('https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js');
 var w=await Tesseract.createWorker('spa',1,{logger:function(m){if(avance&&m.status==='recognizing text')avance(Math.round(m.progress*100))}});
 var r=await w.recognize(file);await w.terminate();
 var filas=(r.data.lines||[]).map(function(l){return l.text.replace(/[|]/g,' ').trim().split(/\s+/).filter(Boolean)}).filter(function(f){return f.length});
 // une palabras sueltas de la descripción: el parser toma todo lo que sigue a cantidad/unidad
 return parseTokens(filas)}
// Vista de la requisición en el formato F-COM-004 (lado: 'ing' o 'ref')
async function ver(id,lado,onCambio){await miembros();await misOts();
 var L=await sb.from('ref_requisiciones').select('*').eq('id',id).single();var r=L.data;if(!r)return;var P=await partidas(id);
 var t=OTS.filter(function(x){return x.id===r.trabajo_id})[0];var ref=lado==='ref';
 var comp=r.destino==='compras';var puedeResp=!comp&&(r.solicitante===me()||esDir()||esPaulin());
 var cotizable=!comp&&ref&&['pendiente','cambios','cotizado'].indexOf(r.estatus)>=0;
 var o=modal('<div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div class="mono">'+(ref?'Refacciones':'Ingeniería')+' · Requisición '+(comp?'a Compras':'a Refacciones')+'</div>'+stR(r)+'</div>'+(comp?lineaCompra(r):'')+
  '<div class="rq-f"><div class="rq-fh"><h3>REQUISICIÓN DE COMPRA <span class="no">'+esc(r.folio)+'</span></h3><span class="dim" style="font-size:.8rem">F-COM-004 · Versión 002</span></div>'+
  '<div class="rq-fr">'+(r.proveedor_sugerido?'<span><b>Proveedor sugerido</b>'+esc(r.proveedor_sugerido)+'</span>':'')+'<span><b>Fecha</b>'+fd(r.creado)+'</span><span><b>Tiempo requerido</b>'+esc(tiempoN(r.tiempo))+(r.fecha_requerida?' · para el '+fd(r.fecha_requerida):'')+'</span></div>'+
  '<div style="overflow:auto"><table class="rq-t" id="vqT" style="border:0"></table></div>'+(cotizable?'<div style="margin:6px 0 2px"><button class="btn ghost sm" id="vqAdd" type="button">+ Agregar partida</button> <span class="dim" style="font-size:.8rem">Para piezas que hacen falta y no pidieron (ej. los respaldos de un O-ring). Tienen que venir en la cotización de CONTPAQi.</span></div>':'')+
  '<div class="rq-fr"><span><b>O.T.</b>'+(t?esc(t.ot):'—')+'</span><span><b>Cliente</b>'+esc(t&&t.cliente||'—')+'</span><span><b>Trabajo</b>'+esc(t&&t.descripcion||'—')+'</span>'+(r.notas?'<span style="flex-basis:100%"><b>Observaciones</b>'+esc(r.notas)+'</span>':'')+'</div>'+
  '<div class="rq-fr"><span><b>Solicitante</b>'+esc(nom(r.solicitante))+'</span><span><b>Autorizó</b>'+(r.autorizo&&(r.estatus==='autorizada')?esc(nom(r.autorizo))+' · '+fd(r.resuelto_en):'—')+'</span><span><b>Cotización de Refacciones</b>'+esc(r.ref_cot_numero||'—')+'</span>'+(r.atiende?'<span><b>Atiende</b>'+esc(r.atiende)+'</span>':'')+'<span><b>O.C. Oleo #</b>'+(puedeResp||ref?'<input class="inp" id="vqOc" style="width:130px;display:inline-block;padding:3px 8px" value="'+esc(r.oc_oleo||'')+'">':esc(r.oc_oleo||'—'))+'</span></div></div>'+
  (r.respuesta?'<div class="reco" style="border-color:rgba(59,130,246,.5);background:rgba(59,130,246,.07)"><b>Refacciones:</b> '+esc(r.respuesta)+'</div>':'')+
  (r.comentario_ing?'<div class="reco"><b>'+(r.estatus==='cambios'?'Cambios que pidió Ingeniería':r.estatus==='rechazada'?'Motivo del rechazo':'Comentario de Ingeniería')+':</b> '+esc(r.comentario_ing)+'</div>':'')+
  (cotizable?'<div style="margin-top:10px"><label>¿Quién atiende?</label><select class="inp" id="vqAt" style="max-width:320px"><option value="">— Elija —</option>'+['Yessy','Karla Xime','Isaura','Jessy Garibay'].map(function(n){return'<option'+(r.atiende===n?' selected':'')+'>'+n+'</option>'}).join('')+'</select></div>':'')+
  (cotizable?'<div class="two" style="margin-top:10px"><div><label>No. de cotización (CONTPAQi)</label><div style="display:flex;gap:8px"><input class="inp" id="vqNo" value="'+esc(r.ref_cot_numero||'')+'" placeholder="Ej. 5182"><button class="btn ghost" id="vqTr" type="button" style="white-space:nowrap">Traer de CONTPAQi</button></div><small class="dim" id="vqTm"></small></div><div><label>Comentario para Ingeniería</label><input class="inp" id="vqRs" value="'+esc(r.respuesta||'')+'" placeholder="Ej. El chevrón llega en 8 días; el O-ring hay en stock"></div></div>':'')+
  '<div class="acts" style="flex-wrap:wrap">'+
   (cotizable?'<button class="btn" id="vqCot">'+(r.estatus==='cotizado'?'Actualizar cotización':'Enviar cotización a Ingeniería')+'</button>':'')+
   (!ref&&puedeResp&&r.estatus==='cotizado'?'<button class="btn" id="vqAu">✓ Autorizar</button><button class="btn ghost" id="vqCa">Pedir cambios</button><button class="btn ghost" id="vqRe">✕ Rechazar</button>':'')+
   (!ref&&r.solicitante===me()&&(comp?r.compra_estatus==='recibida':(r.estatus==='cambios'||r.estatus==='pendiente'))?'<button class="btn'+(r.estatus==='pendiente'?' ghost':'')+'" id="vqEd">'+(r.estatus==='pendiente'?'Corregir':'Corregir y reenviar')+'</button>':'')+
   (!ref&&(puedeResp||comp&&r.solicitante===me()&&r.compra_estatus==='recibida')&&['pendiente','cambios','cotizado'].indexOf(r.estatus)>=0?'<button class="btn ghost" id="vqCn">Cancelar requisición</button>':'')+
   '<button class="btn ghost" id="vqPr">🖨 Imprimir formato</button><button class="btn ghost" id="vqX">Cerrar</button></div>','1000px');
 var q=function(i){return o.querySelector('#'+i)};
 function pinta(){if(comp){var EP={pendiente:'Por pedir',cotizando:'Cotizando',pedida:'Pedida',en_camino:'En camino',recibida:'Recibida',cancelada:'Cancelada'};
   q('vqT').innerHTML='<tr><th style="width:44px">Part.</th><th class="n" style="width:60px">Cant.</th><th style="width:60px">Unidad</th><th>Descripción</th><th style="width:120px">Estado</th><th style="width:110px">Llega aprox.</th></tr>'+P.map(function(p,i){return'<tr><td class="n"><b>'+(i+1)+'</b></td><td class="n">'+(+p.cantidad)+'</td><td>'+esc(p.unidad||'')+'</td><td>'+esc(p.descripcion)+(p.marca?'<div class="rq-rsp">Marca: '+esc(p.marca)+'</div>':'')+'</td><td>'+esc(EP[p.compra_estado||'pendiente']||p.compra_estado)+(p.recibido?' <span class="dim">('+(+p.recibido)+' recibidas)</span>':'')+'</td><td>'+fd(p.fecha_promesa||r.fecha_promesa)+'</td></tr>'}).join('');return}
  var tt=totales(P,r.descuento);var conteo=!ref&&r.estatus==='autorizada'&&puedeResp;
  q('vqT').innerHTML='<tr><th style="width:44px">Part.</th><th class="n" style="width:60px">Cant.</th><th style="width:60px">Unidad</th><th style="width:70px">En stock</th><th>Descripción</th>'+(cotizable?'<th style="width:110px">Código</th><th style="width:130px">¿Hay?</th>':'')+'<th class="n" style="width:'+(cotizable?110:100)+'px">$/Unit.<br><span style="font-weight:400">sin IVA</span></th><th class="n" style="width:110px">Importe</th>'+(r.estatus==='autorizada'?'<th style="width:80px">Conteo<br>✓ / ✕</th>':'')+'</tr>'+
   P.map(function(p,i){var imp=p.precio!=null&&p.disponible!=='no'?(+p.cantidad||0)*(+p.precio):null;
    var rsp=(p.disponible==='no'?'<div class="rq-rsp rq-no">No lo hay'+(p.respuesta?' — '+esc(p.respuesta):'')+'</div>':'')+(p.alternativa?'<div class="rq-rsp rq-alt">Alternativa: <b style="color:inherit">'+esc(p.alternativa)+'</b>'+(p.respuesta&&p.disponible!=='no'?' — '+esc(p.respuesta):'')+'</div>':'')+(p.respuesta&&!p.alternativa&&p.disponible!=='no'?'<div class="rq-rsp"><b>Refacciones:</b> '+esc(p.respuesta)+'</div>':'')+(p.disponible==='parcial'?'<div class="rq-rsp rq-alt">Sólo parte</div>':'');
    var nueva=cotizable&&!p.id;return'<tr data-i="'+i+'"><td class="n"><b>'+(i+1)+'</b>'+(nueva?'<div><a href="#" data-quita="'+i+'" title="Quitar" style="color:#f87171;text-decoration:none">✕</a></div>':'')+'</td><td class="n">'+(nueva?'<input data-k="cantidad" class="n" inputmode="decimal" value="'+(p.cantidad==null?'':+p.cantidad)+'" style="width:52px">':(+p.cantidad))+'</td><td>'+esc(p.unidad||'')+'</td><td>'+(cotizable?'<select data-k="en_stock"><option value="">—</option><option value="true"'+(p.en_stock===true?' selected':'')+'>Sí</option><option value="false"'+(p.en_stock===false?' selected':'')+'>No</option></select>':p.en_stock===true?'✓':p.en_stock===false?'✕':'')+'</td>'+
     '<td>'+(p.codigo&&!cotizable?'<span class="dim">'+esc(p.codigo)+'</span> ':'')+(nueva?'<input data-k="descripcion" placeholder="Descripción de la pieza" value="'+esc(p.descripcion||'')+'">':esc(p.descripcion))+(p.agregada||nueva?'<div class="rq-rsp rq-alt">➕ Agregada por Refacciones</div>':'')+(cotizable?'<input data-k="alternativa" placeholder="Alternativa (si no hay la que piden)" value="'+esc(p.alternativa||'')+'" style="margin-top:4px"><input data-k="respuesta" placeholder="Comentario de esta partida" value="'+esc(p.respuesta||'')+'" style="margin-top:4px">':rsp)+'</td>'+
     (cotizable?'<td><input data-k="codigo" value="'+esc(p.codigo||'')+'" placeholder="Clave"></td><td><select data-k="disponible">'+[['si','Sí, la que piden'],['alternativa','Alternativa'],['parcial','Sólo parte'],['no','No hay']].map(function(d){return'<option value="'+d[0]+'"'+((p.disponible||'si')===d[0]?' selected':'')+'>'+d[1]+'</option>'}).join('')+'</select></td><td><input data-k="precio" class="n" inputmode="decimal" value="'+(p.precio==null?'':+p.precio)+'" placeholder="0.00"></td>':'<td class="n">'+(p.precio!=null?mx(+p.precio):'$ —')+'</td>')+
     '<td class="n">'+(imp!=null?mx(imp):'$ —')+'</td>'+(r.estatus==='autorizada'?'<td>'+(conteo?'<span class="rq-ok" data-p="'+p.id+'"><b class="si'+(p.conteo==='ok'?' on':'')+'" data-v="ok">✓</b><b class="no'+(p.conteo==='mal'?' on':'')+'" data-v="mal">✕</b></span>':p.conteo==='ok'?'✓':p.conteo==='mal'?'✕':'')+'</td>':'')+'</tr>'}).join('')+
   '<tr><td colspan="'+(cotizable?7:5)+'" style="border:0"></td><td class="n">Subtotal</td><td class="n">'+mx(tt.sub)+'</td>'+(r.estatus==='autorizada'?'<td style="border:0"></td>':'')+'</tr>'+
   (tt.desc?'<tr><td colspan="'+(cotizable?7:5)+'" style="border:0"></td><td class="n">Descuento</td><td class="n">−'+mx(tt.desc)+'</td></tr>':'')+
   '<tr><td colspan="'+(cotizable?7:5)+'" style="border:0"></td><td class="n">IVA 16 %</td><td class="n">'+mx(tt.iva)+'</td></tr>'+
   '<tr class="tot"><td colspan="'+(cotizable?7:5)+'" style="border:0;background:none"></td><td class="n">Total con IVA</td><td class="n">'+mx(tt.tot)+'</td></tr>'}
 function lee(){[].forEach.call(o.querySelectorAll('#vqT tr[data-i]'),function(tr){var p=P[+tr.dataset.i];['alternativa','respuesta','codigo','disponible','descripcion'].forEach(function(k){var e=tr.querySelector('[data-k='+k+']');if(e)p[k]=e.value.trim()||null});var ca=tr.querySelector('[data-k=cantidad]');if(ca)p.cantidad=ca.value.trim()===''?null:num(ca.value);var pr=tr.querySelector('[data-k=precio]');if(pr)p.precio=pr.value.trim()===''?null:num(pr.value);var es=tr.querySelector('[data-k=en_stock]');if(es&&es.tagName==='SELECT')p.en_stock=es.value===''?null:es.value==='true'})}
 // Trae la cotización de CONTPAQi y llena código y precio de cada partida
 async function traerCQ(auto){if(!q('vqNo'))return;var nu=q('vqNo').value.trim(),m=q('vqTm');if(!nu){if(!auto)m.textContent='Escriba el número de cotización.';return}
  m.textContent='Buscando en CONTPAQi…';var x=await sb.rpc('ref_cot_desde_cq',{num:nu});var c=x.data;
  if(x.error||!c||c.no_encontrada){m.textContent='La cotización '+nu+' todavía no aparece en CONTPAQi'+(c&&c.ultima?' (la última que llegó es la '+c.ultima.folio+')':'')+'.';return}
  lee();var C=(c.partidas||[]).map(function(z){return{codigo:z.codigo||'',descripcion:z.descripcion||'',cantidad:+z.cantidad||0,precio:Math.round(Number(z.precio)*100)/100,usada:false}});
  var pal=function(t){return String(t||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^A-Z0-9]+/).filter(function(w){return w.length>1})};
  var parecido=function(a,b){var A2=pal(a),B=pal(b);if(!A2.length||!B.length)return 0;var n=A2.filter(function(w){return B.indexOf(w)>=0}).length;return n/Math.max(A2.length,B.length)};
  var llenas=0;
  P.forEach(function(p,i){var z=null;
   if(p.codigo)z=C.filter(function(y){return!y.usada&&y.codigo.toUpperCase()===String(p.codigo).trim().toUpperCase()})[0];
   if(!z){var best=null,bs=0.34;C.forEach(function(y){if(y.usada)return;var sc=parecido(p.descripcion,y.descripcion);if(sc>bs){bs=sc;best=y}});z=best}
   if(!z&&C.length===P.length&&!C[i].usada)z=C[i];
   if(z){z.usada=true;p.codigo=z.codigo;p.precio=z.precio;if(!p.disponible||p.disponible==='no')p.disponible='si';llenas++}});
  var sobran=C.filter(function(y){return!y.usada});
  sobran.forEach(function(y){P.push({id:null,agregada:true,cantidad:y.cantidad,unidad:'PZA',descripcion:y.descripcion,codigo:y.codigo,precio:y.precio,disponible:'si',respuesta:'Agregada por Refacciones'})});
  pinta();
  m.innerHTML='✓ CONTPAQi: '+llenas+' de '+P.length+' partida(s) con precio'+(sobran.length?' · <b>Se agregaron '+sobran.length+' pieza(s) que trae la cotización:</b> '+sobran.map(function(y){return esc(y.codigo+' '+y.descripcion)}).join('; ')+'. Si alguna era alternativa de otra partida, quítela con ✕ y póngala en esa partida.':'')+(llenas<P.length?' · Revise las que quedaron sin precio.':'')+(c.cancelado?' · <b>cancelada en CONTPAQi</b>':'')}
 if(q('vqTr')){q('vqTr').onclick=function(){traerCQ(false)};q('vqNo').addEventListener('change',function(){if(!P.some(function(p){return p.precio!=null&&p.precio!==''}))traerCQ(true)})}
 var _pv=pinta;pinta=function(){_pv();if(!cotizable)return;[].forEach.call(o.querySelectorAll('#vqT [data-k=codigo]'),function(inp){autoProd(inp,function(pr){var tr=inp.closest('tr');inp.value=pr.codigo;var de=tr.querySelector('[data-k=descripcion]');if(de&&!de.value)de.value=pr.descripcion||'';var pp=tr.querySelector('[data-k=precio]');
   if(pr.precio!=null){pp.placeholder='lista '+(+pr.precio).toFixed(2);var h=tr.querySelector('.rq-lp');if(!h){h=document.createElement('div');h.className='rq-rsp rq-lp';pp.parentNode.appendChild(h)}h.innerHTML='Lista CONTPAQi: <b>'+mx(+pr.precio)+'</b> <a href="#" data-usa="'+(+pr.precio)+'">usar</a>'}
   var es=tr.querySelector('[data-k=en_stock]');if(es&&es.value==='')es.value=+pr.existencia>0?'true':'false';lee()})})};
 pinta();
 o.addEventListener('click',function(e){var a=e.target.closest('[data-usa]');if(!a)return;e.preventDefault();var pp=a.closest('td').querySelector('[data-k=precio]');pp.value=a.dataset.usa;pp.dispatchEvent(new Event('change',{bubbles:true}))});
 if(cotizable)q('vqT').addEventListener('change',function(){lee();pinta()});
 q('vqX').onclick=function(){o.remove()};
 q('vqPr').onclick=function(){imprimir(r,P,t)};
 if(q('vqOc'))q('vqOc').onchange=async function(){var x=await sb.rpc('ref_req_oc',{rid:r.id,oc:this.value});if(x.error)err(x.error)};
 q('vqT').addEventListener('click',async function(e){var b=e.target.closest('.rq-ok b');if(!b)return;var pid=+b.parentNode.dataset.p,p=P.filter(function(x){return x.id===pid})[0];var v=p.conteo===b.dataset.v?'':b.dataset.v;
  var x=await sb.rpc('ref_req_conteo',{pid:pid,valor:v});if(x.error)return err(x.error);p.conteo=v||null;pinta()});
 if(q('vqAdd'))q('vqAdd').onclick=function(){lee();P.push({id:null,agregada:true,cantidad:1,unidad:'PZA',descripcion:'',codigo:null,precio:null,disponible:'si',respuesta:'Agregada por Refacciones'});pinta()};
 o.addEventListener('click',function(e){var a=e.target.closest('[data-quita]');if(!a)return;e.preventDefault();lee();var i=+a.dataset.quita;if(P[i]&&!P[i].id){P.splice(i,1);pinta()}});
 if(q('vqCot'))q('vqCot').onclick=async function(){lee();
  if(P.some(function(p){return!p.id&&!p.descripcion&&!p.codigo}))return alert('Hay una partida agregada sin descripción ni clave. Llénela o quítela con ✕.');
  if(P.some(function(p){return p.disponible!=='no'&&(p.precio==null)}))return alert('Ponga el precio unitario sin IVA de cada partida (o márquela como “No hay”).');
  if(P.some(function(p){return p.disponible==='alternativa'&&!p.alternativa}))return alert('Escriba cuál es la alternativa en las partidas marcadas como “Alternativa”.');
  if(!q('vqAt').value)return alert('Elija quién atiende.');
  var btn=this;btn.disabled=true;
  var x=await sb.rpc('ref_req_cotizar',{rid:r.id,numero:q('vqNo').value,respuesta:q('vqRs').value,atiende:q('vqAt').value,partidas:P.map(function(p){return{id:p.id||null,cantidad:p.cantidad,unidad:p.unidad||'PZA',descripcion:p.descripcion,precio:p.precio,disponible:p.disponible||'si',alternativa:p.alternativa,respuesta:p.respuesta,codigo:p.codigo,en_stock:p.en_stock==null?'':String(p.en_stock)}})});
  if(x.error){btn.disabled=false;return err(x.error)}o.remove();onCambio&&onCambio()};
 function responde(acc,pide){return async function(){var c='';if(pide){c=prompt(acc==='cambios'?'¿Qué cambios necesita? (Refacciones lo verá)':'¿Por qué se rechaza?');if(c==null)return;if(!c.trim())return alert('Escriba el motivo.')}
  else if(acc==='autorizada'&&!confirm('¿Autorizar la requisición '+r.folio+' por '+mx(totales(P,r.descuento).tot)+' con IVA? El material se agrega a los costos reales de la OT.'))return;
  else if(acc==='cancelada'&&!confirm('¿Cancelar la requisición '+r.folio+'?'))return;
  var x=await sb.rpc('ref_req_responder',{rid:r.id,accion:acc,comentario:c});if(x.error)return err(x.error);o.remove();onCambio&&onCambio()}}
 if(q('vqAu'))q('vqAu').onclick=responde('autorizada');
 if(q('vqCa'))q('vqCa').onclick=responde('cambios',true);
 if(q('vqRe'))q('vqRe').onclick=responde('rechazada',true);
 if(q('vqCn'))q('vqCn').onclick=responde('cancelada');
 if(q('vqEd'))q('vqEd').onclick=function(){o.remove();nueva(r,onCambio)};
}
function imprimir(r,P,t){var tt=totales(P,r.descuento);var w=window.open('','_blank');if(!w)return alert('Permita ventanas emergentes para imprimir.');
 var filas=P.slice();while(filas.length<10)filas.push(null);
 w.document.write('<!doctype html><html><head><meta charset="utf-8"><title>Requisición '+esc(r.folio)+'</title><style>body{font-family:Calibri,Arial,sans-serif;margin:20px;color:#000}table{width:100%;border-collapse:collapse}td,th{border:1px solid #000;padding:5px 6px;font-size:12px}th{background:#eee}.h td{border:1px solid #000}.r{text-align:right}.c{text-align:center}h1{font-size:18px;margin:0;text-align:center}.no{color:#c00}.sm{font-size:11px}@media print{button{display:none}}</style></head><body>'+
  '<table class="h"><tr><td rowspan="3" style="width:28%"><b style="font-size:15px">Oleo Hidráulica Especializada de Irapuato</b><br><span class="sm">www.capricornioirapuato.com</span></td><td rowspan="3"><h1>REQUISICIÓN DE COMPRA NO. <span class="no">'+esc(r.folio)+'</span></h1></td><td class="c"><b>F-COM-004</b></td></tr><tr><td class="c"><b>Versión 002</b></td></tr><tr><td class="c">04-01-21</td></tr></table>'+
  '<table style="margin-top:8px"><tr><td style="border:0"><b>PROVEEDOR SUGERIDO:</b> '+esc(r.proveedor_sugerido||'')+'</td><td style="border:0" class="r"><b>FECHA:</b> '+fd(r.creado)+'</td></tr></table>'+
  '<table style="border:2px solid #000"><tr><td style="border:0"><b>TIEMPO REQUERIDO:</b> '+TIEMPOS.map(function(x){return(r.tiempo===x[0]?'<b><u>'+x[1].toUpperCase()+'</u></b>':x[1].toUpperCase())}).join(' / ')+'</td></tr></table>'+
  '<table><tr><th>PART.</th><th>CANT</th><th>UNIDAD</th><th>EN STOCK</th><th>DESCRIPCIÓN</th><th>$/UNIT.</th><th>IMPORTE</th><th>CONTEO ✓/✕</th></tr>'+
  filas.map(function(p,i){return'<tr><td class="c"><b>'+(i+1)+'</b></td><td class="c">'+(p?+p.cantidad:'')+'</td><td class="c">'+esc(p&&p.unidad||'')+'</td><td class="c">'+(p?(p.en_stock===true?'✓':p.en_stock===false?'✕':''):'')+'</td><td>'+(p?esc(p.alternativa?p.alternativa+' (alternativa de: '+p.descripcion+')':p.descripcion):'')+'</td><td class="r">'+(p&&p.precio!=null?mx(+p.precio):'$ -')+'</td><td class="r">'+(p&&p.precio!=null&&p.disponible!=='no'?mx(p.cantidad*p.precio):'$ -')+'</td><td class="c">'+(p?(p.conteo==='ok'?'✓':p.conteo==='mal'?'✕':''):'')+'</td></tr>'}).join('')+
  '<tr><td colspan="5" rowspan="3" style="vertical-align:top" class="sm"><b>OBSERVACIONES / PARA QUÉ TRABAJO ES:</b><br>'+(t?'OT-'+esc(t.ot)+' '+esc(t.cliente||'')+' '+esc(t.descripcion||''):'')+(r.notas?'<br>'+esc(r.notas):'')+(r.ref_cot_numero?'<br>Cotización Refacciones: '+esc(r.ref_cot_numero):'')+'</td><td>SUBTOTAL</td><td class="r">'+mx(tt.sub)+'</td><td rowspan="3"></td></tr><tr><td>IVA</td><td class="r">'+mx(tt.iva)+'</td></tr><tr><td><b>Total:</b></td><td class="r"><b>'+mx(tt.tot)+'</b></td></tr></table>'+
  '<table style="margin-top:30px"><tr><td style="border:0;width:50%" class="c"><b>SOLICITANTE:</b><br><br>'+esc(nom(r.solicitante))+'<br>______________________<br><b>NOMBRE Y FIRMA</b></td><td style="border:0" class="c"><b>AUTORIZÓ:</b><br><br>'+(r.estatus==='autorizada'?esc(nom(r.autorizo))+' · '+fd(r.resuelto_en):'')+'<br>______________________<br><b>NOMBRE Y FIRMA</b></td></tr></table>'+
  '<table style="margin-top:14px"><tr><td class="c sm">Av. Las Águilas #824, Col. San Miguelito, Irapuato, Gto. C.P. 36644 · Teléfonos (462) 623 6101 y 623 7635 · R.F.C. OEI040917-5H4</td></tr><tr><td><b>O.C OLEO OC. #</b> '+esc(r.oc_oleo||'')+'</td></tr></table>'+
  '<p><button onclick="print()">Imprimir</button></p></body></html>');w.document.close()}

// --- Lado Refacciones ---
async function paraRef(box,api){ini(api);await miembros();await misOts();
 var L=(await cargaReqs()).filter(function(r){return(r.destino||'refacciones')==='refacciones'});var F=paraRef.F||'porcotizar';
 var porc=L.filter(function(r){return r.estatus==='pendiente'||r.estatus==='cambios'});
 var V=F==='porcotizar'?porc:F==='cotizado'?L.filter(function(r){return r.estatus==='cotizado'}):F==='autorizada'?L.filter(function(r){return r.estatus==='autorizada'}):L;
 box.innerHTML='<p class="dim" style="margin:-4px 0 12px">Requisiciones de material que pide Ingeniería. Cotice cada partida (precio sin IVA), diga si hay, o proponga una alternativa; ponga el número de cotización de CONTPAQi y envíela. El ingeniero la autoriza, la rechaza o pide cambios.</p>'+
  '<div class="tool">'+[['porcotizar','Por cotizar',porc.length],['cotizado','Esperando a Ingeniería'],['autorizada','Autorizadas'],['todas','Todas',L.length]].map(function(f){return'<button class="chip'+(F===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+(f[2]!=null?'<b>'+f[2]+'</b>':'')+'</button>'}).join('')+'</div>'+
  (V.length?'<div class="tbl" style="margin-top:12px"><table><tr><th>No.</th><th>Llegó</th><th>Para el</th><th>Tiempo</th><th>OT</th><th>Solicitó</th><th>Proveedor sug.</th><th class="num">Total con IVA</th><th>Estatus</th></tr>'+
   V.map(function(r){var t=OTS.filter(function(x){return x.id===r.trabajo_id})[0],tarde=r.fecha_requerida&&r.fecha_requerida<hoy()&&['pendiente','cambios'].indexOf(r.estatus)>=0;return'<tr class="ck" data-r="'+r.id+'"><td><b>'+esc(r.folio)+'</b></td><td>'+fd(r.creado)+'</td><td'+(tarde?' style="color:#DC2626;font-weight:700"':'')+'>'+fd(r.fecha_requerida)+'</td><td>'+esc(tiempoN(r.tiempo))+'</td><td>'+(t?'OT '+esc(t.ot):'—')+'</td><td>'+esc(nom(r.solicitante))+'</td><td>'+esc(r.proveedor_sugerido||'—')+'</td><td class="num">'+(r.total!=null?mx(r.total*1.16):'—')+'</td><td>'+st(r.estatus)+'</td></tr>'}).join('')+'</table></div>':'<div class="empty">No hay requisiciones '+(F==='porcotizar'?'por cotizar':'con ese filtro')+'.</div>');
 [].forEach.call(box.querySelectorAll('.chip[data-f]'),function(c){c.onclick=function(){paraRef.F=c.dataset.f;paraRef(box,api)}});
 box.onclick=function(e){var tr=e.target.closest('tr[data-r]');if(tr)ver(+tr.dataset.r,'ref',function(){paraRef(box,api)})};
}
async function pendRef(api){ini(api);var r=await sb.from('ref_requisiciones').select('id,estatus');return(r.data||[]).filter(function(x){return x.estatus==='pendiente'||x.estatus==='cambios'}).length}
async function pendIng(api){ini(api);var r=await sb.from('ref_requisiciones').select('id,estatus,solicitante');return(r.data||[]).filter(function(x){return x.estatus==='cotizado'&&(x.solicitante===api.me().user_id||api.esDir()||/^paulin/i.test(api.me().nombre||''))}).length}

window.REQ={ini:ini,compartir:compartir,compartidaCon:compartidaCon,pickerHTML:pickerHTML,pickerLlenar:pickerLlenar,pickerLeer:pickerLeer,pickerGuardar:pickerGuardar,
 compartidasConmigo:compartidasConmigo,costeo:costeo,paraIng:paraIng,paraRef:paraRef,nueva:nueva,ver:ver,pendRef:pendRef,pendIng:pendIng};
})();
