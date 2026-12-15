/* Recursos Humanos: personal y expediente, vacaciones e incidencias, capacitación, reclutamiento, puestos e indicadores.
   Lo usan RH y Dirección. No maneja sueldos (eso queda en la nómina). */
(function(){
var A,sb,esc,$,TAB='per',P=[],SAL={},Q={q:'',area:'',est:'activo'};
var DOCT=['INE','CURP','RFC (constancia de situación fiscal)','NSS','Acta de nacimiento','Comprobante de domicilio','Comprobante de estudios','Solicitud de empleo','CV','Contrato','Examen médico','Carta de no antecedentes','Cartas de recomendación','Aviso de alta IMSS','Aviso de retención INFONAVIT','Inducción','Otro'];
var TIPOS={vacaciones:'Vacaciones',permiso_goce:'Permiso con goce',permiso_sin_goce:'Permiso sin goce',falta:'Falta',retardo:'Retardo',incapacidad:'Incapacidad',otro:'Otro'};
var ETAPAS={recibido:'Recibido',entrevista:'Entrevista',evaluacion:'Evaluación',contratado:'Contratado',descartado:'Descartado'};
function hoy(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function fd(s){if(!s)return'—';var p=String(s).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function num(n){return Number(n||0).toLocaleString('es-MX',{maximumFractionDigits:1})}
function limpio(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9._-]+/g,'_').slice(0,80)}
function aviso(t,k){if(window.OFF&&OFF.aviso)OFF.aviso(t,k||'ok');else alert(t)}
function err(r){if(r&&r.error){aviso('Error: '+r.error.message,'err');return true}return false}
function modal(h,w){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl'+(w?' wide':'')+'">'+h+'</div>';document.body.appendChild(o);o.addEventListener('mousedown',function(e){if(e.target===o)o.remove()});return o}
function antig(f){if(!f)return'—';var d=(new Date()-new Date(f))/(365.25*864e5);return d<1?Math.round(d*12)+' meses':Math.floor(d)+' año(s)'}
function diasEntre(a,b){var x=new Date(a),y=new Date(b),n=0;for(var d=new Date(x);d<=y;d.setDate(d.getDate()+1)){if(d.getUTCDay()!==0)n++}return n}
async function abrir(p){var u=await sb.storage.from('intranet').createSignedUrl(p,120);if(u.error)return aviso(u.error.message,'err');window.open(u.data.signedUrl,'_blank')}
async function subir(f,carpeta){var path='rh/'+carpeta+'/'+Date.now()+'__'+limpio(f.name);var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error){aviso(u.error.message,'err');return null}return path}
async function cargarP(){var out=[];for(var i=0;;i+=1000){var r=await sb.from('rh_personal').select('*').order('nombre').range(i,i+999);if(r.error){aviso(r.error.message,'err');break}out=out.concat(r.data||[]);if(!r.data||r.data.length<1000)break}P=out;
 var s=await sb.rpc('rh_saldos');SAL={};(s.data||[]).forEach(function(x){SAL[x.personal_id]=x})}
function per(id){return P.find(function(x){return x.id===id})}
function selPer(id,val,soloAct){return'<select class="inp" id="'+id+'"><option value="">— Elija —</option>'+P.filter(function(p){return!soloAct||p.estatus==='activo'}).map(function(p){return'<option value="'+p.id+'"'+(p.id===val?' selected':'')+'>'+esc(p.nombre)+(p.puesto?' · '+esc(p.puesto):'')+'</option>'}).join('')+'</select>'}
function areas(){var m={};P.forEach(function(p){if(p.area)m[p.area]=1});return Object.keys(m).sort()}

async function render(api){
 A=api;sb=api.sb;esc=api.esc;$=api.$;
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Recursos Humanos</h2></div></div>'+
  '<div class="tabs" id="rhT">'+[['per','Personal'],['inc','Vacaciones e incidencias'],['cap','Capacitación'],['rec','Reclutamiento'],['pue','Puestos'],['ind','Indicadores']].map(function(t){return'<div class="tab'+(t[0]===TAB?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('')+'</div><div id="rhB"><div class="empty">Cargando…</div></div>';
 $('rhT').onclick=function(e){var t=e.target.closest('.tab');if(t){TAB=t.dataset.t;render(A)}};
 await cargarP();
 ({per:personal,inc:incidencias,cap:capacitacion,rec:reclutamiento,pue:puestos,ind:indicadores}[TAB])();
}

// ================= Personal =================
function personal(){
 var L=P.filter(function(p){var s=(p.nombre+' '+(p.puesto||'')+' '+(p.area||'')+' '+(p.num_empleado||'')).toLowerCase();return(Q.est==='todos'||p.estatus===Q.est)&&(!Q.area||p.area===Q.area)&&(!Q.q||s.indexOf(Q.q.toLowerCase())>=0)});
 var act=P.filter(function(p){return p.estatus==='activo'}),faltan=act.filter(function(p){return!p.nss||!p.curp||!p.rfc||!p.fecha_ingreso}).length,porVencer=act.filter(function(p){return p.fin_contrato&&(new Date(p.fin_contrato)-new Date())/864e5<=30}).length;
 $('rhB').innerHTML='<div class="kpis"><div class="kpi"><p>Personal activo</p><h3>'+act.length+'</h3><small>'+areas().length+' áreas</small></div><div class="kpi"><p>Datos incompletos</p><h3>'+faltan+'</h3><small>sin NSS, CURP, RFC o fecha de ingreso</small></div><div class="kpi"><p>Contratos por vencer</p><h3>'+porVencer+'</h3><small>en los próximos 30 días</small></div><div class="kpi"><p>Bajas</p><h3>'+P.filter(function(p){return p.estatus==='baja'}).length+'</h3><small>registradas</small></div></div>'+
  '<div class="fbar"><input class="inp" id="pQ" placeholder="Buscar nombre, puesto, área o número…" value="'+esc(Q.q)+'" style="width:260px"><select class="inp" id="pA"><option value="">Todas las áreas</option>'+areas().map(function(a){return'<option'+(a===Q.area?' selected':'')+'>'+esc(a)+'</option>'}).join('')+'</select><select class="inp" id="pE">'+[['activo','Activos'],['baja','Bajas'],['todos','Todos']].map(function(x){return'<option value="'+x[0]+'"'+(Q.est===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select>'+
  '<span style="flex:1"></span><button class="btn ghost sm" id="pImp">Cargar desde Excel de nómina</button><button class="btn ghost sm" id="pExp">Descargar Excel</button><button class="btn sm" id="pN">+ Alta de personal</button></div>'+
  (P.length?'':'<div class="reco">Todavía no hay personal cargado. Use <b>"Cargar desde Excel de nómina"</b> con el archivo de DATOS GENERALES, o dé de alta a cada trabajador.</div>')+
  '<div class="tbl"><table><thead><tr><th>No.</th><th>Nombre</th><th>Puesto</th><th>Área</th><th>Ingreso</th><th>Antigüedad</th><th class="num">Vacaciones disponibles</th><th>Expediente</th></tr></thead><tbody>'+
  (L.map(function(p){var s=SAL[p.id],inc=!p.nss||!p.curp||!p.rfc||!p.fecha_ingreso;return'<tr class="ck" data-id="'+p.id+'"><td>'+esc(p.num_empleado||'')+'</td><td><b>'+esc(p.nombre)+'</b>'+(p.estatus==='baja'?' <span class="st re">Baja '+fd(p.fecha_baja)+'</span>':'')+'</td><td>'+esc(p.puesto||'')+'</td><td>'+esc(p.area||'')+'</td><td>'+fd(p.fecha_ingreso)+'</td><td>'+antig(p.fecha_ingreso)+'</td><td class="num">'+(s?'<b>'+num(s.disponibles)+'</b> de '+s.derecho:'—')+'</td><td>'+(inc?'<span class="st pa">Faltan datos</span>':'<span class="st ac">Completo</span>')+'</td></tr>'}).join('')||'<tr><td colspan="8" class="dim">Sin resultados.</td></tr>')+'</tbody></table></div>';
 $('pQ').oninput=function(){Q.q=this.value;clearTimeout(Q.t);Q.t=setTimeout(function(){personal();var e=$('pQ');e.focus();e.setSelectionRange(e.value.length,e.value.length)},250)};
 $('pA').onchange=function(){Q.area=this.value;personal()};$('pE').onchange=function(){Q.est=this.value;personal()};
 $('pN').onclick=function(){editarP(null)};$('pImp').onclick=importar;$('pExp').onclick=exportar;
 $('rhB').querySelector('tbody').onclick=function(e){var tr=e.target.closest('tr[data-id]');if(tr)ficha(per(+tr.dataset.id))};
}
var CAMPOS=[['num_empleado','No. de empleado'],['nombre','Nombre completo'],['puesto','Puesto'],['area','Área'],['departamento','Departamento'],['turno','Turno'],['jefe','Jefe inmediato'],['fecha_ingreso','Fecha de ingreso','date'],['tipo_contrato','Tipo de contrato'],['fin_contrato','Fin de contrato','date'],
 ['nss','NSS'],['rfc','RFC'],['curp','CURP'],['fecha_nacimiento','Fecha de nacimiento','date'],['sexo','Sexo'],['estado_civil','Estado civil'],['escolaridad','Escolaridad'],['tipo_sangre','Tipo de sangre'],
 ['telefono','Teléfono'],['correo','Correo'],['domicilio','Domicilio'],['emergencia_nombre','Contacto de emergencia'],['emergencia_tel','Teléfono de emergencia'],['emergencia_parentesco','Parentesco'],['notas','Notas']];
function editarP(p){
 var o=modal('<span class="tag">'+(p?'Corregir datos':'Alta de personal')+'</span><h3>'+(p?esc(p.nombre):'Nuevo trabajador')+'</h3>'+
  '<div class="rh-grid">'+CAMPOS.map(function(c){var v=p?p[c[0]]:'';return'<div'+(c[0]==='domicilio'||c[0]==='notas'?' style="grid-column:1/-1"':'')+'><label>'+c[1]+'</label><input class="inp" '+(c[2]?'type="'+c[2]+'"':'')+' data-k="'+c[0]+'" value="'+esc(v==null?'':v)+'"'+(c[0]==='area'||c[0]==='puesto'?' list="rhL'+c[0]+'"':'')+'></div>'}).join('')+'</div>'+
  '<datalist id="rhLarea">'+areas().map(function(a){return'<option>'+esc(a)+'</option>'}).join('')+'</datalist><datalist id="rhLpuesto">'+Object.keys(P.reduce(function(m,x){if(x.puesto)m[x.puesto]=1;return m},{})).map(function(a){return'<option>'+esc(a)+'</option>'}).join('')+'</datalist>'+
  '<div class="acts"><button class="btn ghost" id="eX">Cancelar</button><button class="btn" id="eG">Guardar</button></div>',true);
 o.querySelector('#eX').onclick=function(){o.remove()};
 o.querySelector('#eG').onclick=async function(){var d={};[].forEach.call(o.querySelectorAll('[data-k]'),function(i){var v=i.value.trim();d[i.dataset.k]=v===''?null:(/^(nss|rfc|curp)$/.test(i.dataset.k)?v.toUpperCase():v)});
  if(!d.nombre)return aviso('Escriba el nombre','err');d.actualizado=new Date().toISOString();this.disabled=true;
  var r=p?await sb.from('rh_personal').update(d).eq('id',p.id):await sb.from('rh_personal').insert(d);this.disabled=false;if(err(r))return;aviso('Guardado','ok');o.remove();await cargarP();personal()};
}
async function ficha(p){
 var o=modal('<div class="empty">Cargando…</div>',true);
 var r=await Promise.all([sb.from('rh_docs').select('*').eq('personal_id',p.id).order('creado',{ascending:false}),sb.from('rh_incidencias').select('*').eq('personal_id',p.id).order('desde',{ascending:false}),sb.from('rh_curso_asist').select('*,rh_cursos(nombre,fecha,horas)').eq('personal_id',p.id)]);
 var D=r[0].data||[],I=r[1].data||[],C=r[2].data||[],s=SAL[p.id],tiene={};D.forEach(function(d){tiene[d.tipo]=1});
 var faltan=['INE','CURP','RFC (constancia de situación fiscal)','NSS','Acta de nacimiento','Comprobante de domicilio','Contrato'].filter(function(t){return!tiene[t]});
 o.querySelector('.mdl').innerHTML='<span class="tag">'+esc(p.area||'Personal')+'</span><h3>'+esc(p.nombre)+'</h3><p class="dim">'+esc(p.puesto||'')+(p.num_empleado?' · No. '+esc(p.num_empleado):'')+' · ingresó '+fd(p.fecha_ingreso)+' ('+antig(p.fecha_ingreso)+')'+(p.estatus==='baja'?' · <b class="rf-neg">Baja '+fd(p.fecha_baja)+' · '+esc(p.tipo_baja||'')+'</b>':'')+'</p>'+
  '<div class="kpis"><div class="kpi"><p>Vacaciones disponibles</p><h3>'+(s?num(s.disponibles):'—')+'</h3><small>'+(s?'de '+s.derecho+' días del año que corre desde '+fd(s.aniversario):'')+'</small></div><div class="kpi"><p>Faltas (12 meses)</p><h3>'+I.filter(function(x){return x.tipo==='falta'&&new Date(x.desde)>new Date(Date.now()-365*864e5)}).reduce(function(a,x){return a+Number(x.dias)},0)+'</h3></div><div class="kpi"><p>Incapacidades (12 meses)</p><h3>'+I.filter(function(x){return x.tipo==='incapacidad'&&new Date(x.desde)>new Date(Date.now()-365*864e5)}).reduce(function(a,x){return a+Number(x.dias)},0)+'</h3><small>días</small></div><div class="kpi"><p>Capacitación</p><h3>'+C.length+'</h3><small>'+num(C.reduce(function(a,x){return a+Number((x.rh_cursos||{}).horas||0)},0))+' horas</small></div></div>'+
  '<div class="rh-kv">'+CAMPOS.slice(2).filter(function(c){return p[c[0]]}).map(function(c){return'<div>'+c[1]+'</div><div>'+esc(c[2]==='date'?fd(p[c[0]]):p[c[0]])+'</div>'}).join('')+'</div>'+
  '<h4 style="margin:16px 0 6px">Expediente (documentos)</h4>'+(faltan.length?'<div class="reco" style="margin-bottom:8px">Faltan: '+faltan.map(esc).join(', ')+'</div>':'')+
  '<div class="fbar"><select class="inp" id="dT">'+DOCT.map(function(t){return'<option>'+esc(t)+'</option>'}).join('')+'</select><input class="inp" type="date" id="dV" title="Vence (opcional)"><label class="btn sm" style="cursor:pointer">Subir documento<input type="file" id="dF" hidden></label></div>'+
  (D.length?'<div class="tbl"><table><tbody>'+D.map(function(d){var v=d.vence&&(new Date(d.vence)-new Date())/864e5;return'<tr><td><b>'+esc(d.tipo)+'</b></td><td><a class="lnk" data-ver="'+esc(d.archivo)+'" style="cursor:pointer">📄 '+esc(d.nombre||'archivo')+'</a></td><td>'+(d.vence?(v<0?'<span class="st re">Venció '+fd(d.vence)+'</span>':v<30?'<span class="st pa">Vence '+fd(d.vence)+'</span>':'Vence '+fd(d.vence)):'')+'</td><td class="dim">'+fd(d.creado)+'</td><td><button class="lnk" data-dd="'+d.id+'">Quitar</button></td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Sin documentos.</p>')+
  '<h4 style="margin:16px 0 6px">Vacaciones e incidencias</h4>'+(I.length?'<div class="tbl"><table><tbody>'+I.slice(0,30).map(function(i){return'<tr><td>'+esc(TIPOS[i.tipo])+'</td><td>'+fd(i.desde)+(i.hasta!==i.desde?' al '+fd(i.hasta):'')+'</td><td class="num">'+num(i.dias)+' día(s)</td><td>'+(i.estatus==='solicitada'?'<span class="st pa">Por autorizar</span>':i.estatus==='rechazada'?'<span class="st re">Rechazada</span>':'')+'</td><td class="dim">'+esc(i.motivo||'')+'</td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Sin registros.</p>')+
  (C.length?'<h4 style="margin:16px 0 6px">Capacitación</h4><div class="tbl"><table><tbody>'+C.map(function(c){return'<tr><td>'+esc((c.rh_cursos||{}).nombre||'')+'</td><td>'+fd((c.rh_cursos||{}).fecha)+'</td><td class="num">'+num((c.rh_cursos||{}).horas)+' h</td><td>'+(c.calificacion!=null?'Calif. '+num(c.calificacion):'')+'</td></tr>'}).join('')+'</tbody></table></div>':'')+
  '<div class="acts"><button class="btn ghost" id="fX">Cerrar</button>'+(p.estatus==='activo'?'<button class="btn ghost" id="fB">Dar de baja</button>':'<button class="btn ghost" id="fR">Reactivar</button>')+'<button class="btn ghost" id="fI">+ Vacaciones / incidencia</button><button class="btn" id="fE">Corregir datos</button></div>';
 var q=function(s){return o.querySelector(s)};q('#fX').onclick=function(){o.remove()};q('#fE').onclick=function(){o.remove();editarP(p)};q('#fI').onclick=function(){o.remove();nuevaInc(p.id)};
 if(q('#fB'))q('#fB').onclick=function(){o.remove();baja(p)};
 if(q('#fR'))q('#fR').onclick=async function(){if(!confirm('¿Reactivar a '+p.nombre+'?'))return;var r=await sb.from('rh_personal').update({estatus:'activo',fecha_baja:null,tipo_baja:null,motivo_baja:null}).eq('id',p.id);if(err(r))return;o.remove();await cargarP();personal()};
 q('#dF').onchange=async function(){var f=this.files[0];if(!f)return;var path=await subir(f,'personal/'+p.id);if(!path)return;var r=await sb.from('rh_docs').insert({personal_id:p.id,tipo:q('#dT').value,archivo:path,nombre:f.name,vence:q('#dV').value||null});if(err(r))return;aviso('Documento guardado','ok');o.remove();ficha(p)};
 [].forEach.call(o.querySelectorAll('[data-ver]'),function(a){a.onclick=function(){abrir(a.dataset.ver)}});
 [].forEach.call(o.querySelectorAll('[data-dd]'),function(b){b.onclick=async function(){if(!confirm('¿Quitar este documento del expediente?'))return;var d=D.find(function(x){return x.id===+b.dataset.dd});var r=await sb.from('rh_docs').delete().eq('id',d.id);if(err(r))return;if(d.archivo)await sb.storage.from('intranet').remove([d.archivo]);o.remove();ficha(p)}});
}
function baja(p){
 var o=modal('<span class="tag">Baja</span><h3>'+esc(p.nombre)+'</h3><div class="two"><div><label>Fecha de baja</label><input class="inp" type="date" id="bF" value="'+hoy()+'"></div><div><label>Tipo</label><select class="inp" id="bT"><option>Renuncia voluntaria</option><option>Despido</option><option>Término de contrato</option><option>Abandono de trabajo</option><option>Jubilación</option><option>Otro</option></select></div></div>'+
  '<label>Motivo</label><textarea class="inp" id="bM"></textarea><label><input type="checkbox" id="bR" checked> Se puede volver a contratar</label>'+
  '<div class="acts"><button class="btn ghost" id="bX">Cancelar</button><button class="btn" id="bG">Registrar baja</button></div>');
 o.querySelector('#bX').onclick=function(){o.remove()};
 o.querySelector('#bG').onclick=async function(){var r=await sb.from('rh_personal').update({estatus:'baja',fecha_baja:o.querySelector('#bF').value,tipo_baja:o.querySelector('#bT').value,motivo_baja:o.querySelector('#bM').value,recontratable:o.querySelector('#bR').checked}).eq('id',p.id);if(err(r))return;aviso('Baja registrada; se avisó a Dirección','ok');o.remove();await cargarP();personal()};
}
// Carga desde el Excel de la nómina (DATOS GENERALES u otro listado): reconoce las columnas por su encabezado
var MAPA={nombre:/^(nombre|nombre completo|trabajador|empleado|colaborador)/,num_empleado:/(^no\.?$|num|n[uú]mero|clave|id)/,puesto:/puesto|cargo/,area:/^[aá]rea/,departamento:/depto|departamento/,turno:/turno/,fecha_ingreso:/ingreso|alta|antig/,nss:/nss|imss|seguro/,rfc:/^rfc/,curp:/curp/,fecha_nacimiento:/nacim/,telefono:/tel|cel/,correo:/correo|mail/,domicilio:/domicilio|direcci/,tipo_sangre:/sangre/,escolaridad:/escolar|estudios/,jefe:/jefe|supervisor/};
function fechaX(v){if(v==null||v==='')return null;if(typeof v==='number'){var d=new Date(Math.round((v-25569)*864e5));return d.toISOString().slice(0,10)}var s=String(v).trim(),m=s.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{2,4})$/);if(m){var y=m[3].length===2?'20'+m[3]:m[3];return y+'-'+m[2].padStart(2,'0')+'-'+m[1].padStart(2,'0')}m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);return m?m[0]:null}
function importar(){
 var o=modal('<span class="tag">Cargar personal</span><h3>Desde el Excel de nómina</h3><p class="dim">Use el archivo de DATOS GENERALES de la nómina (o cualquier listado de personal). El sistema reconoce las columnas por su nombre: nombre, número, puesto, área, ingreso, NSS, RFC, CURP, etc. Los sueldos <b>no</b> se cargan. Si alguien ya existe (mismo NSS o mismo nombre), se actualizan sus datos.</p><label class="btn" style="cursor:pointer">Elegir archivo<input type="file" id="xF" accept=".xlsx,.xls,.csv" hidden></label><div id="xR" style="margin-top:12px"></div><div class="acts"><button class="btn ghost" id="xX">Cerrar</button></div>',true);
 o.querySelector('#xX').onclick=function(){o.remove()};
 o.querySelector('#xF').onchange=async function(){var f=this.files[0];if(!f)return;var wb=XLSX.read(await f.arrayBuffer());
  var mejor=null;wb.SheetNames.forEach(function(sn){var M=XLSX.utils.sheet_to_json(wb.Sheets[sn],{header:1,defval:''});for(var h=0;h<Math.min(15,M.length);h++){var cols={};(M[h]||[]).forEach(function(c,i){var t=String(c).trim().toLowerCase();Object.keys(MAPA).forEach(function(k){if(cols[k]==null&&t&&MAPA[k].test(t))cols[k]=i})});
   if(cols.nombre!=null){var n=Object.keys(cols).length;if(!mejor||n>mejor.n)mejor={sn:sn,M:M,h:h,cols:cols,n:n}}}});
  if(!mejor){o.querySelector('#xR').innerHTML='<div class="reco">No encontré una columna de nombre en el archivo.</div>';return}
  var filas=mejor.M.slice(mejor.h+1).map(function(r){var d={origen:'nomina'};Object.keys(mejor.cols).forEach(function(k){var v=r[mejor.cols[k]];d[k]=/fecha/.test(k)?fechaX(v):(v===''?null:String(v).trim())});if(d.nss)d.nss=d.nss.replace(/\D/g,'').padStart(11,'0');['rfc','curp'].forEach(function(k){if(d[k])d[k]=d[k].toUpperCase()});return d}).filter(function(d){return d.nombre&&d.nombre.length>3&&!/total/i.test(d.nombre)});
  o.querySelector('#xR').innerHTML='<p>Hoja <b>'+esc(mejor.sn)+'</b>: '+filas.length+' trabajadores. Columnas reconocidas: '+Object.keys(mejor.cols).map(function(k){return'<b>'+k.replace('_',' ')+'</b>'}).join(', ')+'.</p><div class="tbl" style="max-height:300px"><table><thead><tr><th>Nombre</th><th>Puesto</th><th>Área</th><th>Ingreso</th><th>NSS</th></tr></thead><tbody>'+filas.slice(0,200).map(function(d){return'<tr><td>'+esc(d.nombre)+'</td><td>'+esc(d.puesto||'')+'</td><td>'+esc(d.area||'')+'</td><td>'+fd(d.fecha_ingreso)+'</td><td>'+esc(d.nss||'')+'</td></tr>'}).join('')+'</tbody></table></div><button class="btn" id="xG" style="margin-top:10px">Cargar '+filas.length+' trabajadores</button>';
  o.querySelector('#xG').onclick=async function(){this.disabled=true;var nuevos=0,act=0;
   for(var i=0;i<filas.length;i++){var d=filas[i],ex=P.find(function(p){return(d.nss&&p.nss===d.nss)||p.nombre.trim().toLowerCase()===d.nombre.trim().toLowerCase()});
    if(ex){var ch={};Object.keys(d).forEach(function(k){if(d[k]!=null&&k!=='origen')ch[k]=d[k]});var r=await sb.from('rh_personal').update(ch).eq('id',ex.id);if(!err(r))act++}
    else{var r2=await sb.from('rh_personal').insert(d).select().single();if(!err(r2)){nuevos++;P.push(r2.data)}}this.textContent='Cargando '+(i+1)+' de '+filas.length+'…'}
   aviso(nuevos+' nuevos y '+act+' actualizados','ok');o.remove();await cargarP();personal()};
 };
}
function exportar(){var ws=XLSX.utils.json_to_sheet(P.map(function(p){var s=SAL[p.id],o={};CAMPOS.forEach(function(c){o[c[1]]=p[c[0]]||''});o['Estatus']=p.estatus;o['Fecha de baja']=p.fecha_baja||'';o['Vacaciones disponibles']=s?s.disponibles:'';return o}));var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Personal');XLSX.writeFile(wb,'Personal Capricornio '+hoy()+'.xlsx')}

// ================= Vacaciones e incidencias =================
var IN={mes:null,tipo:''};
async function incidencias(){
 var m=IN.mes||hoy().slice(0,7),a=m+'-01',d=new Date(+m.slice(0,4),+m.slice(5,7),0),b=m+'-'+String(d.getDate()).padStart(2,'0');
 var r=await sb.from('rh_incidencias').select('*').lte('desde',b).gte('hasta',a).order('desde');var L=r.data||[];
 var pend=(await sb.from('rh_incidencias').select('*').eq('estatus','solicitada').order('desde')).data||[];
 var F=L.filter(function(x){return!IN.tipo||x.tipo===IN.tipo}),cnt={};L.filter(function(x){return x.estatus!=='rechazada'}).forEach(function(x){cnt[x.tipo]=(cnt[x.tipo]||0)+Number(x.dias)});
 var hoyS=hoy(),fuera=L.filter(function(x){return x.estatus==='aprobada'&&x.desde<=hoyS&&x.hasta>=hoyS});
 var bajos=Object.values(SAL).filter(function(s){return s.disponibles>0&&new Date(new Date(s.aniversario).setFullYear(new Date(s.aniversario).getFullYear()+1))-new Date()<60*864e5}).sort(function(x,y){return y.disponibles-x.disponibles});
 $('rhB').innerHTML='<div class="fbar"><label>Mes</label><input class="inp" type="month" id="iM" value="'+m+'"><select class="inp" id="iT"><option value="">Todo</option>'+Object.keys(TIPOS).map(function(k){return'<option value="'+k+'"'+(IN.tipo===k?' selected':'')+'>'+TIPOS[k]+'</option>'}).join('')+'</select><span style="flex:1"></span><button class="btn sm" id="iN">+ Registrar</button></div>'+
  '<div class="kpis">'+['vacaciones','falta','retardo','incapacidad'].map(function(k){return'<div class="kpi"><p>'+TIPOS[k]+'</p><h3>'+num(cnt[k]||0)+'</h3><small>'+(k==='retardo'?'veces':'días')+' en el mes</small></div>'}).join('')+'</div>'+
  (pend.length?'<div class="ch" style="margin-bottom:14px"><h4>Por autorizar ('+pend.length+')</h4>'+pend.map(function(x){var p=per(x.personal_id)||{},s=SAL[x.personal_id];return'<div class="rf-al" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="flex:1"><b>'+esc(p.nombre||'')+'</b> · '+esc(TIPOS[x.tipo])+' · '+fd(x.desde)+(x.hasta!==x.desde?' al '+fd(x.hasta):'')+' · '+num(x.dias)+' día(s)'+(x.tipo==='vacaciones'&&s?' · le quedan '+num(s.disponibles):'')+(x.motivo?'<br><span class="dim">'+esc(x.motivo)+'</span>':'')+'</span><button class="btn sm" data-ok="'+x.id+'">Autorizar</button><button class="btn ghost sm" data-no="'+x.id+'">Rechazar</button></div>'}).join('')+'</div>':'')+
  (fuera.length?'<div class="reco" style="margin-bottom:14px"><b>Hoy no están:</b> '+fuera.map(function(x){return esc((per(x.personal_id)||{}).nombre||'')+' ('+esc(TIPOS[x.tipo].toLowerCase())+')'}).join(', ')+'</div>':'')+
  '<div class="tbl"><table><thead><tr><th>Trabajador</th><th>Tipo</th><th>Fechas</th><th class="num">Días</th><th>Estatus</th><th>Motivo / folio</th><th></th></tr></thead><tbody>'+
  (F.map(function(x){var p=per(x.personal_id)||{};return'<tr><td><b>'+esc(p.nombre||'')+'</b><br><span class="dim">'+esc(p.area||'')+'</span></td><td>'+esc(TIPOS[x.tipo])+'</td><td>'+fd(x.desde)+(x.hasta!==x.desde?' al '+fd(x.hasta):'')+'</td><td class="num">'+num(x.dias)+'</td><td>'+({aprobada:'<span class="st ac">Aprobada</span>',solicitada:'<span class="st pa">Por autorizar</span>',rechazada:'<span class="st re">Rechazada</span>'}[x.estatus])+'</td><td class="dim">'+esc(x.motivo||'')+(x.folio?' · folio '+esc(x.folio):'')+(x.archivo?' <a class="lnk" data-ver="'+esc(x.archivo)+'" style="cursor:pointer">📄</a>':'')+'</td><td><button class="lnk" data-del="'+x.id+'">Quitar</button></td></tr>'}).join('')||'<tr><td colspan="7" class="dim">Nada en el mes.</td></tr>')+'</tbody></table></div>'+
  (bajos.length?'<div class="ch" style="margin-top:14px"><h4>Vacaciones por vencer</h4><p class="dim">Personas con días disponibles cuyo año de servicio termina en menos de 60 días.</p>'+bajos.slice(0,20).map(function(s){var p=per(s.personal_id)||{};return'<div class="rf-al"><b>'+esc(p.nombre||'')+'</b> · '+num(s.disponibles)+' día(s) · su aniversario es el '+fd(new Date(new Date(s.aniversario).setFullYear(new Date(s.aniversario).getFullYear()+1)).toISOString())+'</div>'}).join('')+'</div>':'');
 $('iM').onchange=function(){IN.mes=this.value;incidencias()};$('iT').onchange=function(){IN.tipo=this.value;incidencias()};$('iN').onclick=function(){nuevaInc(null)};
 [].forEach.call($('rhB').querySelectorAll('[data-ok],[data-no]'),function(b){b.onclick=async function(){var ok=!!b.dataset.ok;var r=await sb.from('rh_incidencias').update({estatus:ok?'aprobada':'rechazada',aprobado_por:A.me().user_id}).eq('id',+(b.dataset.ok||b.dataset.no));if(err(r))return;await cargarP();incidencias()}});
 [].forEach.call($('rhB').querySelectorAll('[data-del]'),function(b){b.onclick=async function(){if(!confirm('¿Quitar este registro?'))return;var r=await sb.from('rh_incidencias').delete().eq('id',+b.dataset.del);if(err(r))return;await cargarP();incidencias()}});
 [].forEach.call($('rhB').querySelectorAll('[data-ver]'),function(a){a.onclick=function(){abrir(a.dataset.ver)}});
}
function nuevaInc(pid){
 var o=modal('<span class="tag">Vacaciones e incidencias</span><h3>Registrar</h3><label>Trabajador</label>'+selPer('nP',pid,true)+'<div id="nS" class="dim" style="margin:4px 0 8px"></div>'+
  '<div class="two"><div><label>Tipo</label><select class="inp" id="nT">'+Object.keys(TIPOS).map(function(k){return'<option value="'+k+'">'+TIPOS[k]+'</option>'}).join('')+'</select></div><div><label>Estatus</label><select class="inp" id="nE"><option value="aprobada">Aprobada</option><option value="solicitada">Por autorizar (avisa a Dirección)</option></select></div></div>'+
  '<div class="two"><div><label>Desde</label><input class="inp" type="date" id="nD" value="'+hoy()+'"></div><div><label>Hasta</label><input class="inp" type="date" id="nH" value="'+hoy()+'"></div></div>'+
  '<div class="two"><div><label>Días (sin contar domingos)</label><input class="inp" type="number" step="0.5" id="nN" value="1"></div><div><label>Folio (incapacidad)</label><input class="inp" id="nF"></div></div>'+
  '<label>Motivo / comentario</label><input class="inp" id="nM"><label class="btn ghost sm" style="cursor:pointer;margin-top:8px">Adjuntar comprobante<input type="file" id="nA" hidden></label> <span id="nAn" class="dim"></span>'+
  '<div class="acts"><button class="btn ghost" id="nX">Cancelar</button><button class="btn" id="nG">Guardar</button></div>');
 var q=function(s){return o.querySelector(s)};
 function sal(){var s=SAL[+q('#nP').value];q('#nS').textContent=s?'Vacaciones: le quedan '+num(s.disponibles)+' de '+s.derecho+' días ('+s.anios+' año(s) de antigüedad).':''}
 function dias(){q('#nN').value=diasEntre(q('#nD').value,q('#nH').value||q('#nD').value)}
 q('#nP').onchange=sal;sal();q('#nD').onchange=function(){if(q('#nH').value<q('#nD').value)q('#nH').value=q('#nD').value;dias()};q('#nH').onchange=dias;
 q('#nA').onchange=function(){q('#nAn').textContent=this.files[0]?this.files[0].name:''};
 q('#nX').onclick=function(){o.remove()};
 q('#nG').onclick=async function(){var pid2=+q('#nP').value;if(!pid2)return aviso('Elija al trabajador','err');var s=SAL[pid2],n=Number(q('#nN').value)||1;
  if(q('#nT').value==='vacaciones'&&s&&n>s.disponibles&&!confirm('Solo le quedan '+num(s.disponibles)+' días de vacaciones. ¿Registrar de todos modos?'))return;
  this.disabled=true;var path=null,f=q('#nA').files[0];if(f){path=await subir(f,'incidencias/'+pid2);if(!path){this.disabled=false;return}}
  var r=await sb.from('rh_incidencias').insert({personal_id:pid2,tipo:q('#nT').value,estatus:q('#nE').value,desde:q('#nD').value,hasta:q('#nH').value||q('#nD').value,dias:n,folio:q('#nF').value||null,motivo:q('#nM').value||null,archivo:path,aprobado_por:q('#nE').value==='aprobada'?A.me().user_id:null});
  this.disabled=false;if(err(r))return;aviso('Registrado','ok');o.remove();await cargarP();if(TAB==='inc')incidencias();else personal()};
}

// ================= Capacitación =================
async function capacitacion(){
 var C=(await sb.from('rh_cursos').select('*,rh_curso_asist(*)').order('fecha',{ascending:false})).data||[];
 var anio=String(new Date().getFullYear()),CA=C.filter(function(c){return String(c.fecha||'').slice(0,4)===anio}),horas=CA.reduce(function(a,c){return a+Number(c.horas||0)*((c.rh_curso_asist||[]).length||1)},0);
 var act=P.filter(function(p){return p.estatus==='activo'}),con={};CA.forEach(function(c){(c.rh_curso_asist||[]).forEach(function(x){con[x.personal_id]=1})});
 $('rhB').innerHTML='<div class="kpis"><div class="kpi"><p>Cursos '+anio+'</p><h3>'+CA.length+'</h3></div><div class="kpi"><p>Horas-persona '+anio+'</p><h3>'+num(horas)+'</h3></div><div class="kpi"><p>Personal capacitado '+anio+'</p><h3>'+Object.keys(con).length+' de '+act.length+'</h3></div><div class="kpi"><p>Con DC-3</p><h3>'+CA.filter(function(c){return c.dc3}).length+'</h3><small>cursos</small></div></div>'+
  '<div class="fbar"><span style="flex:1"></span><button class="btn sm" id="cN">+ Curso</button></div>'+
  '<div class="tbl"><table><thead><tr><th>Fecha</th><th>Curso</th><th>Tipo</th><th>Instructor</th><th class="num">Horas</th><th class="num">Asistentes</th><th>DC-3</th></tr></thead><tbody>'+
  (C.map(function(c){return'<tr class="ck" data-c="'+c.id+'"><td>'+fd(c.fecha)+'</td><td><b>'+esc(c.nombre)+'</b>'+(c.tema?'<br><span class="dim">'+esc(c.tema)+'</span>':'')+'</td><td>'+esc(c.tipo||'')+'</td><td>'+esc(c.instructor||'')+'</td><td class="num">'+num(c.horas)+'</td><td class="num">'+(c.rh_curso_asist||[]).length+'</td><td>'+(c.dc3?'Sí':'')+'</td></tr>'}).join('')||'<tr><td colspan="7" class="dim">Sin cursos registrados.</td></tr>')+'</tbody></table></div>'+
  (act.length?'<div class="ch" style="margin-top:14px"><h4>Sin capacitación en '+anio+' ('+act.filter(function(p){return!con[p.id]}).length+')</h4><p class="dim">'+act.filter(function(p){return!con[p.id]}).slice(0,80).map(function(p){return esc(p.nombre)}).join(' · ')+'</p></div>':'');
 $('cN').onclick=function(){curso(null)};
 $('rhB').querySelector('tbody').onclick=function(e){var tr=e.target.closest('tr[data-c]');if(tr)curso(C.find(function(c){return c.id===+tr.dataset.c}))};
}
function curso(c){
 var asis={};((c&&c.rh_curso_asist)||[]).forEach(function(x){asis[x.personal_id]=x});
 var o=modal('<span class="tag">Capacitación</span><h3>'+(c?esc(c.nombre):'Nuevo curso')+'</h3>'+
  '<div class="two"><div><label>Nombre del curso</label><input class="inp" id="cNo" value="'+esc(c?c.nombre:'')+'"></div><div><label>Fecha</label><input class="inp" type="date" id="cF" value="'+(c?c.fecha||'':hoy())+'"></div></div>'+
  '<div class="two"><div><label>Tipo</label><select class="inp" id="cT"><option'+(c&&c.tipo==='interna'?' selected':'')+'>interna</option><option'+(c&&c.tipo==='externa'?' selected':'')+'>externa</option></select></div><div><label>Instructor</label><input class="inp" id="cI" value="'+esc(c?c.instructor||'':'')+'"></div></div>'+
  '<div class="two"><div><label>Horas</label><input class="inp" type="number" step="0.5" id="cH" value="'+(c?c.horas||'':'')+'"></div><div><label>Tema / área</label><input class="inp" id="cTe" value="'+esc(c?c.tema||'':'')+'"></div></div>'+
  '<label><input type="checkbox" id="cD"'+(c&&c.dc3?' checked':'')+'> Se entrega constancia DC-3</label>'+
  '<h4 style="margin:14px 0 6px">Asistentes</h4><input class="inp" id="cB" placeholder="Filtrar por nombre o área…" style="margin-bottom:8px"><div class="rh-asis">'+P.filter(function(p){return p.estatus==='activo'||asis[p.id]}).map(function(p){var a=asis[p.id];return'<label data-n="'+esc((p.nombre+' '+(p.area||'')).toLowerCase())+'"><input type="checkbox" data-p="'+p.id+'"'+(a?' checked':'')+'> '+esc(p.nombre)+' <span class="dim">'+esc(p.area||'')+'</span><input class="inp" type="number" step="0.1" placeholder="Calif." data-cal="'+p.id+'" value="'+(a&&a.calificacion!=null?a.calificacion:'')+'"></label>'}).join('')+'</div>'+
  '<div class="acts"><button class="btn ghost" id="cX">Cancelar</button>'+(c?'<button class="btn ghost" id="cDel">Borrar curso</button>':'')+'<button class="btn" id="cG">Guardar</button></div>',true);
 var q=function(s){return o.querySelector(s)};q('#cX').onclick=function(){o.remove()};
 q('#cB').oninput=function(){var v=this.value.toLowerCase();[].forEach.call(o.querySelectorAll('.rh-asis label'),function(l){l.style.display=!v||l.dataset.n.indexOf(v)>=0?'':'none'})};
 if(q('#cDel'))q('#cDel').onclick=async function(){if(!confirm('¿Borrar este curso y su lista de asistentes?'))return;var r=await sb.from('rh_cursos').delete().eq('id',c.id);if(err(r))return;o.remove();capacitacion()};
 q('#cG').onclick=async function(){var d={nombre:q('#cNo').value.trim(),fecha:q('#cF').value||null,tipo:q('#cT').value,instructor:q('#cI').value||null,horas:Number(q('#cH').value)||null,tema:q('#cTe').value||null,dc3:q('#cD').checked};if(!d.nombre)return aviso('Escriba el nombre del curso','err');
  this.disabled=true;var r=c?await sb.from('rh_cursos').update(d).eq('id',c.id).select().single():await sb.from('rh_cursos').insert(d).select().single();if(err(r)){this.disabled=false;return}var cid=r.data.id;
  var sel=[].filter.call(o.querySelectorAll('[data-p]'),function(x){return x.checked}).map(function(x){var cal=o.querySelector('[data-cal="'+x.dataset.p+'"]').value;return{curso_id:cid,personal_id:+x.dataset.p,calificacion:cal===''?null:Number(cal)}});
  await sb.from('rh_curso_asist').delete().eq('curso_id',cid);if(sel.length){var r2=await sb.from('rh_curso_asist').insert(sel);if(err(r2)){this.disabled=false;return}}
  aviso('Curso guardado','ok');o.remove();capacitacion()};
}

// ================= Reclutamiento =================
async function reclutamiento(){
 var r=await Promise.all([sb.from('rh_vacantes').select('*').order('fecha',{ascending:false}),sb.from('rh_candidatos').select('*').order('creado',{ascending:false})]);var V=r[0].data||[],C=r[1].data||[];
 var ab=V.filter(function(v){return v.estatus==='abierta'});
 $('rhB').innerHTML='<div class="kpis"><div class="kpi"><p>Vacantes abiertas</p><h3>'+ab.length+'</h3><small>'+ab.reduce(function(a,v){return a+(v.cantidad||1)},0)+' plazas</small></div><div class="kpi"><p>Candidatos en proceso</p><h3>'+C.filter(function(c){return/recibido|entrevista|evaluacion/.test(c.etapa)}).length+'</h3></div><div class="kpi"><p>Contratados</p><h3>'+C.filter(function(c){return c.etapa==='contratado'}).length+'</h3></div></div>'+
  '<div class="fbar"><span style="flex:1"></span><button class="btn ghost sm" id="vC">+ Candidato</button><button class="btn sm" id="vN">+ Vacante</button></div>'+
  (V.length?V.map(function(v){var L=C.filter(function(c){return c.vacante_id===v.id});return'<div class="ch" style="margin-bottom:12px"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><h4 style="margin:0;flex:1">'+esc(v.puesto)+' <span class="dim">· '+esc(v.area||'')+' · '+(v.cantidad||1)+' plaza(s) · desde '+fd(v.fecha)+'</span></h4>'+({abierta:'<span class="st ac">Abierta</span>',cubierta:'<span class="st te">Cubierta</span>',cancelada:'<span class="st re">Cancelada</span>'}[v.estatus])+'<button class="btn ghost sm" data-ev="'+v.id+'">Editar</button></div>'+
   (L.length?'<div class="rh-kan">'+Object.keys(ETAPAS).map(function(e){var LL=L.filter(function(c){return c.etapa===e});return'<div><b>'+ETAPAS[e]+' ('+LL.length+')</b>'+LL.map(function(c){return'<div class="rh-card" data-cc="'+c.id+'">'+esc(c.nombre)+'<br><span class="dim">'+esc(c.telefono||'')+'</span></div>'}).join('')+'</div>'}).join('')+'</div>':'<p class="dim">Sin candidatos.</p>')+'</div>'}).join(''):'<div class="empty">Sin vacantes registradas.</div>');
 $('vN').onclick=function(){vacante(null)};$('vC').onclick=function(){candidato(null,V)};
 [].forEach.call($('rhB').querySelectorAll('[data-ev]'),function(b){b.onclick=function(){vacante(V.find(function(v){return v.id===+b.dataset.ev}))}});
 [].forEach.call($('rhB').querySelectorAll('[data-cc]'),function(b){b.onclick=function(){candidato(C.find(function(c){return c.id===+b.dataset.cc}),V)}});
}
function vacante(v){
 var o=modal('<span class="tag">Vacante</span><h3>'+(v?esc(v.puesto):'Nueva vacante')+'</h3><div class="two"><div><label>Puesto</label><input class="inp" id="vP" value="'+esc(v?v.puesto:'')+'"></div><div><label>Área</label><input class="inp" id="vA" value="'+esc(v?v.area||'':'')+'"></div></div>'+
  '<div class="two"><div><label>Plazas</label><input class="inp" type="number" id="vQ" value="'+(v?v.cantidad:1)+'"></div><div><label>Estatus</label><select class="inp" id="vE">'+['abierta','cubierta','cancelada'].map(function(e){return'<option'+(v&&v.estatus===e?' selected':'')+'>'+e+'</option>'}).join('')+'</select></div></div>'+
  '<label>Motivo (nueva plaza, reemplazo de…)</label><input class="inp" id="vM" value="'+esc(v?v.motivo||'':'')+'"><label>Notas</label><textarea class="inp" id="vNo">'+esc(v?v.notas||'':'')+'</textarea><div class="acts"><button class="btn ghost" id="vX">Cancelar</button><button class="btn" id="vG">Guardar</button></div>');
 var q=function(s){return o.querySelector(s)};q('#vX').onclick=function(){o.remove()};
 q('#vG').onclick=async function(){var d={puesto:q('#vP').value.trim(),area:q('#vA').value||null,cantidad:+q('#vQ').value||1,estatus:q('#vE').value,motivo:q('#vM').value||null,notas:q('#vNo').value||null};if(!d.puesto)return aviso('Escriba el puesto','err');var r=v?await sb.from('rh_vacantes').update(d).eq('id',v.id):await sb.from('rh_vacantes').insert(d);if(err(r))return;o.remove();reclutamiento()};
}
function candidato(c,V){
 var o=modal('<span class="tag">Candidato</span><h3>'+(c?esc(c.nombre):'Nuevo candidato')+'</h3><div class="two"><div><label>Nombre</label><input class="inp" id="kN" value="'+esc(c?c.nombre:'')+'"></div><div><label>Vacante</label><select class="inp" id="kV"><option value="">—</option>'+V.map(function(v){return'<option value="'+v.id+'"'+(c&&c.vacante_id===v.id?' selected':'')+'>'+esc(v.puesto)+'</option>'}).join('')+'</select></div></div>'+
  '<div class="two"><div><label>Teléfono</label><input class="inp" id="kT" value="'+esc(c?c.telefono||'':'')+'"></div><div><label>Correo</label><input class="inp" id="kC" value="'+esc(c?c.correo||'':'')+'"></div></div>'+
  '<div class="two"><div><label>Etapa</label><select class="inp" id="kE">'+Object.keys(ETAPAS).map(function(e){return'<option value="'+e+'"'+(c&&c.etapa===e?' selected':'')+'>'+ETAPAS[e]+'</option>'}).join('')+'</select></div><div><label>¿Cómo llegó?</label><input class="inp" id="kF" value="'+esc(c?c.fuente||'':'')+'" placeholder="Recomendado, Facebook, bolsa de trabajo…"></div></div>'+
  '<label>Notas de entrevista</label><textarea class="inp" id="kO">'+esc(c?c.notas||'':'')+'</textarea>'+(c&&c.cv?'<p><a class="lnk" id="kCv" style="cursor:pointer">📄 Ver CV</a></p>':'')+'<label class="btn ghost sm" style="cursor:pointer">'+(c&&c.cv?'Cambiar CV':'Subir CV')+'<input type="file" id="kA" hidden></label>'+
  '<div class="acts"><button class="btn ghost" id="kX">Cancelar</button>'+(c&&c.etapa==='contratado'&&!c.personal_id?'<button class="btn ghost" id="kAlta">Dar de alta como personal</button>':'')+'<button class="btn" id="kG">Guardar</button></div>');
 var q=function(s){return o.querySelector(s)};q('#kX').onclick=function(){o.remove()};if(q('#kCv'))q('#kCv').onclick=function(){abrir(c.cv)};
 if(q('#kAlta'))q('#kAlta').onclick=async function(){var v=V.find(function(x){return x.id===c.vacante_id})||{};var r=await sb.from('rh_personal').insert({nombre:c.nombre,telefono:c.telefono,correo:c.correo,puesto:v.puesto||null,area:v.area||null,fecha_ingreso:hoy()}).select().single();if(err(r))return;await sb.from('rh_candidatos').update({personal_id:r.data.id}).eq('id',c.id);aviso('Dado de alta; complete su expediente','ok');o.remove();await cargarP();TAB='per';ficha(r.data)};
 q('#kG').onclick=async function(){var d={nombre:q('#kN').value.trim(),vacante_id:+q('#kV').value||null,telefono:q('#kT').value||null,correo:q('#kC').value||null,etapa:q('#kE').value,fuente:q('#kF').value||null,notas:q('#kO').value||null};if(!d.nombre)return aviso('Escriba el nombre','err');
  var f=q('#kA').files[0];if(f){var p=await subir(f,'candidatos');if(!p)return;d.cv=p}var r=c?await sb.from('rh_candidatos').update(d).eq('id',c.id):await sb.from('rh_candidatos').insert(d);if(err(r))return;o.remove();reclutamiento()};
}

// ================= Puestos (perfil de puesto) =================
async function puestos(){
 var L=(await sb.from('rh_puestos').select('*').order('puesto')).data||[],ocup={};P.filter(function(p){return p.estatus==='activo'&&p.puesto}).forEach(function(p){ocup[p.puesto]=(ocup[p.puesto]||0)+1});
 var sinPerfil=Object.keys(ocup).filter(function(k){return!L.some(function(x){return x.puesto===k})});
 $('rhB').innerHTML='<div class="fbar"><span class="dim">Perfil de cada puesto: objetivo, funciones, requisitos y competencias.</span><span style="flex:1"></span><button class="btn sm" id="uN">+ Perfil de puesto</button></div>'+
  (sinPerfil.length?'<div class="reco" style="margin-bottom:12px">Puestos con personal y sin perfil: '+sinPerfil.map(function(s){return'<a class="lnk" data-np="'+esc(s)+'" style="cursor:pointer"><b>'+esc(s)+'</b></a>'}).join(', ')+'</div>':'')+
  '<div class="tbl"><table><thead><tr><th>Puesto</th><th>Área</th><th>Reporta a</th><th class="num">Personas</th><th>Actualizado</th></tr></thead><tbody>'+(L.map(function(u){return'<tr class="ck" data-u="'+u.id+'"><td><b>'+esc(u.puesto)+'</b></td><td>'+esc(u.area||'')+'</td><td>'+esc(u.jefe_puesto||'')+'</td><td class="num">'+(ocup[u.puesto]||0)+'</td><td>'+fd(u.actualizado)+'</td></tr>'}).join('')||'<tr><td colspan="5" class="dim">Sin perfiles.</td></tr>')+'</tbody></table></div>';
 $('uN').onclick=function(){puesto(null)};[].forEach.call($('rhB').querySelectorAll('[data-np]'),function(a){a.onclick=function(){puesto({puesto:a.dataset.np})}});
 $('rhB').querySelector('tbody').onclick=function(e){var tr=e.target.closest('tr[data-u]');if(tr)puesto(L.find(function(x){return x.id===+tr.dataset.u}))};
}
function puesto(u){
 var F=[['puesto','Puesto'],['area','Área'],['jefe_puesto','Reporta a (puesto)'],['escolaridad','Escolaridad'],['experiencia','Experiencia'],['objetivo','Objetivo del puesto',1],['funciones','Funciones',1],['requisitos','Requisitos',1],['competencias','Competencias / habilidades',1]];
 var o=modal('<span class="tag">Perfil de puesto</span><h3>'+esc(u&&u.puesto||'Nuevo')+'</h3>'+F.map(function(f){var v=u?u[f[0]]||'':'';return'<label>'+f[1]+'</label>'+(f[2]?'<textarea class="inp" data-k="'+f[0]+'">'+esc(v)+'</textarea>':'<input class="inp" data-k="'+f[0]+'" value="'+esc(v)+'">')}).join('')+
  '<div class="acts"><button class="btn ghost" id="uX">Cancelar</button>'+(u&&u.id?'<button class="btn ghost" id="uP">Imprimir</button>':'')+'<button class="btn" id="uG">Guardar</button></div>',true);
 var q=function(s){return o.querySelector(s)};q('#uX').onclick=function(){o.remove()};
 if(q('#uP'))q('#uP').onclick=function(){var w=window.open('','_blank');w.document.write('<!DOCTYPE html><html><head><meta charset="utf-8"><title>Perfil de puesto '+esc(u.puesto)+'</title><style>body{font-family:Arial;margin:30px;font-size:12px}td,th{border:1px solid #444;padding:6px;vertical-align:top;text-align:left}table{border-collapse:collapse;width:100%}th{background:#eee;width:28%}</style></head><body><h2>PERFIL DE PUESTO · OLEOHIDRÁULICA ESPECIALIZADA DE IRAPUATO</h2><table>'+F.map(function(f){return'<tr><th>'+f[1]+'</th><td style="white-space:pre-wrap">'+esc(u[f[0]]||'')+'</td></tr>'}).join('')+'</table><br><br>Elaboró: ________________ &nbsp; Autorizó: ________________</body></html>');w.document.close();setTimeout(function(){w.print()},400)};
 q('#uG').onclick=async function(){var d={actualizado:new Date().toISOString()};[].forEach.call(o.querySelectorAll('[data-k]'),function(i){d[i.dataset.k]=i.value.trim()||null});if(!d.puesto)return aviso('Escriba el puesto','err');var r=u&&u.id?await sb.from('rh_puestos').update(d).eq('id',u.id):await sb.from('rh_puestos').insert(d);if(err(r))return;o.remove();puestos()};
}

// ================= Indicadores =================
async function indicadores(){
 var y=new Date().getFullYear(),ini=y+'-01-01',I=(await sb.from('rh_incidencias').select('*').gte('desde',ini).neq('estatus','rechazada')).data||[];
 var act=P.filter(function(p){return p.estatus==='activo'}),bajasA=P.filter(function(p){return p.estatus==='baja'&&String(p.fecha_baja||'').slice(0,4)===String(y)}),altasA=P.filter(function(p){return String(p.fecha_ingreso||'').slice(0,4)===String(y)});
 var prom=(act.length+bajasA.length)||1,rot=bajasA.length/prom*100,dLab=Math.max(1,Math.round((new Date()-new Date(ini))/864e5*6/7));
 var faltas=I.filter(function(x){return x.tipo==='falta'}).reduce(function(a,x){return a+Number(x.dias)},0),inc=I.filter(function(x){return x.tipo==='incapacidad'}).reduce(function(a,x){return a+Number(x.dias)},0),aus=act.length?(faltas+inc)/(act.length*dLab)*100:0;
 var porArea={};act.forEach(function(p){porArea[p.area||'Sin área']=(porArea[p.area||'Sin área']||0)+1});
 var mot={};bajasA.forEach(function(p){mot[p.tipo_baja||'Sin dato']=(mot[p.tipo_baja||'Sin dato']||0)+1});
 var ant=[0,0,0,0];act.forEach(function(p){if(!p.fecha_ingreso)return;var a=(new Date()-new Date(p.fecha_ingreso))/(365.25*864e5);ant[a<1?0:a<3?1:a<5?2:3]++});
 var falt={};I.filter(function(x){return x.tipo==='falta'||x.tipo==='retardo'}).forEach(function(x){falt[x.personal_id]=(falt[x.personal_id]||0)+Number(x.dias)});
 function barrasH(o){var mx=Math.max.apply(null,Object.values(o).concat([1]));return Object.keys(o).sort(function(a,b){return o[b]-o[a]}).map(function(k){return'<div class="rh-hb"><span>'+esc(k)+'</span><i style="width:'+Math.max(2,o[k]/mx*100)+'%"></i><b>'+num(o[k])+'</b></div>'}).join('')||'<p class="dim">Sin datos.</p>'}
 $('rhB').innerHTML='<div class="kpis"><div class="kpi"><p>Plantilla activa</p><h3>'+act.length+'</h3></div><div class="kpi"><p>Rotación '+y+'</p><h3>'+num(rot)+' %</h3><small>'+bajasA.length+' bajas · '+altasA.length+' altas</small></div><div class="kpi"><p>Ausentismo '+y+'</p><h3>'+num(aus)+' %</h3><small>'+num(faltas)+' días de falta · '+num(inc)+' de incapacidad</small></div><div class="kpi"><p>Vacaciones tomadas '+y+'</p><h3>'+num(I.filter(function(x){return x.tipo==='vacaciones'}).reduce(function(a,x){return a+Number(x.dias)},0))+'</h3><small>días</small></div></div>'+
  '<div class="charts"><div class="ch"><h4>Personal por área</h4>'+barrasH(porArea)+'</div><div class="ch"><h4>Antigüedad</h4>'+barrasH({'Menos de 1 año':ant[0],'1 a 3 años':ant[1],'3 a 5 años':ant[2],'Más de 5 años':ant[3]})+'</div></div>'+
  '<div class="charts"><div class="ch"><h4>Motivos de baja '+y+'</h4>'+barrasH(mot)+'</div><div class="ch"><h4>Más faltas y retardos '+y+'</h4>'+barrasH(Object.keys(falt).sort(function(a,b){return falt[b]-falt[a]}).slice(0,10).reduce(function(o,k){o[(per(+k)||{}).nombre||k]=falt[k];return o},{}))+'</div></div>';
}

var st=document.createElement('style');st.textContent='.rh-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:10px}.rh-kv{display:grid;grid-template-columns:minmax(130px,auto) 1fr;gap:6px 14px;font-size:.88rem;margin-top:10px}.rh-kv>div:nth-child(odd){color:var(--tx3)}'+
 '.rh-asis{max-height:320px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:6px}.rh-asis label{display:flex;gap:8px;align-items:center;padding:5px 6px;border-bottom:1px solid var(--line);font-size:.88rem}.rh-asis label .inp{width:80px;margin-left:auto;padding:4px 8px}'+
 '.rh-kan{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:10px}.rh-kan>div{background:rgba(127,127,127,.06);border-radius:10px;padding:8px;font-size:.82rem}.rh-card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px;margin-top:6px;cursor:pointer}'+
 '.rh-hb{display:grid;grid-template-columns:minmax(110px,35%) 1fr 46px;gap:8px;align-items:center;font-size:.84rem;margin-bottom:6px}.rh-hb i{display:block;height:12px;background:var(--or);border-radius:4px}.rh-hb b{text-align:right}';document.head.appendChild(st);
window.RH={render:render};
})();
