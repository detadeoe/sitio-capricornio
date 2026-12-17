/* Carpetas ISO por área: como las carpetas de la computadora, pero en el portal.
   Crear carpetas, subir archivos o una carpeta completa, abrir, reemplazar (guarda versiones), renombrar, mover, borrar y descargar en ZIP.
   Escribe el área dueña, Calidad y Dirección (iso_doc_escribe). */
(function(){
var A,sb,esc,$,BOX,AREA,RUTA='',Q='',OPC={};
var NOMA={rh:'Recursos Humanos',calidad:'Calidad',ingenieria:'Ingeniería',compras:'Compras',administracion:'Administración',refacciones:'Refacciones',direccion:'Dirección'};
function aviso(t,k){if(window.OFF&&OFF.aviso)OFF.aviso(t,k||'ok');else alert(t)}
function fd(s){if(!s)return'';var d=new Date(s);return String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+d.getFullYear()}
function kb(n){n=Number(n||0);return n>1048576?(n/1048576).toFixed(1)+' MB':Math.max(1,Math.round(n/1024))+' KB'}
function limpio(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9._-]+/g,'_').slice(-80)}
function lim(s){return String(s||'').replace(/[\\/:*?"<>|]+/g,'-').replace(/\s+/g,' ').trim()}
function modal(h){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl">'+h+'</div>';document.body.appendChild(o);o.addEventListener('mousedown',function(e){if(e.target===o)o.remove()});return o}
function ico(n){var e=(String(n).split('.').pop()||'').toLowerCase();return/xls|csv/.test(e)?'📊':/doc|odt|rtf/.test(e)?'📝':/pdf/.test(e)?'📕':/ppt/.test(e)?'📽️':/jpe?g|png|gif|heic|webp/.test(e)?'🖼️':/zip|rar/.test(e)?'🗜️':'📄'}
function hijo(r,base){if(base&&r.indexOf(base+'/')!==0)return null;var rest=base?r.slice(base.length+1):r;return rest?rest.split('/')[0]:null}
var D=[],K=[];

async function cargar(){var r=await Promise.all([sb.from('iso_docs').select('*').eq('area',AREA).is('borrado',null).order('nombre').range(0,9999),sb.from('iso_carpetas').select('*').eq('area',AREA).order('ruta')]);
 if(r[0].error)throw r[0].error;D=r[0].data||[];K=r[1].data||[]}
function carpetasEn(base){var s={};K.forEach(function(k){var h=hijo(k.ruta,base);if(h)s[h]=1});D.forEach(function(d){if(d.ruta===base)return;var h=hijo(d.ruta,base);if(h)s[h]=1});return Object.keys(s).sort(function(a,b){return a.localeCompare(b,'es',{numeric:true})})}
function cuenta(ruta){return D.filter(function(d){return d.ruta===ruta||d.ruta.indexOf(ruta+'/')===0}).length}

async function render(api,box,area,opc){
 A=api;sb=api.sb;esc=api.esc;$=api.$;BOX=box;OPC=opc||{};if(area!==AREA){RUTA='';Q=''}AREA=area;
 box.innerHTML='<div class="empty">Abriendo carpetas…</div>';
 try{await cargar()}catch(e){box.innerHTML='<div class="reco">No se pudieron abrir las carpetas: '+esc(e.message||e)+'</div>';return}
 pintar();
}
function pintar(){
 var parts=RUTA?RUTA.split('/'):[],sub=carpetasEn(RUTA),arch=Q?D.filter(function(d){return(d.nombre+' '+d.ruta).toLowerCase().indexOf(Q.toLowerCase())>=0}):D.filter(function(d){return d.ruta===RUTA});
 BOX.innerHTML=(OPC.areas?'<div class="fbar" style="margin-bottom:6px"><label>Área</label><select class="inp" id="fA">'+OPC.areas.map(function(a){return'<option value="'+a+'"'+(a===AREA?' selected':'')+'>'+esc(NOMA[a]||a)+'</option>'}).join('')+'</select></div>':'')+
  '<div class="fbar"><div class="cp-bc"><button class="lnk" data-r="">📁 '+esc(NOMA[AREA]||AREA)+'</button>'+parts.map(function(p,i){return' / <button class="lnk" data-r="'+esc(parts.slice(0,i+1).join('/'))+'">'+esc(p)+'</button>'}).join('')+'</div><span style="flex:1"></span>'+
  '<input class="inp" id="fQ" placeholder="Buscar archivo en todas las carpetas…" value="'+esc(Q)+'" style="width:230px"></div>'+
  '<div class="fbar cp-tb"><button class="btn ghost sm" id="fN">+ Carpeta</button><label class="btn sm" style="cursor:pointer">Subir archivos<input type="file" id="fS" multiple hidden></label><label class="btn ghost sm" style="cursor:pointer">Subir una carpeta completa<input type="file" id="fC" webkitdirectory multiple hidden></label><span style="flex:1"></span><button class="btn ghost sm" id="fZ">Descargar '+(RUTA?'esta carpeta':'todo')+' en ZIP</button></div>'+
  '<div id="fDrop" class="cp-drop">'+
  (Q?'':(RUTA?'<div class="cp-r cp-d" data-r="'+esc(parts.slice(0,-1).join('/'))+'"><span>⬆️</span><b>..</b><span class="dim">Subir un nivel</span></div>':'')+
   sub.map(function(s){var r=RUTA?RUTA+'/'+s:s;return'<div class="cp-r cp-d" data-r="'+esc(r)+'"><span>📁</span><b>'+esc(s)+'</b><span class="dim">'+cuenta(r)+' archivo(s)</span><span class="cp-ac"><button class="lnk" data-rn="'+esc(r)+'">Renombrar</button><button class="lnk" data-zc="'+esc(r)+'">ZIP</button><button class="lnk" data-bc="'+esc(r)+'">Borrar</button></span></div>'}).join(''))+
  arch.map(function(d){return'<div class="cp-r" data-id="'+d.id+'"><span>'+ico(d.nombre)+'</span><b class="cp-n" data-ab="'+d.id+'">'+esc(d.nombre)+'</b><span class="dim">'+(Q?esc(d.ruta||'(principal)')+' · ':'')+kb(d.tamano)+' · v'+(d.version||1)+' · '+fd(d.actualizado)+(d.subido_nombre?' · '+esc(d.subido_nombre):'')+'</span><span class="cp-ac"><button class="lnk" data-ab="'+d.id+'">Abrir</button> · <label class="lnk" style="cursor:pointer">Reemplazar<input type="file" data-re="'+d.id+'" hidden></label> · <button class="lnk" data-mv="'+d.id+'">Mover / renombrar</button> · <button class="lnk" data-vs="'+d.id+'">Versiones</button> · <button class="lnk" data-dl="'+d.id+'">Borrar</button></span></div>'}).join('')+
  (!sub.length&&!arch.length?'<div class="empty">'+(Q?'No hay archivos con ese nombre.':'Carpeta vacía. Suba archivos con los botones o arrástrelos aquí.')+'</div>':'')+'</div>'+
  '<p class="dim" style="font-size:.78rem;margin-top:8px">Para modificar un Word o Excel: Abrir → editarlo en su computadora → "Reemplazar" con el archivo corregido. La versión anterior se guarda en "Versiones".</p>';
 if($('fA'))$('fA').onchange=function(){render(A,BOX,this.value,OPC)};
 var t;$('fQ').oninput=function(){var v=this.value;clearTimeout(t);t=setTimeout(function(){Q=v;pintar();var e=$('fQ');e.focus();e.setSelectionRange(v.length,v.length)},300)};
 [].forEach.call(BOX.querySelectorAll('[data-r]'),function(e){e.onclick=function(ev){if(ev.target.closest('.cp-ac'))return;RUTA=e.dataset.r;Q='';pintar()}});
 $('fN').onclick=nuevaCarpeta;$('fS').onchange=function(){subirArchivos([].slice.call(this.files).map(function(f){return{f:f,ruta:RUTA}}))};
 $('fC').onchange=function(){subirArchivos([].slice.call(this.files).map(function(f){var p=(f.webkitRelativePath||f.name).split('/');p.pop();return{f:f,ruta:[RUTA].concat(p).filter(Boolean).join('/')}}))};
 $('fZ').onclick=function(){zip(RUTA,this)};
 var dz=$('fDrop');dz.ondragover=function(e){e.preventDefault();dz.classList.add('on')};dz.ondragleave=function(){dz.classList.remove('on')};
 dz.ondrop=async function(e){e.preventDefault();dz.classList.remove('on');var L=[];var items=[].slice.call(e.dataTransfer.items||[]);
  if(items.length&&items[0].webkitGetAsEntry){for(var i=0;i<items.length;i++){var en=items[i].webkitGetAsEntry();if(en)await leerEntrada(en,RUTA,L)}}else[].slice.call(e.dataTransfer.files).forEach(function(f){L.push({f:f,ruta:RUTA})});subirArchivos(L)};
 [].forEach.call(BOX.querySelectorAll('[data-ab]'),function(b){b.onclick=function(){abrir(D.find(function(d){return d.id===+b.dataset.ab}))}});
 [].forEach.call(BOX.querySelectorAll('[data-re]'),function(i){i.onchange=function(){if(this.files[0])reemplazar(D.find(function(d){return d.id===+i.dataset.re}),this.files[0])}});
 [].forEach.call(BOX.querySelectorAll('[data-mv]'),function(b){b.onclick=function(){mover(D.find(function(d){return d.id===+b.dataset.mv}))}});
 [].forEach.call(BOX.querySelectorAll('[data-vs]'),function(b){b.onclick=function(){versiones(D.find(function(d){return d.id===+b.dataset.vs}))}});
 [].forEach.call(BOX.querySelectorAll('[data-dl]'),function(b){b.onclick=function(){borrar([D.find(function(d){return d.id===+b.dataset.dl})])}});
 [].forEach.call(BOX.querySelectorAll('[data-rn]'),function(b){b.onclick=function(){renCarpeta(b.dataset.rn)}});
 [].forEach.call(BOX.querySelectorAll('[data-zc]'),function(b){b.onclick=function(){zip(b.dataset.zc,b)}});
 [].forEach.call(BOX.querySelectorAll('[data-bc]'),function(b){b.onclick=function(){var r=b.dataset.bc,L=D.filter(function(d){return d.ruta===r||d.ruta.indexOf(r+'/')===0});borrar(L,r)}});
}
function leerEntrada(en,base,L){return new Promise(function(ok){if(en.isFile)en.file(function(f){L.push({f:f,ruta:base});ok()},function(){ok()});else if(en.isDirectory){var rd=en.createReader(),todos=[];var leer=function(){rd.readEntries(async function(es){if(!es.length){var nb=(base?base+'/':'')+en.name;for(var i=0;i<todos.length;i++)await leerEntrada(todos[i],nb,L);ok()}else{todos=todos.concat([].slice.call(es));leer()}},function(){ok()})};leer()}else ok()})}

async function subirArchivos(L){
 L=L.filter(function(x){var n=x.f.name;return!/^(desktop\.ini|thumbs\.db|\.ds_store)$/i.test(n)&&n.indexOf('~$')!==0&&n.indexOf('._')!==0});
 if(!L.length)return;var grandes=L.filter(function(x){return x.f.size>50*1048576});L=L.filter(function(x){return x.f.size<=50*1048576});
 var yo=(A.me&&A.me()||{}).nombre||null,ok=0,rep=0,fallo=[];
 var o=modal('<span class="tag">Subiendo</span><h3 id="uT">0 de '+L.length+'</h3><div class="cp-pb"><i id="uB"></i></div><p class="dim" id="uN"></p>');
 var rutas={};L.forEach(function(x){if(x.ruta)rutas[x.ruta]=1});
 var nuevas=Object.keys(rutas).filter(function(r){return!K.some(function(k){return k.ruta===r})}).map(function(r){return{area:AREA,ruta:r}});if(nuevas.length)await sb.from('iso_carpetas').upsert(nuevas,{onConflict:'area,ruta',ignoreDuplicates:true});
 for(var i=0;i<L.length;i++){var x=L[i];o.querySelector('#uN').textContent=(x.ruta?x.ruta+'/':'')+x.f.name;
  try{var ya=D.find(function(d){return d.ruta===x.ruta&&d.nombre===x.f.name});
   if(ya){if(await reemplazar(ya,x.f,true))rep++;else fallo.push(x.f.name)}
   else{var path='iso/'+AREA+'/'+Date.now()+'_'+Math.random().toString(36).slice(2,6)+'__'+limpio(x.f.name),u=await sb.storage.from('intranet').upload(path,x.f,{contentType:x.f.type||undefined});
    if(u.error)throw u.error;var r=await sb.from('iso_docs').insert({area:AREA,ruta:x.ruta,nombre:x.f.name,archivo:path,tamano:x.f.size,tipo:x.f.type||null,subido_nombre:yo}).select().single();if(r.error)throw r.error;D.push(r.data);ok++}
  }catch(e){fallo.push(x.f.name+' ('+(e.message||e)+')')}
  o.querySelector('#uT').textContent=(i+1)+' de '+L.length;o.querySelector('#uB').style.width=((i+1)/L.length*100)+'%'}
 o.remove();if(A.log)A.log('subida','carpetas ISO '+AREA+': '+ok+' nuevos, '+rep+' reemplazados');
 if(fallo.length||grandes.length)modal('<span class="tag">Resultado</span><h3>'+ok+' archivo(s) nuevos'+(rep?' y '+rep+' reemplazados':'')+'</h3>'+(grandes.length?'<p>No se subieron por pesar más de 50 MB (súbalos en PDF o comprimidos):</p><ul>'+grandes.map(function(x){return'<li>'+esc(x.f.name)+' · '+kb(x.f.size)+'</li>'}).join('')+'</ul>':'')+(fallo.length?'<p>Fallaron:</p><ul>'+fallo.map(function(n){return'<li>'+esc(n)+'</li>'}).join('')+'</ul>':'')+'<div class="acts"><button class="btn" onclick="this.closest(\'.ov\').remove()">Entendido</button></div>');
 else aviso(ok+' archivo(s) subidos'+(rep?' · '+rep+' reemplazados (versión anterior guardada)':''),'ok');
 await cargar();pintar();
}
async function abrir(d){var u=await sb.storage.from('intranet').createSignedUrl(d.archivo,300,{download:d.nombre});if(u.error)return aviso(u.error.message,'err');var a=document.createElement('a');a.href=u.data.signedUrl;a.target='_blank';document.body.appendChild(a);a.click();a.remove()}
async function reemplazar(d,f,silencio){
 if(!silencio&&f.name!==d.nombre&&!confirm('El archivo nuevo se llama "'+f.name+'". Se guardará como nueva versión de "'+d.nombre+'". ¿Continuar?'))return false;
 if(f.size>50*1048576){aviso('El archivo pesa más de 50 MB','err');return false}
 var path='iso/'+AREA+'/'+Date.now()+'__'+limpio(d.nombre),u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error){aviso(u.error.message,'err');return false}
 await sb.from('iso_docs_ver').insert({doc_id:d.id,version:d.version,archivo:d.archivo,tamano:d.tamano,subido_nombre:d.subido_nombre,fecha:d.actualizado});
 var r=await sb.from('iso_docs').update({archivo:path,tamano:f.size,tipo:f.type||null,version:d.version+1,actualizado:new Date().toISOString(),subido_nombre:(A.me&&A.me()||{}).nombre||null}).eq('id',d.id);if(r.error){aviso(r.error.message,'err');return false}
 if(!silencio){aviso('Se guardó la versión '+(d.version+1)+'; la anterior queda en "Versiones"','ok');await cargar();pintar()}return true}
async function versiones(d){var r=await sb.from('iso_docs_ver').select('*').eq('doc_id',d.id).order('version',{ascending:false});var V=r.data||[];
 var o=modal('<span class="tag">Versiones</span><h3>'+esc(d.nombre)+'</h3><div class="tbl"><table><tr><th>Versión</th><th>Fecha</th><th>Quién</th><th>Tamaño</th><th></th></tr><tr><td><b>v'+d.version+' (actual)</b></td><td>'+fd(d.actualizado)+'</td><td>'+esc(d.subido_nombre||'')+'</td><td>'+kb(d.tamano)+'</td><td><button class="lnk" data-va="">Abrir</button></td></tr>'+V.map(function(v){return'<tr><td>v'+v.version+'</td><td>'+fd(v.fecha)+'</td><td>'+esc(v.subido_nombre||'')+'</td><td>'+kb(v.tamano)+'</td><td><button class="lnk" data-va="'+esc(v.archivo)+'">Abrir</button></td></tr>'}).join('')+'</table></div><div class="acts"><button class="btn" id="vX">Cerrar</button></div>');
 o.querySelector('#vX').onclick=function(){o.remove()};[].forEach.call(o.querySelectorAll('[data-va]'),function(b){b.onclick=function(){abrir({archivo:b.dataset.va||d.archivo,nombre:d.nombre})}})}
function rutasTodas(){var s={'':1};K.forEach(function(k){s[k.ruta]=1});D.forEach(function(d){if(d.ruta)s[d.ruta]=1});return Object.keys(s).sort(function(a,b){return a.localeCompare(b,'es',{numeric:true})})}
function mover(d){var o=modal('<span class="tag">Mover o renombrar</span><h3>'+esc(d.nombre)+'</h3><label>Nombre</label><input class="inp" id="mN" value="'+esc(d.nombre)+'"><label>Carpeta</label><select class="inp" id="mR">'+rutasTodas().map(function(r){return'<option value="'+esc(r)+'"'+(r===d.ruta?' selected':'')+'>'+esc(r||'(carpeta principal)')+'</option>'}).join('')+'</select><div class="acts"><button class="btn ghost" id="mX">Cancelar</button><button class="btn" id="mG">Guardar</button></div>');
 o.querySelector('#mX').onclick=function(){o.remove()};o.querySelector('#mG').onclick=async function(){var n=lim(o.querySelector('#mN').value);if(!n)return aviso('Escriba el nombre','err');var r=await sb.from('iso_docs').update({nombre:n,ruta:o.querySelector('#mR').value}).eq('id',d.id);if(r.error)return aviso(r.error.message,'err');o.remove();await cargar();pintar()}}
function nuevaCarpeta(){var n=prompt('Nombre de la carpeta nueva'+(RUTA?' dentro de "'+RUTA+'"':'')+':');if(!n)return;n=lim(n).replace(/\//g,'-');if(!n)return;var r=(RUTA?RUTA+'/':'')+n;
 sb.from('iso_carpetas').insert({area:AREA,ruta:r}).then(async function(x){if(x.error&&!/duplicate/.test(x.error.message))return aviso(x.error.message,'err');await cargar();RUTA=r;pintar()})}
async function renCarpeta(r){var parts=r.split('/'),n=prompt('Nuevo nombre de la carpeta:',parts[parts.length-1]);if(!n)return;n=lim(n).replace(/\//g,'-');parts[parts.length-1]=n;var nr=parts.join('/');if(nr===r)return;
 var ks=K.filter(function(k){return k.ruta===r||k.ruta.indexOf(r+'/')===0}),ds=D.filter(function(d){return d.ruta===r||d.ruta.indexOf(r+'/')===0});
 for(var i=0;i<ks.length;i++)await sb.from('iso_carpetas').update({ruta:nr+ks[i].ruta.slice(r.length)}).eq('id',ks[i].id);
 for(var j=0;j<ds.length;j++)await sb.from('iso_docs').update({ruta:nr+ds[j].ruta.slice(r.length)}).eq('id',ds[j].id);
 if(!ks.some(function(k){return k.ruta===r}))await sb.from('iso_carpetas').insert({area:AREA,ruta:nr});
 await cargar();pintar()}
async function borrar(L,carpeta){var n=L.length;
 if(!confirm(carpeta?'¿Borrar la carpeta "'+carpeta+'"'+(n?' y sus '+n+' archivo(s)':'')+'?':'¿Borrar "'+L[0].nombre+'"?'))return;
 if(n){var r=await sb.from('iso_docs').update({borrado:new Date().toISOString()}).in('id',L.map(function(d){return d.id}));if(r.error)return aviso(r.error.message,'err')}
 if(carpeta){var ks=K.filter(function(k){return k.ruta===carpeta||k.ruta.indexOf(carpeta+'/')===0});if(ks.length)await sb.from('iso_carpetas').delete().in('id',ks.map(function(k){return k.id}))}
 if(A.log)A.log('borrado','carpetas ISO '+AREA+': '+(carpeta||L[0].nombre));aviso('Borrado. Si fue un error, Dirección lo puede recuperar.','ok');await cargar();pintar()}
async function zip(ruta,btn){if(!window.JSZip)return aviso('No se cargó la herramienta de ZIP','err');
 var L=D.filter(function(d){return!ruta||d.ruta===ruta||d.ruta.indexOf(ruta+'/')===0});if(!L.length)return aviso('No hay archivos','err');
 var tot=L.reduce(function(s,d){return s+Number(d.tamano||0)},0);if(tot>400*1048576&&!confirm('Son '+kb(tot)+'. Puede tardar varios minutos. ¿Continuar?'))return;
 var txt=btn.textContent,z=new JSZip(),n=0;btn.disabled=true;
 try{for(var i=0;i<L.length;i++){var d=L[i];btn.textContent='Descargando '+(i+1)+' de '+L.length+'…';var u=await sb.storage.from('intranet').createSignedUrl(d.archivo,300);if(u.error)continue;var r=await fetch(u.data.signedUrl);if(!r.ok)continue;
   var rel=ruta?d.ruta.slice(ruta.length).replace(/^\//,''):d.ruta;z.file((rel?rel+'/':'')+d.nombre,await r.blob());n++}
  btn.textContent='Armando el ZIP…';var b=await z.generateAsync({type:'blob'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=lim((NOMA[AREA]||AREA)+(ruta?' - '+ruta.split('/').pop():' - Carpetas ISO'))+'.zip';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000)}
 catch(e){aviso('Error: '+(e.message||e),'err')}
 btn.disabled=false;btn.textContent=txt}
var st=document.createElement('style');st.textContent='.cp-bc{font-size:.92rem}.cp-bc .lnk{font-weight:600}.cp-drop{border:1px solid var(--line);border-radius:12px;overflow:hidden;min-height:120px}.cp-drop.on{outline:2px dashed var(--or);outline-offset:-4px}'+
 '.cp-r{display:grid;grid-template-columns:28px minmax(160px,1fr) auto;gap:4px 10px;align-items:center;padding:9px 12px;border-bottom:1px solid var(--line);font-size:.88rem}.cp-r:last-child{border-bottom:0}.cp-r>span:first-child{font-size:1.15rem}.cp-r .dim{font-size:.78rem}'+
 '.cp-d{cursor:pointer}.cp-d:hover,.cp-r:hover{background:rgba(127,127,127,.07)}.cp-n{cursor:pointer;word-break:break-word}.cp-ac{grid-column:2/-1;font-size:.78rem;opacity:.9;display:flex;flex-wrap:wrap;gap:2px 6px;align-items:center}.cp-ac label,.cp-tb label.btn{display:inline-flex;text-transform:none;letter-spacing:0;margin:0;font-size:inherit;color:inherit}.cp-tb label.btn{font-size:.8rem;font-weight:600}@media(min-width:900px){.cp-r{grid-template-columns:28px minmax(200px,1fr) auto auto}.cp-ac{grid-column:auto}}'+
 '.cp-pb{height:10px;background:rgba(127,127,127,.2);border-radius:5px;overflow:hidden;margin:10px 0}.cp-pb i{display:block;height:100%;width:0;background:var(--or);transition:width .2s}';document.head.appendChild(st);
window.CARPETAS={render:render};
})();
