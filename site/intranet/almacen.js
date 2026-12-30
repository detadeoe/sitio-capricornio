// Almacén: catálogo de herramienta, entregas a trabajadores (con firma) y regresos.
(function(){
var A,sb,esc,$,TAB='herr',H=[],Q='',NOM={};
var css=document.createElement('style');css.textContent=
'.al-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:0 0 16px}.al-k div{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px}.al-k p{margin:0;color:var(--tx3);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;font-weight:700}.al-k h3{margin:6px 0 0;font-size:1.4rem}'+
'.al-b{display:inline-block;border-radius:999px;padding:3px 10px;font-size:.74rem;font-weight:700;white-space:nowrap}.al-b.g{background:rgba(22,163,74,.16);color:#16A34A}.al-b.a{background:rgba(202,138,4,.16);color:#CA8A04}.al-b.r{background:rgba(220,38,38,.16);color:#DC2626}.al-b.n{background:rgba(120,120,120,.18);color:var(--tx2)}'+
'.al-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px}.al-f label{display:flex;flex-direction:column;gap:4px;font-size:.78rem;color:var(--tx3)}.al-f label.w{grid-column:1/-1}'+
'.al-drop{border:2px dashed var(--line);border-radius:16px;padding:18px;text-align:center;color:var(--tx2);cursor:pointer;margin:0 0 14px}.al-drop.on{border-color:#FF7900;background:rgba(255,121,0,.06)}'+
'.al-firma{width:100%;height:180px;background:#fff;border-radius:12px;border:1px solid var(--line);touch-action:none;display:block}'+
'.al-l{display:grid;gap:10px}.al-c{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;display:flex;gap:12px;justify-content:space-between;align-items:center;flex-wrap:wrap;cursor:pointer}.al-c:hover{border-color:rgba(255,121,0,.5)}.al-c.viejo{border-color:rgba(220,38,38,.6);background:rgba(220,38,38,.06)}'+
'.al-pick{display:flex;gap:8px;align-items:center;margin:4px 0}.al-pick .inp{flex:1}.al-sug{max-height:220px;overflow:auto;border:1px solid var(--line);border-radius:12px;margin-top:4px}.al-sug div{padding:8px 10px;cursor:pointer;border-bottom:1px solid var(--line)}.al-sug div:hover{background:rgba(255,121,0,.08)}';
document.head.appendChild(css);
var EST=['Nuevo','Bueno','Dañado','Baja'],UNI=['pieza','litro','galón','kilo','metro','rollo','caja','par','juego'];
function un(h,q){var u=h&&h.unidad||'pieza';if(u==='pieza')return Number(q)===1?'pieza':'piezas';return u}
function esCons(h){return /^consumible/i.test(h&&h.tipo||'')}
function money(n){return n==null||n===''?'—':'$'+Number(n).toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})}
function fh(d){return new Date(d).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function dias(d){return Math.floor((Date.now()-new Date(d))/864e5)}
function modal(h,w){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl" style="max-width:'+(w||'760px')+'">'+h+'</div>';document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-x]'))o.remove()});return o}
function disp(h){if(h.estado==='Baja')return['n','Baja'];if(Number(h.stock)<=0)return['r','Agotado'];if(Number(h.stock)<=Number(h.minimo||1))return['a','Stock bajo'];return['g','Disponible']}
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()}
async function cargaH(){var r=await sb.from('alm_herr').select('*').order('clave');if(r.error)throw r.error;H=r.data||[]}

async function render(api){A=api;sb=api.sb;esc=api.esc;$=api.$;
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Almacén</h2></div></div><div class="tabs" id="alT"></div><div id="alB"><div class="empty">Cargando…</div></div>';
 try{var m=await sb.from('intra_miembros').select('user_id,nombre');(m.data||[]).forEach(function(x){if(x.user_id)NOM[x.user_id]=x.nombre})}catch(e){}
 try{await cargaH()}catch(e){$('alB').innerHTML='<div class="empty">'+esc(e.message)+'</div>';return}
 tabs();
}
function tabs(){var T=[['herr','Herramienta'],['ent','Entrega de herramienta'],['reg','Regreso de herramienta'],['con','Consumibles entregados']];
 $('alT').innerHTML=T.map(function(t){return'<div class="tab'+(TAB===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('');
 $('alT').onclick=function(e){var t=e.target.closest('[data-t]');if(t){TAB=t.dataset.t;tabs()}};
 if(TAB==='herr')return catalogo();if(TAB==='ent')return entrega();if(TAB==='con')return consumos();return regreso();
}

// ---------------- HERRAMIENTA ----------------
function catalogo(){
 var act=H.filter(function(h){return h.estado!=='Baja'}),ago=act.filter(function(h){return Number(h.stock)<=0}).length,baj=act.filter(function(h){return Number(h.stock)>0&&Number(h.stock)<=Number(h.minimo||1)}).length;
 $('alB').innerHTML='<div class="al-k"><div><p>Herramientas</p><h3>'+act.length+'</h3></div><div><p>Stock bajo</p><h3 style="color:'+(baj?'#CA8A04':'inherit')+'">'+baj+'</h3></div><div><p>Agotadas</p><h3 style="color:'+(ago?'#DC2626':'inherit')+'">'+ago+'</h3></div><div><p>Valor del almacén</p><h3>'+money(act.reduce(function(s,h){return s+Number(h.stock||0)*Number(h.precio||0)},0))+'</h3></div></div>'+
  '<div class="al-drop" id="alD">📄 Suelte aquí un Excel para dar de alta herramienta (o toque para elegirlo)<div class="dim" style="margin-top:4px">Columnas: Nombre, Tipo, Bodega, Stock, Estado, Precio (y Unidad, opcional: pieza, litro, kilo…). La clave se genera sola.</div><input type="file" id="alX" accept=".xlsx,.xls,.csv" style="display:none"></div>'+
  '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px"><input class="inp" id="alQ" placeholder="Buscar por clave, nombre o tipo…" style="flex:1;min-width:220px" value="'+esc(Q)+'"><button class="btn" id="alN">+ Nueva herramienta</button></div><div id="alL"></div>';
 var d=$('alD'),x=$('alX');d.onclick=function(){x.click()};x.onchange=function(){if(this.files[0])excel(this.files[0])};
 d.ondragover=function(e){e.preventDefault();d.classList.add('on')};d.ondragleave=function(){d.classList.remove('on')};d.ondrop=function(e){e.preventDefault();d.classList.remove('on');if(e.dataTransfer.files[0])excel(e.dataTransfer.files[0])};
 $('alQ').oninput=function(){Q=this.value;lista()};$('alN').onclick=function(){editar(null)};lista();
}
function lista(){var q=norm(Q),L=H.filter(function(h){return!q||norm(h.clave+' '+h.nombre+' '+h.tipo).indexOf(q)>=0});
 if(!H.length){$('alL').innerHTML='<div class="empty">Todavía no hay herramienta dada de alta. Agréguela con "+ Nueva herramienta" o suelte un Excel.</div>';return}
 $('alL').innerHTML='<div class="tbl"><table><tr><th>Clave</th><th>Nombre</th><th>Tipo</th><th>Bodega</th><th class="num">Stock</th><th>Estado</th><th class="num">Precio</th><th>Disponibilidad</th><th></th></tr>'+
  L.map(function(h){var s=disp(h);return'<tr><td><b>'+esc(h.clave)+'</b></td><td>'+esc(h.nombre)+'</td><td>'+esc(h.tipo||'')+'</td><td>'+esc(h.bodega||'—')+'</td><td class="num">'+Number(h.stock)+' <span class="dim">'+un(h,h.stock)+'</span></td><td>'+esc(h.estado)+'</td><td class="num">'+money(h.precio)+'</td><td><span class="al-b '+s[0]+'">'+s[1]+'</span></td><td><button class="btn ghost sm" data-e="'+h.id+'">Editar</button></td></tr>'}).join('')+'</table></div>';
 $('alL').onclick=function(e){var b=e.target.closest('[data-e]');if(b)editar(H.filter(function(h){return h.id==b.dataset.e})[0])};
}
function editar(h){var n=!h;h=h||{tipo:'',estado:'Nuevo',stock:null,minimo:1};
 var o=modal('<h3 style="margin:0 0 14px">'+(n?'Nueva herramienta':'Editar '+esc(h.clave))+'</h3>'+(n?'<p class="dim" style="margin:-8px 0 12px">La clave (HER-0001, HER-0002…) se genera sola al guardar.</p>':'')+'<div class="al-f">'+
  '<label class="w">Nombre *<input class="inp" id="eN" value="'+esc(h.nombre||'')+'"></label>'+
  '<label>Tipo *<select class="inp" id="eT"><option value=""'+((h.tipo||'')?'':' selected')+' disabled>— Seleccione —</option>'+(['Herramienta','Consumible'].concat(h.tipo&&!/^(herramienta|consumible)$/i.test(h.tipo)?[esc(h.tipo)]:[])).map(function(t){return'<option'+((h.tipo||'')===t?' selected':'')+'>'+t+'</option>'}).join('')+'</select></label>'+
  '<label>Bodega *<select class="inp" id="eB"><option value=""'+(String(h.bodega||'')?'':' selected')+' disabled>— Seleccione —</option>'+['1','2','3'].concat(h.bodega&&['1','2','3'].indexOf(String(h.bodega))<0?[esc(h.bodega)]:[]).map(function(t){return'<option'+(String(h.bodega||'')===t?' selected':'')+'>'+t+'</option>'}).join('')+'</select></label>'+
  '<label>Se controla por<select class="inp" id="eU">'+UNI.map(function(u){return'<option'+((h.unidad||'pieza')===u?' selected':'')+'>'+u+'</option>'}).join('')+'</select><span class="dim">Ej. una garrafa de 10 L: elija "litro" y ponga stock 10. Así al entregar 1 litro quedan 9.</span></label>'+
  '<label>Stock * (en la unidad elegida)<input class="inp" id="eS" type="number" min="0" step="any" placeholder="Cantidad" value="'+(h.stock!=null?h.stock:'')+'"></label>'+
  '<label>Avisar "stock bajo" cuando queden<input class="inp" id="eM" type="number" min="0" step="any" value="'+(h.minimo!=null?h.minimo:1)+'"></label>'+
  '<label>Estado<select class="inp" id="eE">'+EST.map(function(s){return'<option'+(h.estado===s?' selected':'')+'>'+s+'</option>'}).join('')+'</select></label>'+
  '<label>Precio / valor (sin IVA, por unidad)<input class="inp" id="eP" type="number" min="0" step="any" value="'+(h.precio!=null?h.precio:'')+'"></label>'+
  '<label class="w">Notas<textarea class="inp" id="eNo" rows="2">'+esc(h.notas||'')+'</textarea></label></div>'+
  '<div style="display:flex;gap:8px;justify-content:space-between;margin-top:16px">'+(n||h.estado==='Baja'?'<span></span>':'<button class="btn ghost sm" id="eBaja" style="color:#DC2626">Dar de baja</button>')+'<div style="display:flex;gap:8px"><button class="btn ghost sm" data-x>Cancelar</button><button class="btn sm" id="eOk">Guardar</button></div></div>');
 var v=function(id){return o.querySelector('#'+id).value.trim()};
 o.querySelector('#eOk').onclick=async function(){if(!v('eN'))return alert('Escriba el nombre.');if(!v('eT'))return alert('Seleccione el tipo: Herramienta o Consumible.');if(!v('eB'))return alert('Seleccione la bodega: 1, 2 o 3.');if(v('eS')===''||isNaN(Number(v('eS')))||Number(v('eS'))<0)return alert('Ponga la cantidad en stock.');this.disabled=true;
  var row={nombre:v('eN'),tipo:v('eT'),bodega:v('eB'),stock:Number(v('eS')),minimo:Number(v('eM')||0),estado:v('eE'),unidad:v('eU')||'pieza',precio:v('eP')===''?null:Number(v('eP')),notas:v('eNo')||null,actualizado:new Date().toISOString()};
  var r=n?await sb.from('alm_herr').insert(row).select('clave').single():await sb.from('alm_herr').update(row).eq('id',h.id);
  if(r.error){this.disabled=false;return alert(r.error.message)}A.log(n?'alm_alta':'alm_editar',row.nombre);o.remove();await cargaH();catalogo();if(n&&r.data)alert('Se dio de alta con la clave '+r.data.clave)};
 var bb=o.querySelector('#eBaja');if(bb)bb.onclick=async function(){if(!confirm('¿Dar de baja '+h.clave+' · '+h.nombre+'? Ya no se podrá entregar.'))return;var r=await sb.from('alm_herr').update({estado:'Baja',actualizado:new Date().toISOString()}).eq('id',h.id);if(r.error)return alert(r.error.message);A.log('alm_baja',h.clave);o.remove();await cargaH();catalogo()};
}
async function excel(f){
 try{var wb=XLSX.read(await f.arrayBuffer(),{type:'array'}),ws=wb.Sheets[wb.SheetNames[0]],R=XLSX.utils.sheet_to_json(ws,{defval:''});}catch(e){return alert('No pude leer el archivo: '+e.message)}
 var col=function(r,ks){var k=Object.keys(r).filter(function(x){return ks.indexOf(norm(x))>=0})[0];return k?r[k]:''};
 var est=function(s){s=norm(s);return s.indexOf('nuev')===0?'Nuevo':s.indexOf('buen')===0?'Bueno':s.indexOf('dan')===0?'Dañado':s.indexOf('baja')===0?'Baja':'Nuevo'};
 var num=function(x){var n=parseFloat(String(x).replace(/[$,\s]/g,''));return isNaN(n)?null:n};
 var F=R.map(function(r){return{nombre:String(col(r,['nombre','nombre de la herramienta','herramienta','descripcion'])).trim(),tipo:String(col(r,['tipo','tipo de herramienta'])).trim()||'Herramienta',bodega:String(col(r,['bodega','numero de bodega','no. bodega','no bodega'])).trim(),stock:num(col(r,['stock','cantidad','piezas']))||0,unidad:String(col(r,['unidad','unidad de medida'])).trim().toLowerCase()||'pieza',estado:est(col(r,['estado'])),precio:num(col(r,['precio','valor','precio o valor']))}}).filter(function(x){return x.nombre});
 if(!F.length)return alert('El Excel no trae la columna "Nombre" o viene vacío. Debe traer: Nombre, Tipo, Bodega, Stock, Estado, Precio.');
 F.forEach(function(x){var ex=H.filter(function(h){return h.estado!=='Baja'&&norm(h.nombre)===norm(x.nombre)&&norm(h.bodega)===norm(x.bodega)})[0];x.ex=ex||null;x.sumar=!!ex});
 var o=modal('<h3 style="margin:0 0 6px">Vista previa del Excel</h3><p class="dim" style="margin:0 0 12px">'+F.length+' renglones leídos de "'+esc(f.name)+'". Revise antes de guardar. Las que ya existen (mismo nombre y bodega) se marcan: puede sumarles el stock en lugar de duplicarlas.</p>'+
  '<div class="tbl" style="max-height:55vh;overflow:auto"><table><tr><th>#</th><th>Nombre</th><th>Tipo</th><th>Bodega</th><th class="num">Stock</th><th>Estado</th><th class="num">Precio</th><th>Qué hacer</th></tr>'+
  F.map(function(x,i){return'<tr><td>'+(i+1)+'</td><td>'+esc(x.nombre)+'</td><td>'+esc(x.tipo)+'</td><td>'+esc(x.bodega||'—')+'</td><td class="num">'+x.stock+'</td><td>'+x.estado+'</td><td class="num">'+money(x.precio)+'</td><td>'+(x.ex?'<select class="inp" data-i="'+i+'" style="min-width:210px"><option value="s">Sumar stock a '+esc(x.ex.clave)+' (hoy '+Number(x.ex.stock)+')</option><option value="n">Dar de alta como nueva</option><option value="o">No importar</option></select>':'<select class="inp" data-i="'+i+'"><option value="n">Nueva (clave automática)</option><option value="o">No importar</option></select>')+'</td></tr>'}).join('')+'</table></div>'+
  '<div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px"><button class="btn ghost sm" data-x>Cancelar</button><button class="btn sm" id="xOk">Guardar</button></div>','1000px');
 o.querySelector('#xOk').onclick=async function(){var env=[];o.querySelectorAll('[data-i]').forEach(function(s){var x=F[s.dataset.i];if(s.value==='o')return;env.push(s.value==='s'?{sumar_a:x.ex.id,stock:x.stock}:{nombre:x.nombre,tipo:x.tipo,bodega:x.bodega,stock:x.stock,unidad:x.unidad,estado:x.estado,precio:x.precio})});
  if(!env.length)return o.remove();this.disabled=true;this.textContent='Guardando…';var r=await sb.rpc('alm_importar',{filas:env});
  if(r.error){this.disabled=false;this.textContent='Guardar';return alert(r.error.message)}A.log('alm_excel',f.name);o.remove();await cargaH();catalogo();alert('Listo: '+r.data.nuevas+' nuevas y '+r.data.sumadas+' con stock sumado.')};
}

// ---------------- ENTREGA ----------------
var ENT=null;
async function entrega(){
 ENT={trab:null,items:[],firma:false};var T=[],AU=[],OT=[];
 $('alB').innerHTML='<div class="empty">Cargando trabajadores…</div>';
 try{var a=await sb.rpc('alm_trabajadores'),b=await sb.rpc('alm_autorizan'),c=await sb.rpc('alm_ots');T=a.data||[];AU=b.data||[];OT=c.data||[]}catch(e){}
 $('alB').innerHTML='<div class="reco"><h3 style="margin:0 0 10px">1. ¿Quién recibe?</h3><input class="inp" id="eqT" placeholder="Buscar trabajador por nombre o número…"><div id="eqTs"></div><div id="eqTsel" style="margin-top:6px"></div></div>'+
  '<div class="reco"><h3 style="margin:0 0 10px">2. ¿Qué herramienta se lleva?</h3><input class="inp" id="eqH" placeholder="Buscar por clave o nombre…"><div id="eqHs"></div><div id="eqHl" style="margin-top:8px"></div></div>'+
  '<div class="reco"><h3 style="margin:0 0 10px">3. ¿Quién autoriza?</h3><div class="al-f"><label>Ingeniero que autoriza *<select class="inp" id="eqA"><option value="">Elija…</option>'+AU.map(function(u){return'<option value="'+u.user_id+'">'+esc(u.nombre)+(u.depto!=='ingenieria'?' (Dirección)':'')+'</option>'}).join('')+'</select></label>'+
  '<label>Proyecto u OT (opcional)<select class="inp" id="eqO"><option value="">Sin OT</option>'+OT.map(function(t){return'<option value="'+t.id+'" data-ot="'+esc(t.ot)+'">OT '+esc(t.ot)+' · '+esc(t.descripcion||'')+'</option>'}).join('')+'</select></label>'+
  '<label class="w">Notas (opcional)<input class="inp" id="eqN"></label></div></div>'+
  '<div class="reco"><h3 style="margin:0 0 10px">4. Firma del trabajador *</h3><canvas class="al-firma" id="eqF"></canvas><div style="display:flex;justify-content:space-between;margin-top:6px"><span class="dim">Firme con el dedo o lápiz.</span><button class="btn ghost sm" id="eqFb">Borrar firma</button></div></div>'+
  '<div class="reco"><h3 style="margin:0 0 10px">5. Foto de evidencia (opcional)</h3><input class="inp" type="file" id="eqP" accept="image/*" capture="environment"></div>'+
  '<div style="display:flex;justify-content:flex-end"><button class="btn" id="eqOk">Registrar entrega</button></div><p class="dim" style="text-align:right">Se guarda con fecha, hora y quién entregó. El stock se descuenta solo.</p>';
 // trabajador
 $('eqT').oninput=function(){var q=norm(this.value),L=q.length<2?[]:T.filter(function(t){return norm(t.nombre+' '+t.num).indexOf(q)>=0}).slice(0,12);
  $('eqTs').innerHTML=L.length?'<div class="al-sug">'+L.map(function(t){return'<div data-t="'+t.id+'"><b>'+esc(t.nombre)+'</b> <span class="dim">#'+esc(t.num||'')+' · '+esc(t.puesto||'')+'</span></div>'}).join('')+'</div>':(q.length>=2?'<div class="dim" style="margin-top:4px">No está en el personal de RH.</div>':'')};
 $('eqTs').onclick=function(e){var d=e.target.closest('[data-t]');if(!d)return;ENT.trab=T.filter(function(t){return t.id==d.dataset.t})[0];$('eqTs').innerHTML='';$('eqT').value='';
  $('eqTsel').innerHTML='<span class="al-b g">✓ '+esc(ENT.trab.nombre)+' · #'+esc(ENT.trab.num||'')+'</span>'};
 // herramienta
 $('eqH').oninput=function(){var q=norm(this.value),L=q.length<1?[]:H.filter(function(h){return h.estado!=='Baja'&&norm(h.clave+' '+h.nombre).indexOf(q)>=0}).slice(0,12);
  $('eqHs').innerHTML=L.length?'<div class="al-sug">'+L.map(function(h){var s=disp(h);return'<div data-h="'+h.id+'"><b>'+esc(h.clave)+'</b> '+esc(h.nombre)+' <span class="al-b '+s[0]+'">'+Number(h.stock)+' '+un(h,h.stock)+' disponibles</span>'+(esCons(h)?' <span class="dim">consumible</span>':'')+'</div>'}).join('')+'</div>':''};
 $('eqHs').onclick=function(e){var d=e.target.closest('[data-h]');if(!d)return;var h=H.filter(function(x){return x.id==d.dataset.h})[0];if(Number(h.stock)<=0)return alert(h.clave+' está agotada.');
  if(!ENT.items.some(function(i){return i.h.id===h.id}))ENT.items.push({h:h,q:1});$('eqHs').innerHTML='';$('eqH').value='';pItems()};
 function pItems(){$('eqHl').innerHTML=ENT.items.length?ENT.items.map(function(i,k){return'<div class="al-pick"><span style="flex:2"><b>'+esc(i.h.clave)+'</b> '+esc(i.h.nombre)+' <span class="dim">(hay '+Number(i.h.stock)+' '+un(i.h,i.h.stock)+(esCons(i.h)?' · consumible, no se regresa':'')+')</span></span><input class="inp" type="number" min="0" step="any" max="'+Number(i.h.stock)+'" value="'+i.q+'" data-q="'+k+'" style="max-width:90px"><span class="dim" style="min-width:52px">'+un(i.h,2)+'</span><button class="btn ghost sm" data-r="'+k+'">Quitar</button></div>'}).join(''):'<div class="dim">Todavía no agrega herramienta.</div>'}
 $('eqHl').oninput=function(e){var i=e.target.closest('[data-q]');if(i)ENT.items[i.dataset.q].q=Number(i.value)};
 $('eqHl').onclick=function(e){var b=e.target.closest('[data-r]');if(b){ENT.items.splice(+b.dataset.r,1);pItems()}};pItems();
 // firma
 var cv=$('eqF'),cx=cv.getContext('2d');function tam(){var r=cv.getBoundingClientRect(),k=window.devicePixelRatio||1;cv.width=r.width*k;cv.height=r.height*k;cx.scale(k,k);cx.lineWidth=2.4;cx.lineCap='round';cx.strokeStyle='#111'}tam();
 var dib=false;function pt(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
 cv.onpointerdown=function(e){dib=true;cv.setPointerCapture(e.pointerId);var p=pt(e);cx.beginPath();cx.moveTo(p[0],p[1])};
 cv.onpointermove=function(e){if(!dib)return;var p=pt(e);cx.lineTo(p[0],p[1]);cx.stroke();ENT.firma=true};
 cv.onpointerup=cv.onpointercancel=function(){dib=false};
 $('eqFb').onclick=function(){cx.clearRect(0,0,cv.width,cv.height);ENT.firma=false};
 // guardar
 $('eqOk').onclick=async function(){
  if(!ENT.trab)return alert('Elija quién recibe.');if(!ENT.items.length)return alert('Agregue la herramienta que se lleva.');
  for(var i=0;i<ENT.items.length;i++){var it=ENT.items[i];if(!(it.q>0))return alert('Ponga la cantidad de '+it.h.clave+'.');if(it.q>Number(it.h.stock))return alert('No hay suficiente '+it.h.clave+': hay '+Number(it.h.stock)+' '+un(it.h,it.h.stock)+'.')}
  if(!$('eqA').value)return alert('Elija quién autoriza.');if(!ENT.firma)return alert('Falta la firma del trabajador.');
  var b=this;b.disabled=true;b.textContent='Guardando…';
  try{var d=new Date(),base='almacen/'+d.getFullYear()+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+Date.now();
   var fb=await new Promise(function(r){cv.toBlob(r,'image/png')});var u1=await sb.storage.from('intranet').upload(base+'-firma.png',fb,{contentType:'image/png'});if(u1.error)throw u1.error;
   var foto=null,pf=$('eqP').files[0];if(pf){var u2=await sb.storage.from('intranet').upload(base+'-foto.jpg',await reduce(pf),{contentType:'image/jpeg'});if(u2.error)throw u2.error;foto=base+'-foto.jpg'}
   var so=$('eqO'),op=so.options[so.selectedIndex];
   var r=await sb.rpc('alm_entregar',{d:{personal_id:ENT.trab.id,trabajador:ENT.trab.nombre,num:ENT.trab.num,autoriza:$('eqA').value,ot:so.value?op.dataset.ot:null,trabajo_id:so.value||null,firma:base+'-firma.png',foto:foto,notas:$('eqN').value.trim()||null,items:ENT.items.map(function(i){return{herr_id:i.h.id,cantidad:i.q}})}});
   if(r.error)throw r.error;A.log('alm_entrega',r.data+' '+ENT.trab.nombre);await cargaH();alert('Entrega registrada: '+r.data);TAB=ENT.items.every(function(i){return esCons(i.h)})?'con':'reg';tabs()}catch(e){b.disabled=false;b.textContent='Registrar entrega';alert(e.message||e)}};
}
function reduce(f){return new Promise(function(res){var img=new Image(),u=URL.createObjectURL(f);img.onload=function(){var k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b||f)},'image/jpeg',.82)};img.onerror=function(){res(f)};img.src=u})}

// ---------------- REGRESO ----------------
async function regreso(){
 $('alB').innerHTML='<div class="empty">Cargando…</div>';
 var e=await sb.from('alm_entregas').select('*,alm_entrega_items(*)').order('creado',{ascending:true}).limit(1000);
 if(e.error){$('alB').innerHTML='<div class="empty">'+esc(e.error.message)+'</div>';return}
 var E=e.data||[],P={};
 E.forEach(function(x){var pend=(x.alm_entrega_items||[]).filter(function(i){return!i.es_consumo&&Number(i.devuelto)<Number(i.cantidad)});if(!pend.length)return;var k=x.personal_id||x.trabajador;
  P[k]=P[k]||{nombre:x.trabajador,num:x.num_empleado,items:[],desde:x.creado};pend.forEach(function(i){i._e=x;P[k].items.push(i)});if(x.creado<P[k].desde)P[k].desde=x.creado});
 var L=Object.keys(P).map(function(k){return P[k]}).sort(function(a,b){return a.desde<b.desde?-1:1});
 var hist=E.slice().reverse().slice(0,40);
 $('alB').innerHTML='<div class="al-k"><div><p>Trabajadores con herramienta afuera</p><h3>'+L.length+'</h3></div><div><p>Más de 7 días</p><h3 style="color:#DC2626">'+L.filter(function(p){return dias(p.desde)>7}).length+'</h3></div><div><p>Piezas afuera</p><h3>'+L.reduce(function(s,p){return s+p.items.reduce(function(t,i){return t+Number(i.cantidad)-Number(i.devuelto)},0)},0)+'</h3></div></div>'+
  (L.length?'<p class="dim" style="margin:0 0 10px">De los más antiguos a los más recientes. En rojo: más de 7 días sin regresar.</p><div class="al-l">'+L.map(function(p,k){var d=dias(p.desde);
   return'<div class="al-c'+(d>7?' viejo':'')+'" data-p="'+k+'"><div><b>'+esc(p.nombre)+'</b> <span class="dim">#'+esc(p.num||'')+'</span><div class="dim">'+p.items.length+' herramienta'+(p.items.length>1?'s':'')+' pendiente'+(p.items.length>1?'s':'')+' · desde '+fh(p.desde)+'</div></div><span class="al-b '+(d>7?'r':d>2?'a':'g')+'">'+(d<1?'hoy':d+' día'+(d>1?'s':''))+'</span></div>'}).join('')+'</div>':'<div class="empty">Nadie tiene herramienta afuera.</div>')+
  '<h3 style="margin:24px 0 8px">Historial de entregas</h3><p class="dim" style="margin:-4px 0 8px">Los consumibles no se regresan: se ven en la pestaña "Consumibles entregados".</p>'+(hist.length?'<div class="tbl"><table><tr><th>Folio</th><th>Fecha</th><th>Trabajador</th><th>Herramienta</th><th>Autorizó</th><th>OT</th><th>Entregó</th><th></th></tr>'+hist.map(function(x){var it=x.alm_entrega_items||[],todo=it.every(function(i){return i.es_consumo||Number(i.devuelto)>=Number(i.cantidad)});
   return'<tr><td><b>'+esc(x.folio)+'</b></td><td>'+fh(x.creado)+'</td><td>'+esc(x.trabajador)+'</td><td>'+it.map(function(i){return esc(i.clave)+' ×'+Number(i.cantidad)+(i.unidad&&i.unidad!=='pieza'?' '+esc(i.unidad):'')+(i.es_consumo?' <span class="dim">(consumo)</span>':'')}).join(', ')+'</td><td>'+esc(x.autoriza_nombre||'')+'</td><td>'+esc(x.ot||'—')+'</td><td>'+esc(NOM[x.entregado_por]||'')+'</td><td><span class="al-b '+(todo?'g':'a')+'">'+(todo?(it.every(function(i){return i.es_consumo})?'Consumo':'Regresó todo'):'Pendiente')+'</span> <button class="btn ghost sm" data-v="'+x.id+'">Ver</button></td></tr>'}).join('')+'</table></div>':'<div class="dim">Sin entregas todavía.</div>');
 $('alB').onclick=function(ev){var c=ev.target.closest('[data-p]');if(c)return regTrab(L[c.dataset.p]);var v=ev.target.closest('[data-v]');if(v)verEnt(E.filter(function(x){return x.id==v.dataset.v})[0])};
}
function regTrab(p){
 var o=modal('<h3 style="margin:0 0 4px">Regreso de herramienta · '+esc(p.nombre)+'</h3><p class="dim" style="margin:0 0 12px">Marque lo que regresa. Si regresa menos piezas de las que se llevó, cambie la cantidad.</p>'+
  '<div class="tbl"><table><tr><th></th><th>Herramienta</th><th>Entrega</th><th class="num">Afuera</th><th class="num">Regresa</th></tr>'+p.items.map(function(i,k){var f=Number(i.cantidad)-Number(i.devuelto);
   return'<tr><td><input type="checkbox" data-k="'+k+'"></td><td><b>'+esc(i.clave)+'</b> '+esc(i.nombre)+'</td><td>'+esc(i._e.folio)+' · '+fh(i._e.creado)+(dias(i._e.creado)>7?' <span class="al-b r">'+dias(i._e.creado)+' días</span>':'')+'</td><td class="num">'+f+'</td><td class="num"><input class="inp" type="number" min="0" step="any" max="'+f+'" value="'+f+'" data-c="'+k+'" style="width:80px;text-align:right"></td></tr>'}).join('')+'</table></div>'+
  '<div style="display:flex;gap:8px;justify-content:space-between;margin-top:14px"><button class="btn ghost sm" id="rT">Marcar todo</button><div style="display:flex;gap:8px"><button class="btn ghost sm" data-x>Cancelar</button><button class="btn sm" id="rOk">Registrar regreso</button></div></div>','820px');
 o.querySelector('#rT').onclick=function(){o.querySelectorAll('[data-k]').forEach(function(c){c.checked=true})};
 o.querySelector('#rOk').onclick=async function(){var env=[];o.querySelectorAll('[data-k]').forEach(function(c){if(!c.checked)return;var k=c.dataset.k,q=Number(o.querySelector('[data-c="'+k+'"]').value);if(q>0)env.push({id:p.items[k].id,cantidad:q})});
  if(!env.length)return alert('Marque lo que regresa.');this.disabled=true;var r=await sb.rpc('alm_regresar',{items:env});if(r.error){this.disabled=false;return alert(r.error.message)}
  A.log('alm_regreso',p.nombre);o.remove();await cargaH();regreso()};
}
async function verEnt(x){var it=x.alm_entrega_items||[];
 var o=modal('<h3 style="margin:0 0 10px">Entrega '+esc(x.folio)+'</h3><div style="display:grid;grid-template-columns:140px 1fr;gap:6px 12px;font-size:.9rem"><div class="dim">Fecha y hora</div><div>'+fh(x.creado)+'</div><div class="dim">Recibió</div><div>'+esc(x.trabajador)+' #'+esc(x.num_empleado||'')+'</div><div class="dim">Autorizó</div><div>'+esc(x.autoriza_nombre||'')+'</div><div class="dim">OT</div><div>'+esc(x.ot||'—')+'</div><div class="dim">Entregó</div><div>'+esc(NOM[x.entregado_por]||'')+'</div>'+(x.notas?'<div class="dim">Notas</div><div>'+esc(x.notas)+'</div>':'')+'</div>'+
  '<div class="tbl" style="margin-top:10px"><table><tr><th>Herramienta</th><th class="num">Se llevó</th><th class="num">Regresó</th><th>Regreso</th></tr>'+it.map(function(i){return'<tr><td><b>'+esc(i.clave)+'</b> '+esc(i.nombre)+'</td><td class="num">'+Number(i.cantidad)+(i.unidad&&i.unidad!=='pieza'?' '+esc(i.unidad):'')+'</td><td class="num">'+(i.es_consumo?'—':Number(i.devuelto))+'</td><td>'+(i.es_consumo?'Consumible (no se regresa)':i.devuelto_en?fh(i.devuelto_en)+(NOM[i.recibido_por]?' · '+esc(NOM[i.recibido_por]):''):'—')+'</td></tr>'}).join('')+'</table></div>'+
  '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:12px" id="vImg"><span class="dim">Cargando firma…</span></div><div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="btn ghost sm" data-x>Cerrar</button></div>');
 var h=[];for(var k of [['Firma',x.firma],['Foto',x.foto]]){if(!k[1])continue;var s=await sb.storage.from('intranet').createSignedUrl(k[1],600);if(s.data)h.push('<div><div class="dim">'+k[0]+'</div><a href="'+s.data.signedUrl+'" target="_blank"><img src="'+s.data.signedUrl+'" style="max-width:280px;max-height:180px;border-radius:10px;background:#fff;border:1px solid var(--line)"></a></div>')}
 o.querySelector('#vImg').innerHTML=h.join('')||'<span class="dim">Sin imágenes.</span>';
}
// ---------------- CONSUMIBLES ENTREGADOS ----------------
var CQ='';
async function consumos(){
 $('alB').innerHTML='<div class="empty">Cargando…</div>';
 var r=await sb.from('alm_entrega_items').select('*,alm_entregas(folio,creado,trabajador,num_empleado,autoriza_nombre,ot,entregado_por)').eq('es_consumo',true).order('id',{ascending:false}).limit(2000);
 if(r.error){$('alB').innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';return}
 var L=(r.data||[]).filter(function(i){return i.alm_entregas});
 var mes=new Date();mes.setDate(1);mes.setHours(0,0,0,0);var LM=L.filter(function(i){return new Date(i.alm_entregas.creado)>=mes});
 var porT={};LM.forEach(function(i){var k=i.alm_entregas.trabajador;porT[k]=(porT[k]||0)+1});var top=Object.keys(porT).sort(function(a,b){return porT[b]-porT[a]})[0];
 $('alB').innerHTML='<p class="dim" style="margin:0 0 12px">Los consumibles (lijas, líquidos, aceites, pastillas…) se gastan y no se regresan: aquí queda el registro de quién se llevó qué, cuándo y para qué OT. No aparecen en "Regreso de herramienta".</p>'+
  '<div class="al-k"><div><p>Entregas de consumibles este mes</p><h3>'+LM.length+'</h3></div><div><p>Valor entregado este mes</p><h3>'+money(LM.reduce(function(s,i){var h=H.filter(function(x){return x.id===i.herr_id})[0];return s+Number(i.cantidad)*Number(h&&h.precio||0)},0))+'</h3></div><div><p>Quién más se ha llevado este mes</p><h3 style="font-size:1rem">'+(top?esc(top)+' ('+porT[top]+')':'—')+'</h3></div></div>'+
  '<input class="inp" id="cnQ" placeholder="Buscar por trabajador, consumible, clave u OT…" value="'+esc(CQ)+'" style="margin:0 0 12px"><div id="cnL"></div>';
 function pinta(){var q=norm(CQ),F=L.filter(function(i){var e=i.alm_entregas;return!q||norm([e.trabajador,i.nombre,i.clave,e.ot,e.folio].join(' ')).indexOf(q)>=0});
  $('cnL').innerHTML=F.length?'<div class="tbl"><table><tr><th>Fecha</th><th>Folio</th><th>Trabajador</th><th>Consumible</th><th class="num">Cantidad</th><th>Autorizó</th><th>OT</th><th>Entregó</th></tr>'+F.map(function(i){var e=i.alm_entregas;
   return'<tr><td>'+fh(e.creado)+'</td><td>'+esc(e.folio)+'</td><td>'+esc(e.trabajador)+'</td><td><b>'+esc(i.clave)+'</b> '+esc(i.nombre)+'</td><td class="num">'+Number(i.cantidad)+' '+esc(i.unidad&&i.unidad!=='pieza'?i.unidad:(Number(i.cantidad)===1?'pieza':'piezas'))+'</td><td>'+esc(e.autoriza_nombre||'')+'</td><td>'+esc(e.ot||'—')+'</td><td>'+esc(NOM[e.entregado_por]||'')+'</td></tr>'}).join('')+'</table></div>':'<div class="empty">'+(L.length?'Nada coincide.':'Todavía no se han entregado consumibles.')+'</div>'}
 $('cnQ').oninput=function(){CQ=this.value;pinta()};pinta();
}
window.ALMACEN={render:render};
})();
