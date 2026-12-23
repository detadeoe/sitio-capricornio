// Caseta: registro de todo lo que entra y sale de la planta (entregas de OT terminadas, material, visitas…)
(function(){
var A,sb,esc,$,TAB='pend',Q={t:'',q:''},PEND=[],MOVS=[],NOM={};
var css=document.createElement('style');css.textContent=
'.cs-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;margin:0 0 16px}.cs-k div{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px}.cs-k p{margin:0;color:var(--tx3);font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;font-weight:700}.cs-k h3{margin:6px 0 0;font-size:1.4rem}'+
'.cs-l{display:grid;gap:10px}.cs-c{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px;display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap}.cs-c.ck{cursor:pointer}.cs-c.ck:hover{border-color:rgba(255,121,0,.5)}'+
'.cs-c h3{margin:0 0 4px;font-size:1rem}.cs-c p{margin:2px 0;color:var(--tx2);font-size:.85rem}'+
'.cs-b{display:inline-block;border-radius:999px;padding:3px 10px;font-size:.74rem;font-weight:700;white-space:nowrap}.cs-b.ent{background:rgba(37,99,235,.18);color:#60A5FA}.cs-b.sal{background:rgba(255,121,0,.16);color:#FF7900}.cs-b.r{background:rgba(220,38,38,.16);color:#DC2626}.cs-b.a{background:rgba(202,138,4,.16);color:#CA8A04}.cs-b.g{background:rgba(22,163,74,.16);color:#16A34A}'+
'.cs-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}.cs-f label{display:flex;flex-direction:column;gap:4px;font-size:.78rem;color:var(--tx3)}.cs-f label.w{grid-column:1/-1}'+
'.cs-ph{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.cs-ph img{width:96px;height:96px;object-fit:cover;border-radius:10px;border:1px solid var(--line);cursor:pointer}'+
'.cs-big{display:flex;gap:10px;flex-wrap:wrap;margin:0 0 16px}.cs-big .btn{padding:14px 20px;font-size:1rem}';
document.head.appendChild(css);
var CAT={trabajo:'Trabajo / pieza de cliente',material:'Material de proveedor',refacciones:'Refacciones',visita:'Visita',herramienta:'Herramienta / equipo',otro:'Otro'};
function fh(d){if(!d)return'—';return new Date(d).toLocaleString('es-MX',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})}
function diasDesde(d){return Math.floor((Date.now()-new Date(d))/864e5)}
function err(e){alert((e&&e.message)||e)}
function modal(h,w){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl" style="max-width:'+(w||'720px')+'">'+h+'</div>';document.body.appendChild(o);o.addEventListener('click',function(e){if(e.target===o||e.target.closest('[data-x]'))o.remove()});return o}
function v(o,id){var e=o.querySelector('#'+id);return e?e.value.trim():''}

// fotos: se reducen en el teléfono antes de subir (máx. 1600 px)
function reduce(f){return new Promise(function(res){if(!/^image\//.test(f.type))return res(f);var img=new Image(),u=URL.createObjectURL(f);img.onload=function(){var k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b||f)},'image/jpeg',.82)};img.onerror=function(){URL.revokeObjectURL(u);res(f)};img.src=u})}
async function subeFotos(files){var out=[],d=new Date(),base='caseta/'+d.getFullYear()+'/'+String(d.getMonth()+1).padStart(2,'0')+'/';
 for(var i=0;i<files.length;i++){var b=await reduce(files[i]);var esImg=/^image\//.test(b.type||files[i].type);var ruta=base+Date.now()+'-'+i+(esImg?'.jpg':'-'+files[i].name.replace(/[^\w.\-]/g,'_'));
  var r=await sb.storage.from('intranet').upload(ruta,b,{contentType:esImg?'image/jpeg':(files[i].type||'application/octet-stream')});if(r.error)throw r.error;out.push(ruta)}
 return out}
function campoFotos(){return'<label class="w">Fotos / evidencias<input class="inp" type="file" id="cF" accept="image/*,application/pdf" multiple><span class="dim">Puede tomar la foto con la cámara del teléfono. Varias a la vez.</span></label>'}

async function carga(){
 var a=await sb.from('caseta_movs').select('*').eq('estado','pendiente').order('solicitado_en');
 var b=await sb.from('caseta_movs').select('*').neq('estado','pendiente').order('fecha',{ascending:false}).limit(500);
 if(a.error)throw a.error;if(b.error)throw b.error;PEND=a.data||[];MOVS=(b.data||[]).filter(function(m){return m.estado==='hecho'});
}
async function render(api){A=api;sb=api.sb;esc=api.esc;$=api.$;
 try{var m=await sb.from('intra_miembros').select('user_id,nombre');(m.data||[]).forEach(function(x){if(x.user_id)NOM[x.user_id]=x.nombre})}catch(e){}
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Caseta</h2></div></div><p style="color:var(--tx2);margin:-10px 0 18px">Registro de todo lo que entra y sale de la planta. La fecha y hora se guardan solas al registrar.</p>'+
  '<div class="cs-big"><button class="btn" id="cE">⬇ Registrar entrada</button><button class="btn ghost" id="cS">⬆ Registrar salida</button></div><div id="cK"></div><div class="tabs" id="cT"></div><div id="cB"><div class="empty">Cargando…</div></div>';
 $('cE').onclick=function(){forma('entrada')};$('cS').onclick=function(){forma('salida')};
 try{await carga()}catch(e){$('cB').innerHTML='<div class="empty">'+esc(e.message)+'</div>';return}
 pinta();
}
function pinta(){
 var hoyS=new Date().toDateString(),hoyM=MOVS.filter(function(m){return new Date(m.fecha).toDateString()===hoyS});
 var viejos=PEND.filter(function(p){return diasDesde(p.solicitado_en)>7}).length;
 $('cK').innerHTML='<div class="cs-k"><div><p>Trabajos por entregar</p><h3>'+PEND.length+'</h3></div><div><p>Más de 7 días en planta</p><h3 style="color:'+(viejos?'#DC2626':'inherit')+'">'+viejos+'</h3></div><div><p>Entradas hoy</p><h3>'+hoyM.filter(function(m){return m.tipo==='entrada'}).length+'</h3></div><div><p>Salidas hoy</p><h3>'+hoyM.filter(function(m){return m.tipo==='salida'}).length+'</h3></div></div>';
 var T=[['pend','Trabajos terminados por entregar ('+PEND.length+')'],['bit','Bitácora de entradas y salidas']];
 $('cT').innerHTML=T.map(function(t){return'<div class="tab'+(TAB===t[0]?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('');
 $('cT').onclick=function(e){var t=e.target.closest('[data-t]');if(t){TAB=t.dataset.t;pinta()}};
 if(TAB==='pend')return pend();bit();
}
function pend(){
 if(!PEND.length){$('cB').innerHTML='<div class="empty">No hay trabajos terminados esperando salida. Cuando Ingeniería marque una OT como <b>Terminado</b>, aparecerá aquí.</div>';return}
 $('cB').innerHTML='<p class="dim" style="margin:0 0 10px">Ingeniería ya los terminó. Cuando el cliente pase por ellos, toque <b>Entregar</b> y registre a quién se le entrega. Los que llevan más días aparecen primero.</p><div class="cs-l">'+PEND.map(function(p){var d=diasDesde(p.solicitado_en);
  return'<div class="cs-c"><div style="flex:1;min-width:220px"><h3>OT '+esc(p.ot||'—')+' · '+esc(p.cliente||'')+'</h3><p>'+esc(p.descripcion||'')+'</p><p class="dim">Terminada '+fh(p.solicitado_en)+(p.solicitado_por&&NOM[p.solicitado_por]?' por '+esc(NOM[p.solicitado_por]):'')+'</p></div>'+
  '<div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end"><span class="cs-b '+(d>7?'r':d>2?'a':'g')+'">En planta '+(d<1?'desde hoy':d+' día'+(d===1?'':'s'))+'</span><button class="btn sm" data-e="'+p.id+'">Entregar</button></div></div>'}).join('')+'</div>';
 $('cB').onclick=function(e){var b=e.target.closest('[data-e]');if(b)entregar(PEND.filter(function(p){return p.id==b.dataset.e})[0])};
}
function entregar(p){
 var o=modal('<h3 style="margin:0 0 4px">Entregar OT '+esc(p.ot||'')+'</h3><p class="dim" style="margin:0 0 14px">'+esc(p.cliente||'')+' · '+esc(p.descripcion||'')+'</p><div class="cs-f">'+
  '<label>¿A quién se entrega? *<input class="inp" id="cP" placeholder="Nombre de quien recoge"></label><label>Teléfono<input class="inp" id="cTel" type="tel"></label>'+
  '<label>Vehículo<input class="inp" id="cV" placeholder="Ej. camioneta blanca"></label><label>Placas<input class="inp" id="cPl"></label>'+
  '<label class="w">Notas<textarea class="inp" id="cN" rows="2" placeholder="Ej. se llevó el cilindro y la caja de sellos"></textarea></label>'+campoFotos()+
  '</div><p class="dim" style="margin:12px 0 0">Se guardará la fecha y hora exacta de salida: '+fh(new Date())+'.</p><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px"><button class="btn ghost sm" data-x>Cancelar</button><button class="btn sm" id="cOk">Registrar salida</button></div>');
 o.querySelector('#cOk').onclick=async function(){var b=this;if(!v(o,'cP'))return alert('Escriba a quién se entrega.');b.disabled=true;b.textContent='Guardando…';
  try{var f=await subeFotos(o.querySelector('#cF').files);var r=await sb.rpc('cas_entregar',{p_id:p.id,p_persona:v(o,'cP'),p_telefono:v(o,'cTel')||null,p_vehiculo:v(o,'cV')||null,p_placas:v(o,'cPl')||null,p_notas:v(o,'cN')||null,p_fotos:f});if(r.error)throw r.error;
   A.log('caseta_entrega','OT '+p.ot);o.remove();await carga();pinta()}catch(e){b.disabled=false;b.textContent='Registrar salida';err(e)}};
}
async function forma(tipo){
 var ent=tipo==='entrada',ots=[];
 try{var r=await sb.from('intra_trabajos').select('id,ot,descripcion,estatus').neq('estatus','terminado').order('id',{ascending:false}).limit(300);ots=r.data||[]}catch(e){}
 var o=modal('<h3 style="margin:0 0 14px">'+(ent?'⬇ Registrar entrada':'⬆ Registrar salida')+'</h3><div class="cs-f">'+
  '<label>¿Qué es?<select class="inp" id="cC">'+Object.keys(CAT).map(function(k){return'<option value="'+k+'">'+CAT[k]+'</option>'}).join('')+'</select></label>'+
  '<label>'+(ent?'¿De quién es? (cliente / proveedor / empresa)':'¿Para quién? (cliente / empresa)')+'<input class="inp" id="cCl"></label>'+
  '<label>'+(ent?'Persona que lo trae':'Persona que se lo lleva')+' *<input class="inp" id="cP"></label><label>Teléfono<input class="inp" id="cTel" type="tel"></label>'+
  '<label class="w">'+(ent?'¿Qué llega?':'¿Qué sale?')+' *<textarea class="inp" id="cD" rows="2" placeholder="Ej. 2 cilindros hidráulicos, 1 caja de sellos"></textarea></label>'+
  '<label>Cantidad<input class="inp" id="cQ" placeholder="Ej. 2 piezas"></label>'+
  '<label>OT relacionada (si tiene)<select class="inp" id="cO"><option value="">Sin OT</option>'+ots.map(function(t){return'<option value="'+t.id+'" data-ot="'+esc(t.ot)+'">OT '+esc(t.ot)+' · '+esc(String(t.descripcion||'').slice(0,40))+'</option>'}).join('')+'</select></label>'+
  '<label>Vehículo<input class="inp" id="cV"></label><label>Placas<input class="inp" id="cPl"></label>'+
  '<label class="w">Notas<textarea class="inp" id="cN" rows="2"></textarea></label>'+campoFotos()+
  '</div><p class="dim" style="margin:12px 0 0">Fecha y hora que se guardará: '+fh(new Date())+'.</p><div style="display:flex;gap:8px;justify-content:flex-end;margin-top:16px"><button class="btn ghost sm" data-x>Cancelar</button><button class="btn sm" id="cOk">Guardar</button></div>');
 o.querySelector('#cOk').onclick=async function(){var b=this;if(!v(o,'cP'))return alert(ent?'Escriba quién lo trae.':'Escriba quién se lo lleva.');if(!v(o,'cD'))return alert('Describa qué '+(ent?'llega':'sale')+'.');
  b.disabled=true;b.textContent='Guardando…';
  try{var f=await subeFotos(o.querySelector('#cF').files);var so=o.querySelector('#cO'),op=so.options[so.selectedIndex];
   var r=await sb.from('caseta_movs').insert({tipo:tipo,categoria:v(o,'cC'),estado:'hecho',cliente:v(o,'cCl')||null,persona:v(o,'cP'),telefono:v(o,'cTel')||null,descripcion:v(o,'cD'),cantidad:v(o,'cQ')||null,trabajo_id:so.value?+so.value:null,ot:so.value?op.dataset.ot:null,vehiculo:v(o,'cV')||null,placas:v(o,'cPl')||null,notas:v(o,'cN')||null,fotos:f,fecha:new Date().toISOString()});
   if(r.error)throw r.error;A.log('caseta_'+tipo,v(o,'cD').slice(0,80));o.remove();TAB='bit';await carga();pinta()}catch(e){b.disabled=false;b.textContent='Guardar';err(e)}};
}
function bit(){
 $('cB').innerHTML='<div style="display:flex;gap:8px;flex-wrap:wrap;margin:0 0 12px"><select class="inp" id="fT" style="width:auto"><option value="">Entradas y salidas</option><option value="entrada">Solo entradas</option><option value="salida">Solo salidas</option></select><input class="inp" id="fQ" placeholder="Buscar OT, cliente, persona, placas…" style="flex:1;min-width:200px" value="'+esc(Q.q)+'"></div><div id="fL"></div>';
 $('fT').value=Q.t;$('fT').onchange=function(){Q.t=this.value;lista()};$('fQ').oninput=function(){Q.q=this.value;lista()};lista();
}
function lista(){
 var q=Q.q.toLowerCase(),L=MOVS.filter(function(m){return(!Q.t||m.tipo===Q.t)&&(!q||[m.ot,m.cliente,m.persona,m.descripcion,m.placas,m.telefono,m.notas].join(' ').toLowerCase().indexOf(q)>=0)});
 if(!L.length){$('fL').innerHTML='<div class="empty">'+(MOVS.length?'Nada coincide con la búsqueda.':'Todavía no hay movimientos registrados.')+'</div>';return}
 var dia='';$('fL').innerHTML='<div class="cs-l">'+L.map(function(m){var d=new Date(m.fecha).toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long',year:'numeric'}),h='';
  if(d!==dia){dia=d;h='<div class="mono" style="margin:10px 0 0">'+esc(d)+'</div>'}
  return h+'<div class="cs-c ck" data-m="'+m.id+'"><div style="flex:1;min-width:220px"><h3><span class="cs-b '+(m.tipo==='entrada'?'ent">⬇ Entrada':'sal">⬆ Salida')+'</span> '+new Date(m.fecha).toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})+' · '+esc(CAT[m.categoria]||m.categoria)+(m.ot?' · OT '+esc(m.ot):'')+'</h3><p>'+esc(m.descripcion||'')+'</p><p class="dim">'+esc([m.cliente,m.persona,m.telefono,m.placas].filter(Boolean).join(' · '))+'</p></div>'+(m.fotos&&m.fotos.length?'<span class="dim">📷 '+m.fotos.length+'</span>':'')+'</div>'}).join('')+'</div>';
 $('fL').onclick=function(e){var c=e.target.closest('[data-m]');if(c)ver(MOVS.filter(function(m){return m.id==c.dataset.m})[0])};
}
async function ver(m){
 var fila=function(k,x){return x?'<div class="dim">'+k+'</div><div>'+esc(x)+'</div>':''};
 var o=modal('<h3 style="margin:0 0 12px"><span class="cs-b '+(m.tipo==='entrada'?'ent">⬇ Entrada':'sal">⬆ Salida')+'</span> '+fh(m.fecha)+'</h3><div style="display:grid;grid-template-columns:150px 1fr;gap:8px 12px;font-size:.9rem">'+
  fila('Tipo',CAT[m.categoria]||m.categoria)+fila('OT',m.ot)+fila(m.tipo==='entrada'?'De quién':'Para quién',m.cliente)+fila(m.tipo==='entrada'?'Lo trajo':'Se lo llevó',m.persona)+fila('Teléfono',m.telefono)+fila(m.tipo==='entrada'?'Qué llegó':'Qué salió',m.descripcion)+fila('Cantidad',m.cantidad)+fila('Vehículo',m.vehiculo)+fila('Placas',m.placas)+fila('Notas',m.notas)+
  (m.solicitado_en?fila('Terminada por Ingeniería',fh(m.solicitado_en)+(m.solicitado_por&&NOM[m.solicitado_por]?' · '+NOM[m.solicitado_por]:'')):'')+
  (m.solicitado_en?fila('Tiempo en planta',(function(){var h=Math.round((new Date(m.fecha)-new Date(m.solicitado_en))/36e5);return h<48?h+' horas':Math.floor(h/24)+' días'})()):'')+
  fila('Registró',NOM[m.registrado_por]||'')+'</div><div class="cs-ph" id="cPh">'+(m.fotos&&m.fotos.length?'<span class="dim">Cargando fotos…</span>':'')+'</div><div style="display:flex;justify-content:flex-end;margin-top:16px"><button class="btn ghost sm" data-x>Cerrar</button></div>');
 if(!(m.fotos&&m.fotos.length))return;
 var hs=[];for(var i=0;i<m.fotos.length;i++){var r=await sb.storage.from('intranet').createSignedUrl(m.fotos[i],600);if(r.data)hs.push(/\.pdf$/i.test(m.fotos[i])?'<a class="btn ghost sm" target="_blank" href="'+r.data.signedUrl+'">Ver PDF</a>':'<a target="_blank" href="'+r.data.signedUrl+'"><img src="'+r.data.signedUrl+'"></a>')}
 o.querySelector('#cPh').innerHTML=hs.join('')||'<span class="dim">No se pudieron abrir las fotos.</span>';
}
window.CASETA={render:render};
})();
