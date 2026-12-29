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
  '<div class="tabs" id="rhT">'+[['per','Personal y contratos'],['vac','Vacaciones'],['inc','Incidencias'],['cap','Capacitación'],['iso','Temas ISO'],['carp','Carpetas ISO'],['rec','Reclutamiento'],['pue','Puestos'],['ind','Indicadores']].map(function(t){return'<div class="tab'+(t[0]===TAB?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('')+'</div><div id="rhB"><div class="empty">Cargando…</div></div>';
 $('rhT').onclick=function(e){var t=e.target.closest('.tab');if(t){TAB=t.dataset.t;render(A)}};
 await Promise.all([cargarP(),cargarC()]);
 ({carp:function(){CARPETAS.render(A,$('rhB'),'rh')},iso:function(){RHISO.render({sb:sb,esc:esc,$:$,P:function(){return P},per:per,selPer:selPer,modal:modal,aviso:aviso,err:err,fd:fd,hoy:hoy,esDir:A.esDir,me:A.me,curso:curso})},per:personal,vac:vacaciones,inc:incidencias,cap:capacitacion,rec:reclutamiento,pue:puestos,ind:indicadores}[TAB])();
}

// ================= Personal (tarjetas con semáforo de contrato) =================
var C=[],EMPRESAS=['Oleohidráulica Especializada de Irapuato S.A. de C.V.','Cooperativa Oleohidráulica S.C. de R.L. de C.V.','Inmobiliaria Corazón de Plata S.A.P.I. de C.V.','Claudia Eugenia Hernández Gamboa (Refacciones)'];
var EMP_CORTO={'Oleohidráulica Especializada de Irapuato S.A. de C.V.':'Oleohidráulica','Cooperativa Oleohidráulica S.C. de R.L. de C.V.':'Cooperativa','Inmobiliaria Corazón de Plata S.A.P.I. de C.V.':'Inmobiliaria','Claudia Eugenia Hernández Gamboa (Refacciones)':'Refacciones'};
var DOC_REQ=['INE','CURP','RFC (constancia de situación fiscal)','NSS','Acta de nacimiento','Comprobante de domicilio','Aviso de alta IMSS'];
var TIPOC=['Determinado','Indeterminado','Periodo de prueba','Capacitación inicial','Obra determinada'];
var DOCN={};
Q.grupo=Q.grupo||'';Q.emp=Q.emp||'';Q.sem=Q.sem||'';
async function cargarC(){var r=await sb.from('rh_contratos').select('*').order('inicio',{ascending:false});C=r.data||[];
 var d=await sb.from('rh_docs').select('personal_id,tipo');DOCN={};(d.data||[]).forEach(function(x){(DOCN[x.personal_id]=DOCN[x.personal_id]||{})[x.tipo]=1})}
function cAct(pid){return C.find(function(c){return c.personal_id===pid&&c.estado==='actual'})}
function dHasta(f){if(!f)return null;return Math.round((new Date(f+'T00:00:00')-new Date(hoy()+'T00:00:00'))/864e5)}
// Mismo criterio que rh_contrato_estado() en la base
function semaforo(p){
 if(p.estatus==='baja')return{k:'baja',c:'gr',t:'Baja '+fd(p.fecha_baja)};
 var c=cAct(p.id),dec=c&&c.decision,n=dHasta(p.fin_contrato);
 if(p.tipo_contrato==='Indeterminado')return{k:'indeterminado',c:'ok',t:'Indeterminado'};
 if(!p.fin_contrato)return{k:'sin_fecha',c:'gr',t:'Sin contrato registrado'};
 if(n<0)return{k:'vencido',c:'bad',t:'Venció hace '+(-n)+' día(s)'};
 if(n<=15&&!dec)return{k:'por_decidir',c:'bad',t:(n===0?'Vence hoy':'Vence en '+n+' día(s)')+' · Dirección decide'};
 if(n<=15)return{k:'por_renovar',c:'wa',t:'Vence en '+n+' día(s) · '+({renovar:'renovar',indeterminado:'pasa a indeterminado',no_renovar:'no se renueva'}[dec]||dec)};
 if(n<=30)return{k:'proximo',c:'wa',t:'Vence en '+n+' días'};
 return{k:'vigente',c:'ok',t:'Vigente al '+fd(p.fin_contrato)};
}
var SEMN={vencido:'Vencidos',por_decidir:'Por decidir (≤15 días)',por_renovar:'Decididos, falta contrato',proximo:'Próximos (≤30 días)',vigente:'Vigentes',indeterminado:'Indeterminados',sin_fecha:'Sin contrato registrado'};
function docsDe(p){var t=DOCN[p.id]||{},n=DOC_REQ.filter(function(d){return t[d]}).length,cc=C.some(function(c){return c.personal_id===p.id&&c.estado==='actual'&&c.archivo});return{n:n+(cc?1:0),de:DOC_REQ.length+1}}
function proxCumple(p){if(!p.fecha_nacimiento)return null;var h=new Date(hoy()+'T00:00:00'),b=new Date(h.getFullYear()+p.fecha_nacimiento.slice(4)+'T00:00:00');if(b<h)b.setFullYear(b.getFullYear()+1);return{d:Math.round((b-h)/864e5),f:b,edad:b.getFullYear()-(+p.fecha_nacimiento.slice(0,4))}}
function personal(){
 var act=P.filter(function(p){return p.estatus==='activo'}),S={};act.forEach(function(p){var s=semaforo(p).k;S[s]=(S[s]||0)+1});
 var L=P.filter(function(p){var s=(p.nombre+' '+(p.puesto||'')+' '+(p.area||'')+' '+(p.num_empleado||'')).toLowerCase();return(Q.est==='todos'||p.estatus===Q.est)&&(!Q.area||p.area===Q.area)&&(!Q.grupo||(p.grupo||'Planta')===Q.grupo)&&(!Q.emp||p.razon_social===Q.emp)&&(!Q.sem||semaforo(p).k===Q.sem)&&(!Q.q||s.indexOf(Q.q.toLowerCase())>=0)});
 var orden={vencido:0,por_decidir:1,por_renovar:2,proximo:3,sin_fecha:4,vigente:5,indeterminado:6,baja:7};L.sort(function(a,b){return(orden[semaforo(a).k]-orden[semaforo(b).k])||((a.fin_contrato||'9')<(b.fin_contrato||'9')?-1:1)||a.nombre.localeCompare(b.nombre)});
 var cum=act.map(function(p){return{p:p,c:proxCumple(p)}}).filter(function(x){return x.c&&x.c.d<=30}).sort(function(a,b){return a.c.d-b.c.d});
 $('rhB').innerHTML='<div class="kpis"><div class="kpi"><p>Personal activo</p><h3>'+act.length+'</h3><small>'+act.filter(function(p){return p.grupo==='Mina'}).length+' en contratos mina</small></div>'+
  '<div class="kpi rh-k" data-s="por_decidir"><p>Contratos por decidir</p><h3 class="rf-neg">'+(S.por_decidir||0)+'</h3><small>vencen en 15 días o menos</small></div>'+
  '<div class="kpi rh-k" data-s="vencido"><p>Contratos vencidos</p><h3 class="rf-neg">'+(S.vencido||0)+'</h3><small>sin contrato nuevo cargado</small></div>'+
  '<div class="kpi rh-k" data-s="sin_fecha"><p>Sin contrato registrado</p><h3>'+(S.sin_fecha||0)+'</h3><small>falta cargar su contrato</small></div></div>'+
  (cum.length?'<div class="reco" style="margin-bottom:12px">🎂 <b>Cumpleaños próximos:</b> '+cum.map(function(x){return esc(x.p.nombre)+' ('+(x.c.d===0?'<b>hoy</b>':x.c.d===1?'mañana':fd(x.c.f.toISOString()).slice(0,5))+', cumple '+x.c.edad+')'}).join(' · ')+'</div>':'')+
  pendientesHTML()+
  '<div class="fbar"><input class="inp" id="pQ" placeholder="Buscar nombre, puesto o área…" value="'+esc(Q.q)+'" style="width:220px">'+
  '<select class="inp" id="pG"><option value="">Planta y mina</option><option'+(Q.grupo==='Planta'?' selected':'')+'>Planta</option><option value="Mina"'+(Q.grupo==='Mina'?' selected':'')+'>Contratos mina</option></select>'+
  '<select class="inp" id="pR"><option value="">Todas las razones sociales</option>'+EMPRESAS.map(function(e){return'<option value="'+esc(e)+'"'+(Q.emp===e?' selected':'')+'>'+esc(EMP_CORTO[e])+'</option>'}).join('')+'</select>'+
  '<select class="inp" id="pA"><option value="">Todas las áreas</option>'+areas().map(function(a){return'<option'+(a===Q.area?' selected':'')+'>'+esc(a)+'</option>'}).join('')+'</select>'+
  '<select class="inp" id="pS"><option value="">Todos los contratos</option>'+Object.keys(SEMN).map(function(k){return'<option value="'+k+'"'+(Q.sem===k?' selected':'')+'>'+SEMN[k]+'</option>'}).join('')+'</select>'+
  '<select class="inp" id="pE">'+[['activo','Activos'],['baja','Bajas (historial)'],['todos','Todos']].map(function(x){return'<option value="'+x[0]+'"'+(Q.est===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select>'+
  '<span style="flex:1"></span><button class="btn ghost sm" id="pCM">Subir contratos (Word o ZIP)</button><button class="btn ghost sm" id="pExp">Descargar Excel</button><button class="btn sm" id="pN">+ Alta de personal</button></div>'+
  '<p class="dim" style="margin:0 0 8px">'+L.length+' trabajador(es)</p>'+
  '<div class="rh-cards">'+(L.map(function(p){var s=semaforo(p),d=docsDe(p);return'<div class="rh-tc '+s.c+'" data-id="'+p.id+'"><div class="rh-tl"><i></i>'+esc(s.t)+'</div><b>'+esc(p.nombre)+'</b><span>'+esc(p.puesto||'Sin puesto')+(p.area?' · '+esc(p.area):'')+'</span><span class="dim">'+esc(EMP_CORTO[p.razon_social]||p.razon_social||'Sin razón social')+(p.grupo==='Mina'?' · <b>Mina</b>':'')+'</span><div class="rh-tf"><span>Docs '+d.n+'/'+d.de+'</span>'+(SAL[p.id]?'<span>Vac. '+num(SAL[p.id].disponibles)+'</span>':'')+'</div></div>'}).join('')||'<p class="dim">Sin resultados.</p>')+'</div>';
 var deb=function(){clearTimeout(Q.t);Q.t=setTimeout(function(){personal();var e=$('pQ');e.focus();e.setSelectionRange(e.value.length,e.value.length)},250)};
 $('pQ').oninput=function(){Q.q=this.value;deb()};
 $('pA').onchange=function(){Q.area=this.value;personal()};$('pE').onchange=function(){Q.est=this.value;personal()};$('pG').onchange=function(){Q.grupo=this.value;personal()};$('pR').onchange=function(){Q.emp=this.value;personal()};$('pS').onchange=function(){Q.sem=this.value;personal()};
 [].forEach.call($('rhB').querySelectorAll('.rh-k'),function(k){k.style.cursor='pointer';k.onclick=function(){Q.sem=Q.sem===k.dataset.s?'':k.dataset.s;Q.est='activo';personal()}});
 $('pN').onclick=function(){editarP(null)};$('pExp').onclick=exportar;$('pCM').onclick=subirMasivo;
 $('rhB').querySelector('.rh-cards').onclick=function(e){var t=e.target.closest('[data-id]');if(t)ficha(per(+t.dataset.id))};
 enlazarPend($('rhB'));
}
// Pendientes de contratos: Dirección decide a 15 días; RH sube el contrato nuevo
function pendientesHTML(){
 var act=P.filter(function(p){return p.estatus==='activo'}),dir=A.esDir();
 var dec=act.filter(function(p){return semaforo(p).k==='por_decidir'}),ren=act.filter(function(p){var c=cAct(p.id);return c&&c.decision&&semaforo(p).k!=='vigente'&&semaforo(p).k!=='indeterminado'}),ven=act.filter(function(p){var c=cAct(p.id);return semaforo(p).k==='vencido'&&!(c&&c.decision)});
 if(!dec.length&&!ren.length&&!ven.length)return'';
 function fila(p,extra){var c=cAct(p.id);return'<div class="rf-al" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="flex:1;min-width:220px"><b>'+esc(p.nombre)+'</b> · '+esc(p.puesto||'')+(p.grupo==='Mina'?' · Mina':'')+'<br><span class="dim">Contrato '+esc((c&&c.tipo)||p.tipo_contrato||'')+' al '+fd(p.fin_contrato)+' · '+esc(semaforo(p).t)+'</span>'+extra+'</span>'+
  (dir&&c&&!c.decision?'<button class="btn sm" data-dec="'+c.id+'">Decidir</button>':'')+(c&&c.decision&&c.decision!=='no_renovar'?'<button class="btn sm" data-nc="'+p.id+'">Subir contrato nuevo</button>':'')+(c&&c.decision==='no_renovar'?'<button class="btn ghost sm" data-bj="'+p.id+'">Registrar baja</button>':'')+(!c?'<button class="btn sm" data-nc="'+p.id+'">Subir contrato</button>':'')+'<button class="btn ghost sm" data-fi="'+p.id+'">Ver</button></div>'}
 function decTxt(c){return c&&c.decision?'<br>Dirección decidió: <b>'+({renovar:'renovar '+(c.decision_meses||'')+' mes(es)',indeterminado:'contrato indeterminado',no_renovar:'no renovar'}[c.decision])+'</b>'+(c.decision_nota?' · '+esc(c.decision_nota):''):''}
 return'<div class="ch" style="margin-bottom:14px"><h4>Pendientes de contratos</h4>'+
  (dec.length?'<p class="dim" style="margin:6px 0">'+(dir?'Elija cuánto tiempo se renueva cada contrato. RH recibe el aviso para subir el contrato nuevo.':'Esperando la decisión de Dirección.')+'</p>'+dec.map(function(p){return fila(p,'')}).join(''):'')+
  (ren.length?'<p class="dim" style="margin:10px 0 6px">Ya decidido por Dirección · RH sube el contrato firmado:</p>'+ren.map(function(p){return fila(p,decTxt(cAct(p.id)))}).join(''):'')+
  (ven.length?'<p class="dim" style="margin:10px 0 6px">Vencidos sin contrato nuevo cargado ('+ven.length+'):</p>'+ven.map(function(p){return fila(p,'')}).join(''):'')+'</div>';
}
function enlazarPend(root){
 [].forEach.call(root.querySelectorAll('[data-dec]'),function(b){b.onclick=function(){decidir(C.find(function(c){return c.id===+b.dataset.dec}))}});
 [].forEach.call(root.querySelectorAll('[data-nc]'),function(b){b.onclick=function(){nuevoContrato(per(+b.dataset.nc))}});
 [].forEach.call(root.querySelectorAll('[data-bj]'),function(b){b.onclick=function(){baja(per(+b.dataset.bj))}});
 [].forEach.call(root.querySelectorAll('[data-fi]'),function(b){b.onclick=function(){ficha(per(+b.dataset.fi))}});
}
function decidir(c){var p=per(c.personal_id);
 var o=modal('<span class="tag">Decisión de Dirección</span><h3>'+esc(p.nombre)+'</h3><p class="dim">'+esc(p.puesto||'')+' · contrato '+esc(c.tipo)+' del '+fd(c.inicio)+' al '+fd(c.fin)+' · ingresó '+fd(p.fecha_ingreso)+' ('+antig(p.fecha_ingreso)+')</p>'+
  '<label>¿Qué se hace con el contrato?</label><div class="rh-ops">'+[['renovar',1,'Renovar 1 mes'],['renovar',3,'Renovar 3 meses'],['renovar',6,'Renovar 6 meses'],['renovar',12,'Renovar 1 año'],['indeterminado',null,'Contrato indeterminado'],['no_renovar',null,'No renovar']].map(function(x,i){return'<label><input type="radio" name="dOp" value="'+i+'"'+(i===2?' checked':'')+'> '+x[2]+'</label>'}).join('')+'</div>'+
  '<label>Comentario (opcional)</label><input class="inp" id="dN"><div class="acts"><button class="btn ghost" id="dX">Cancelar</button><button class="btn" id="dG">Guardar decisión</button></div>');
 var OP=[['renovar',1],['renovar',3],['renovar',6],['renovar',12],['indeterminado',null],['no_renovar',null]];
 o.querySelector('#dX').onclick=function(){o.remove()};
 o.querySelector('#dG').onclick=async function(){var x=OP[+o.querySelector('[name=dOp]:checked').value];this.disabled=true;var r=await sb.rpc('rh_contrato_decidir',{cid:c.id,dcs:x[0],meses:x[1],nota:o.querySelector('#dN').value||null});this.disabled=false;if(err(r))return;aviso('Decisión guardada; se avisó a RH','ok');o.remove();await cargarC();refrescar()};
}
function sumarMeses(f,m){var d=new Date(f+'T00:00:00');d.setMonth(d.getMonth()+m);return d.toISOString().slice(0,10)}
function masDia(f){var d=new Date(f+'T00:00:00');d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)}
function nuevoContrato(p,E){
 var c=E?null:cAct(p.id),ini=c&&c.fin?masDia(c.fin):(p.fecha_ingreso||hoy()),fin='',tipo='Determinado',pu=p.puesto||'',rs=p.razon_social||EMPRESAS[0];
 if(E){ini=E.inicio||'';fin=E.fin||'';tipo=E.tipo||tipo;pu=E.puesto||pu;rs=E.razon_social||rs}
 if(c&&c.decision==='renovar'&&c.decision_meses){fin=sumarMeses(ini,c.decision_meses);var dd=new Date(fin+'T00:00:00');dd.setDate(dd.getDate()-1);fin=dd.toISOString().slice(0,10)}if(c&&c.decision==='indeterminado')tipo='Indeterminado';
 var o=modal('<span class="tag">'+(E?'Corregir contrato':'Contrato')+'</span><h3>'+esc(p.nombre)+'</h3>'+(c&&c.decision?'<p class="dim">Dirección decidió: '+({renovar:'renovar '+c.decision_meses+' mes(es)',indeterminado:'contrato indeterminado',no_renovar:'no renovar'}[c.decision])+'.</p>':'')+
  '<div class="two"><div><label>Tipo</label><select class="inp" id="kT">'+TIPOC.map(function(t){return'<option'+(t===tipo?' selected':'')+'>'+t+'</option>'}).join('')+'</select></div><div><label>Razón social</label><select class="inp" id="kR">'+EMPRESAS.map(function(e){return'<option value="'+esc(e)+'"'+(e===rs?' selected':'')+'>'+esc(EMP_CORTO[e])+'</option>'}).join('')+'</select></div></div>'+
  '<div class="two"><div><label>Inicio</label><input class="inp" type="date" id="kI" value="'+ini+'"></div><div><label>Fin (vacío si es indeterminado)</label><input class="inp" type="date" id="kF" value="'+fin+'"></div></div>'+
  '<label>Puesto</label><input class="inp" id="kP" value="'+esc(pu)+'">'+(E?'<label>Nota</label><input class="inp" id="kN" value="'+esc(E.nota||'')+'">':'')+
  '<label class="btn ghost sm" style="cursor:pointer;margin-top:10px">'+(E&&E.archivo?'Reemplazar archivo del contrato':'Adjuntar contrato firmado (Word o PDF)')+'<input type="file" id="kA" accept=".doc,.docx,.pdf,image/*" hidden></label> <span id="kAn" class="dim"></span>'+
  '<div class="acts"><button class="btn ghost" id="kX">Cancelar</button><button class="btn" id="kG">Guardar contrato</button></div>');
 var q=function(s){return o.querySelector(s)};q('#kX').onclick=function(){o.remove()};
 q('#kT').onchange=function(){if(this.value==='Indeterminado')q('#kF').value=''};
 q('#kA').onchange=function(){q('#kAn').textContent=this.files[0]?this.files[0].name:''};
 q('#kG').onclick=async function(){var t=q('#kT').value,i=q('#kI').value,f=q('#kF').value||null;
  if(!i)return aviso('Ponga la fecha de inicio','err');if(t!=='Indeterminado'&&!f)return aviso('Ponga la fecha de fin','err');if(f&&f<i)return aviso('La fecha de fin es anterior a la de inicio','err');
  this.disabled=true;var path=null,a=q('#kA').files[0];if(a){path=await subir(a,'personal/'+p.id+'/contratos');if(!path){this.disabled=false;return}}
  var r;if(E){var d={tipo:t,inicio:i,fin:t==='Indeterminado'?null:f,puesto:q('#kP').value||null,razon_social:q('#kR').value,nota:q('#kN').value||null};if(path){d.archivo=path;d.nombre_archivo=a.name;if(d.nota==='Falta subir el archivo')d.nota=null}r=await sb.from('rh_contratos').update(d).eq('id',E.id)}else
  r=await sb.from('rh_contratos').insert({personal_id:p.id,tipo:t,inicio:i,fin:t==='Indeterminado'?null:f,puesto:q('#kP').value||null,razon_social:q('#kR').value,archivo:path,nombre_archivo:a?a.name:null,nota:a?null:'Falta subir el archivo',creado_por:A.me().user_id});
  this.disabled=false;if(err(r))return;aviso('Contrato guardado','ok');o.remove();await cargarP();await cargarC();refrescar();if(E)ficha(per(p.id))};
}
async function adjuntarArchivo(c,f){var path=await subir(f,'personal/'+c.personal_id+'/contratos');if(!path)return false;var r=await sb.from('rh_contratos').update({archivo:path,nombre_archivo:f.name,nota:null}).eq('id',c.id);return!err(r)}
function refrescar(){if(TAB==='per')personal();else if(TAB==='vac')vacaciones();}

// ---------- Subida masiva de contratos (Word sueltos o un ZIP) ----------
function normN(s){return String(s||'').replace(/#U([0-9a-fA-F]{4})/g,function(m,h){return String.fromCharCode(parseInt(h,16))}).normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/\.(DOCX?|PDF)$/,'').replace(/[^A-Z0-9]+/g,' ').trim()}
async function textoDocx(buf){try{var z=await JSZip.loadAsync(buf),x=z.file('word/document.xml');if(!x)return'';var s=await x.async('string');return s.replace(/<w:tab\/>/g,' ').replace(/<\/w:p>/g,'\n').replace(/<[^>]+>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&apos;/g,"'")}catch(e){return''}}
function buscarTrab(txt,nombreArch){
 var T=' '+normN(txt)+' ',F=' '+normN(nombreArch)+' ',cand=[];
 P.forEach(function(p){var k=normN(p.nombre).split(' ').filter(function(w){return w.length>2});if(!k.length)return;
  var enT=k.every(function(w){return T.indexOf(' '+w+' ')>=0}),enF=k.filter(function(w){return F.indexOf(' '+w+' ')>=0}).length;
  if(enT)cand.push({p:p,s:100+k.length+(enF?5:0)});else if(enF>=Math.min(3,k.length))cand.push({p:p,s:enF})});
 cand.sort(function(a,b){return b.s-a.s});return cand.length?cand[0].p:null}
function subirMasivo(){
 var o=modal('<span class="tag">Contratos</span><h3>Subir contratos</h3><p class="dim">Elija los contratos en Word o PDF, o el ZIP completo. El sistema lee cada contrato, encuentra al trabajador y lo pega en su expediente. Revise la lista antes de guardar: puede cambiar el trabajador de cualquier fila.</p><label class="btn" style="cursor:pointer">Elegir archivos<input type="file" id="mF" multiple accept=".docx,.doc,.pdf,.zip" hidden></label><div id="mR" style="margin-top:12px"></div><div class="acts"><button class="btn ghost" id="mX">Cerrar</button></div>',true);
 o.querySelector('#mX').onclick=function(){o.remove()};
 o.querySelector('#mF').onchange=async function(){var fs=[].slice.call(this.files),L=[];o.querySelector('#mR').innerHTML='<div class="empty">Leyendo…</div>';
  for(var i=0;i<fs.length;i++){var f=fs[i];
   if(/\.zip$/i.test(f.name)){var z=await JSZip.loadAsync(await f.arrayBuffer()),ns=Object.keys(z.files).filter(function(n){return!z.files[n].dir&&/\.(docx?|pdf)$/i.test(n)&&!/(^|\/)(__MACOSX|\._)/.test(n)&&!/(^|\/)~\$/.test(n)});
    for(var j=0;j<ns.length;j++){var b=await z.files[ns[j]].async('blob'),nm=ns[j].split('/').pop();L.push({nombre:nm,ruta:ns[j],blob:new File([b],nm.replace(/#U([0-9a-fA-F]{4})/g,function(m,h){return String.fromCharCode(parseInt(h,16))}))})}}
   else L.push({nombre:f.name,ruta:f.name,blob:f})}
  // quitar repetidos (el ZIP trae carpetas duplicadas)
  var vistos={};L=L.filter(function(x){var k=normN(x.nombre)+'|'+x.blob.size;if(vistos[k])return false;vistos[k]=1;return true});
  for(var k=0;k<L.length;k++){var x=L[k],txt=/\.docx$/i.test(x.nombre)?await textoDocx(await x.blob.arrayBuffer()):'';
   var porArch=C.find(function(c){return c.nombre_archivo&&normN(c.nombre_archivo)===normN(x.nombre)});
   x.p=porArch?per(porArch.personal_id):buscarTrab(txt,x.nombre);if(!porArch&&txt){var pf=buscarTrab('',x.nombre);if(pf&&x.p&&pf.id!==x.p.id){x.aviso='El archivo se llama como '+pf.nombre+' pero el contrato adentro es de '+x.p.nombre+'. Revíselo antes de guardarlo.';x.p=null}}x.c=porArch||(x.p?C.find(function(c){return c.personal_id===x.p.id&&c.estado==='actual'}):null);x.leido=!!txt}
  o.querySelector('#mR').innerHTML='<p><b>'+L.length+'</b> archivo(s). '+L.filter(function(x){return x.p}).length+' con trabajador encontrado.</p><div class="tbl" style="max-height:380px"><table><thead><tr><th>Archivo</th><th>Trabajador</th><th>Se guarda en</th></tr></thead><tbody>'+
   L.map(function(x,i){return'<tr><td>'+esc(x.blob.name)+'</td><td>'+selPer('mP'+i,x.p&&x.p.id,false).replace('class="inp"','class="inp" style="max-width:260px"')+'</td><td class="dim" id="mD'+i+'">'+destino(x)+'</td></tr>'}).join('')+'</tbody></table></div><button class="btn" id="mG" style="margin-top:10px">Guardar contratos</button>';
  L.forEach(function(x,i){o.querySelector('#mP'+i).onchange=function(){x.p=per(+this.value)||null;x.c=x.p?C.find(function(c){return c.personal_id===x.p.id&&c.estado==='actual'}):null;o.querySelector('#mD'+i).innerHTML=destino(x)}});
  o.querySelector('#mG').onclick=async function(){this.disabled=true;var ok=0,sk=0;
   for(var i=0;i<L.length;i++){var x=L[i];this.textContent='Guardando '+(i+1)+' de '+L.length+'…';if(!x.p){sk++;continue}
    if(x.c&&!x.c.archivo){if(await adjuntarArchivo(x.c,x.blob)){ok++;x.c.archivo='ok'}}
    else{var path=await subir(x.blob,'personal/'+x.p.id);if(!path)continue;var r=await sb.from('rh_docs').insert({personal_id:x.p.id,tipo:'Contrato',archivo:path,nombre:x.blob.name,subido_por:A.me().user_id});if(!err(r))ok++}}
   aviso(ok+' contrato(s) guardados'+(sk?' · '+sk+' sin trabajador':''),'ok');o.remove();await cargarC();refrescar()};
 };
 function destino(x){if(!x.p)return'<span class="rf-neg">'+(x.aviso?esc(x.aviso)+' No se guarda si no elige trabajador.':'Elija al trabajador (o déjelo vacío para no guardarlo)')+'</span>';if(x.c&&!x.c.archivo)return'Contrato '+esc(x.c.tipo)+' '+fd(x.c.inicio)+' al '+fd(x.c.fin);return'Expediente (documento "Contrato")'}
}

var CAMPOS=[['num_empleado','No. de empleado'],['nombre','Nombre completo'],['puesto','Puesto'],['area','Área'],['razon_social','Razón social'],['grupo','Ubicación (Planta o Mina)'],['departamento','Departamento'],['turno','Turno'],['jefe','Jefe inmediato'],['fecha_ingreso','Fecha de ingreso','date'],['fecha_alta_imss','Alta en el IMSS','date'],['tipo_contrato','Tipo de contrato'],['fin_contrato','Fin de contrato','date'],
 ['nss','NSS'],['rfc','RFC'],['curp','CURP'],['fecha_nacimiento','Fecha de nacimiento (cumpleaños)','date'],['sexo','Sexo'],['estado_civil','Estado civil'],['escolaridad','Escolaridad'],['tipo_sangre','Tipo de sangre'],
 ['telefono','Teléfono'],['correo','Correo'],['domicilio','Domicilio'],['emergencia_nombre','Contacto de emergencia'],['emergencia_tel','Teléfono de emergencia'],['emergencia_parentesco','Parentesco'],['notas','Notas']];
var LISTAS={razon_social:EMPRESAS,grupo:['Planta','Mina'],tipo_contrato:TIPOC,sexo:['Masculino','Femenino'],estado_civil:['Soltero(a)','Casado(a)','Unión libre','Divorciado(a)','Viudo(a)'],tipo_sangre:['O+','O-','A+','A-','B+','B-','AB+','AB-']};
function editarP(p){
 var o=modal('<span class="tag">'+(p?'Corregir datos':'Alta de personal')+'</span><h3>'+(p?esc(p.nombre):'Nuevo trabajador')+'</h3>'+
  (p?'<p class="dim">El tipo y fin de contrato se actualizan solos al subir un contrato nuevo.</p>':'')+
  '<div class="rh-grid">'+CAMPOS.map(function(c){var v=p?p[c[0]]:(c[0]==='grupo'?'Planta':c[0]==='razon_social'?EMPRESAS[0]:'');if(p&&(c[0]==='tipo_contrato'||c[0]==='fin_contrato'))return'';
   var campo=LISTAS[c[0]]?'<select class="inp" data-k="'+c[0]+'"><option value="">—</option>'+LISTAS[c[0]].map(function(x){return'<option value="'+esc(x)+'"'+(x===v?' selected':'')+'>'+esc(c[0]==='razon_social'?EMP_CORTO[x]:c[0]==='grupo'&&x==='Mina'?'Contratos mina':x)+'</option>'}).join('')+(v&&LISTAS[c[0]].indexOf(v)<0?'<option selected value="'+esc(v)+'">'+esc(v)+'</option>':'')+'</select>'
    :'<input class="inp" '+(c[2]?'type="'+c[2]+'"':'')+' data-k="'+c[0]+'" value="'+esc(v==null?'':v)+'"'+(c[0]==='area'||c[0]==='puesto'?' list="rhL'+c[0]+'"':'')+'>';
   return'<div'+(c[0]==='domicilio'||c[0]==='notas'?' style="grid-column:1/-1"':'')+'><label>'+c[1]+'</label>'+campo+'</div>'}).join('')+'</div>'+
  '<datalist id="rhLarea">'+areas().map(function(a){return'<option>'+esc(a)+'</option>'}).join('')+'</datalist><datalist id="rhLpuesto">'+Object.keys(P.reduce(function(m,x){if(x.puesto)m[x.puesto]=1;return m},{})).map(function(a){return'<option>'+esc(a)+'</option>'}).join('')+'</datalist>'+
  '<div class="acts"><button class="btn ghost" id="eX">Cancelar</button><button class="btn" id="eG">'+(p?'Guardar':'Dar de alta')+'</button></div>',true);
 o.querySelector('#eX').onclick=function(){o.remove()};
 o.querySelector('#eG').onclick=async function(){var d={};[].forEach.call(o.querySelectorAll('[data-k]'),function(i){var v=i.value.trim();d[i.dataset.k]=v===''?null:(/^(nss|rfc|curp)$/.test(i.dataset.k)?v.toUpperCase():v)});
  if(!d.nombre)return aviso('Escriba el nombre','err');if(!p)d.origen='manual';d.actualizado=new Date().toISOString();this.disabled=true;
  var r=p?await sb.from('rh_personal').update(d).eq('id',p.id).select().single():await sb.from('rh_personal').insert(d).select().single();this.disabled=false;if(err(r))return;aviso(p?'Guardado':'Alta registrada; se avisó a Dirección','ok');o.remove();await cargarP();personal();if(!p)ficha(r.data)};
}
async function ficha(p){
 var o=modal('<div class="empty">Cargando…</div>',true);
 var r=await Promise.all([sb.from('rh_docs').select('*').eq('personal_id',p.id).order('creado',{ascending:false}),sb.from('rh_incidencias').select('*').eq('personal_id',p.id).order('desde',{ascending:false}),sb.from('rh_curso_asist').select('*,rh_cursos(nombre,fecha,horas)').eq('personal_id',p.id),sb.from('rh_historial').select('*').eq('personal_id',p.id).order('creado',{ascending:false}),sb.from('rh_vac_periodos').select('*').eq('personal_id',p.id).order('inicio',{ascending:false})]);
 var D=r[0].data||[],I=r[1].data||[],CU=r[2].data||[],H=r[3].data||[],V=r[4].data||[],s=SAL[p.id],tiene={},K=C.filter(function(c){return c.personal_id===p.id}),sem=semaforo(p),cu=proxCumple(p);D.forEach(function(d){tiene[d.tipo]=1});
 var ca=cAct(p.id);
 var chk=DOC_REQ.concat(['Contrato']).map(function(t){var ok=t==='Contrato'?(ca&&ca.archivo)||tiene.Contrato:tiene[t];return'<span class="rh-ck '+(ok?'si':'no')+'">'+(ok?'✓':'✗')+' '+esc(t.replace(' (constancia de situación fiscal)',''))+'</span>'}).join('');
 o.querySelector('.mdl').innerHTML='<span class="tag">'+esc(p.area||'Personal')+(p.grupo==='Mina'?' · Contratos mina':'')+'</span><h3>'+esc(p.nombre)+'</h3><p class="dim">'+esc(p.puesto||'')+' · '+esc(p.razon_social||'Sin razón social')+(p.num_empleado?' · No. '+esc(p.num_empleado):'')+' · ingresó '+fd(p.fecha_ingreso)+' ('+antig(p.fecha_ingreso)+')'+(p.estatus==='baja'?' · <b class="rf-neg">Baja '+fd(p.fecha_baja)+' · '+esc(p.tipo_baja||'')+'</b>':'')+'</p>'+
  '<div class="rh-tl big '+sem.c+'"><i></i>Contrato: '+esc(sem.t)+'</div>'+
  '<div class="kpis"><div class="kpi"><p>Vacaciones disponibles</p><h3>'+(s?num(s.disponibles):'—')+'</h3><small>'+(s?(s.anios===0?'cumple su primer año el '+fd(sumarMeses(s.aniversario,12)):'de '+s.derecho+' días · año desde '+fd(s.aniversario)):'')+'</small></div><div class="kpi"><p>Cumpleaños</p><h3>'+(cu?fd(cu.f.toISOString()).slice(0,5):'—')+'</h3><small>'+(cu?(cu.d===0?'¡hoy!':'en '+cu.d+' días')+' · cumple '+cu.edad:'falta fecha de nacimiento')+'</small></div><div class="kpi"><p>Faltas (12 meses)</p><h3>'+I.filter(function(x){return x.tipo==='falta'&&new Date(x.desde)>new Date(Date.now()-365*864e5)}).reduce(function(a,x){return a+Number(x.dias)},0)+'</h3></div><div class="kpi"><p>Capacitación</p><h3>'+CU.length+'</h3><small>'+num(CU.reduce(function(a,x){return a+Number((x.rh_cursos||{}).horas||0)},0))+' horas</small></div></div>'+
  (p.notas?'<div class="reco" style="margin-bottom:8px">'+esc(p.notas)+'</div>':'')+
  '<div class="rh-kv">'+CAMPOS.slice(2).filter(function(c){return p[c[0]]&&c[0]!=='notas'}).map(function(c){return'<div>'+c[1]+'</div><div>'+esc(c[2]==='date'?fd(p[c[0]]):p[c[0]])+'</div>'}).join('')+'</div>'+
  '<h4 style="margin:16px 0 6px">Contratos</h4>'+
  (K.length?'<div class="tbl"><table><tbody>'+K.map(function(c){return'<tr><td><b>'+esc(c.tipo)+'</b><br><span class="dim">'+esc(EMP_CORTO[c.razon_social]||c.razon_social||'')+'</span></td><td>'+fd(c.inicio)+' al '+fd(c.fin)+'</td><td>'+({actual:'<span class="st ac">Actual</span>',renovado:'<span class="st">Anterior</span>',terminado:'<span class="st re">Terminado</span>'}[c.estado]||'')+(c.decision?'<br><span class="dim">Dirección: '+esc({renovar:'renovar '+c.decision_meses+' mes(es)',indeterminado:'indeterminado',no_renovar:'no renovar'}[c.decision])+'</span>':'')+'</td><td>'+(c.archivo?'<a class="lnk" data-ver="'+esc(c.archivo)+'" style="cursor:pointer">📄 Ver contrato</a>':'<label class="lnk" style="cursor:pointer">Adjuntar archivo<input type="file" data-adj="'+c.id+'" hidden></label>')+'</td><td class="rh-ca"><button class="lnk" data-ced="'+c.id+'">Corregir</button>'+(c.estado==='actual'?' · <button class="lnk" data-cte="'+c.id+'">Terminar</button>':'')+' · <button class="lnk" data-cdl="'+c.id+'">Borrar</button></td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Sin contratos registrados.</p>')+
  (p.estatus==='activo'?'<div class="fbar" style="margin-top:8px">'+(A.esDir()&&ca&&ca.fin&&!ca.decision&&dHasta(ca.fin)<=30?'<button class="btn sm" id="fD">Decidir renovación</button>':'')+'<button class="btn ghost sm" id="fC">+ Subir contrato nuevo</button></div>':'')+
  '<h4 style="margin:16px 0 6px">Expediente (documentos)</h4><div class="rh-cks">'+chk+'</div>'+
  '<div class="fbar"><select class="inp" id="dT">'+DOCT.map(function(t){return'<option>'+esc(t)+'</option>'}).join('')+'</select><input class="inp" type="date" id="dV" title="Vence (opcional)"><label class="btn sm" style="cursor:pointer">Subir documento<input type="file" id="dF" hidden></label></div>'+
  (D.length?'<div class="tbl"><table><tbody>'+D.map(function(d){var v=d.vence&&(new Date(d.vence)-new Date())/864e5;return'<tr><td><b>'+esc(d.tipo)+'</b></td><td><a class="lnk" data-ver="'+esc(d.archivo)+'" style="cursor:pointer">📄 '+esc(d.nombre||'archivo')+'</a></td><td>'+(d.vence?(v<0?'<span class="st re">Venció '+fd(d.vence)+'</span>':v<30?'<span class="st pa">Vence '+fd(d.vence)+'</span>':'Vence '+fd(d.vence)):'')+'</td><td class="dim">'+fd(d.creado)+'</td><td><button class="lnk" data-dd="'+d.id+'">Quitar</button></td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Sin documentos.</p>')+
  '<h4 style="margin:16px 0 6px">Vacaciones por año de servicio <button class="lnk" id="fV" style="font-size:.85rem;margin-left:8px">Corregir vacaciones</button></h4>'+(V.length?'<div class="tbl"><table><thead><tr><th>Año que inicia</th><th class="num">Le tocan</th><th class="num">Disfrutados</th><th class="num">Pagados</th><th>Estado</th></tr></thead><tbody>'+V.map(function(v){return'<tr><td>'+fd(v.inicio)+'</td><td class="num">'+v.derecho+'</td><td class="num">'+num(v.disfrutados)+'</td><td class="num">'+num(v.pagados)+'</td><td>'+({en_curso:'En curso',por_pagar:'<span class="st pa">Por pagar</span>',cerrado:'Cerrado'}[v.estado]||v.estado)+'</td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Sin registro del control de vacaciones.</p>')+
  '<h4 style="margin:16px 0 6px">Incidencias</h4>'+(I.length?'<div class="tbl"><table><tbody>'+I.slice(0,30).map(function(i){return'<tr><td>'+esc(TIPOS[i.tipo])+'</td><td>'+fd(i.desde)+(i.hasta!==i.desde?' al '+fd(i.hasta):'')+'</td><td class="num">'+num(i.dias)+' día(s)</td><td>'+(i.estatus==='solicitada'?'<span class="st pa">Por autorizar</span>':i.estatus==='rechazada'?'<span class="st re">Rechazada</span>':'')+'</td><td class="dim">'+esc(i.motivo||'')+'</td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Sin registros.</p>')+
  (H.length?'<h4 style="margin:16px 0 6px">Historial</h4><div class="tbl"><table><tbody>'+H.map(function(h){return'<tr><td>'+fd(h.fecha||h.creado)+'</td><td><b>'+esc(h.evento)+'</b></td><td class="dim">'+esc(h.detalle||'')+'</td></tr>'}).join('')+'</tbody></table></div>':'')+
  '<div class="acts"><button class="btn ghost" id="fX">Cerrar</button>'+(p.estatus==='activo'?'<button class="btn ghost" id="fB">Dar de baja</button>':'<button class="btn ghost" id="fR">Reingreso</button>')+'<button class="btn ghost" id="fI">+ Vacaciones / incidencia</button><button class="btn" id="fE">Corregir datos</button></div>';
 var q=function(s){return o.querySelector(s)};q('#fX').onclick=function(){o.remove()};q('#fE').onclick=function(){o.remove();editarP(p)};q('#fI').onclick=function(){o.remove();nuevaInc(p.id)};
 if(q('#fB'))q('#fB').onclick=function(){o.remove();baja(p)};q('#fV').onclick=function(){o.remove();vacPersona(p)};
 if(q('#fC'))q('#fC').onclick=function(){o.remove();nuevoContrato(p)};
 if(q('#fD'))q('#fD').onclick=function(){o.remove();decidir(ca)};
 if(q('#fR'))q('#fR').onclick=async function(){if(!confirm('¿Registrar el reingreso de '+p.nombre+'? Después suba su contrato nuevo.'))return;var r=await sb.from('rh_personal').update({estatus:'activo',fecha_baja:null,tipo_baja:null,motivo_baja:null,fecha_ingreso:hoy(),tipo_contrato:null,fin_contrato:null}).eq('id',p.id);if(err(r))return;o.remove();await cargarP();await cargarC();personal();nuevoContrato(per(p.id))};
 q('#dF').onchange=async function(){var f=this.files[0];if(!f)return;var path=await subir(f,'personal/'+p.id);if(!path)return;var r=await sb.from('rh_docs').insert({personal_id:p.id,tipo:q('#dT').value,archivo:path,nombre:f.name,vence:q('#dV').value||null,subido_por:A.me().user_id});if(err(r))return;aviso('Documento guardado','ok');await cargarC();o.remove();ficha(p)};
 [].forEach.call(o.querySelectorAll('[data-ced]'),function(b){b.onclick=function(){o.remove();nuevoContrato(p,C.find(function(x){return x.id===+b.dataset.ced}))}});
 [].forEach.call(o.querySelectorAll('[data-cte]'),function(b){b.onclick=async function(){var c=C.find(function(x){return x.id===+b.dataset.cte});if(!confirm('¿Dar por terminado el contrato '+c.tipo+' de '+p.nombre+'? El trabajador queda sin contrato vigente hasta que suba uno nuevo. Si además ya no trabaja aquí, use "Dar de baja".'))return;var r=await sb.from('rh_contratos').update({estado:'terminado'}).eq('id',c.id);if(err(r))return;aviso('Contrato terminado','ok');await cargarP();await cargarC();o.remove();ficha(per(p.id))}});
 [].forEach.call(o.querySelectorAll('[data-cdl]'),function(b){b.onclick=async function(){var c=C.find(function(x){return x.id===+b.dataset.cdl});if(!confirm('¿Borrar el contrato '+c.tipo+' del '+fd(c.inicio)+' al '+fd(c.fin)+'? Úselo solo si se capturó por error. Queda anotado en el historial.'))return;var r=await sb.from('rh_contratos').delete().eq('id',c.id);if(err(r))return;if(c.archivo)await sb.storage.from('intranet').remove([c.archivo]);aviso('Contrato borrado','ok');await cargarP();await cargarC();o.remove();ficha(per(p.id))}});
 [].forEach.call(o.querySelectorAll('[data-adj]'),function(i){i.onchange=async function(){var f=this.files[0];if(!f)return;var c=C.find(function(x){return x.id===+i.dataset.adj});if(await adjuntarArchivo(c,f)){aviso('Contrato adjuntado','ok');await cargarC();o.remove();ficha(p)}}});
 [].forEach.call(o.querySelectorAll('[data-ver]'),function(a){a.onclick=function(){abrir(a.dataset.ver)}});
 [].forEach.call(o.querySelectorAll('[data-dd]'),function(b){b.onclick=async function(){if(!confirm('¿Quitar este documento del expediente?'))return;var d=D.find(function(x){return x.id===+b.dataset.dd});var r=await sb.from('rh_docs').delete().eq('id',d.id);if(err(r))return;if(d.archivo)await sb.storage.from('intranet').remove([d.archivo]);await cargarC();o.remove();ficha(p)}});
}
function baja(p){
 var o=modal('<span class="tag">Baja</span><h3>'+esc(p.nombre)+'</h3><div class="two"><div><label>Fecha de baja</label><input class="inp" type="date" id="bF" value="'+hoy()+'"></div><div><label>Tipo</label><select class="inp" id="bT"><option>Renuncia voluntaria</option><option>Despido</option><option>Término de contrato</option><option>Abandono de trabajo</option><option>Jubilación</option><option>Otro</option></select></div></div>'+
  '<label>Motivo</label><textarea class="inp" id="bM"></textarea><label><input type="checkbox" id="bR" checked> Se puede volver a contratar</label>'+
  '<div class="acts"><button class="btn ghost" id="bX">Cancelar</button><button class="btn" id="bG">Registrar baja</button></div>');
 o.querySelector('#bX').onclick=function(){o.remove()};
 o.querySelector('#bG').onclick=async function(){var r=await sb.from('rh_personal').update({estatus:'baja',fecha_baja:o.querySelector('#bF').value,tipo_baja:o.querySelector('#bT').value,motivo_baja:o.querySelector('#bM').value,recontratable:o.querySelector('#bR').checked}).eq('id',p.id);if(err(r))return;aviso('Baja registrada; queda en el historial y se avisó a Dirección','ok');o.remove();await cargarP();await cargarC();TAB='per';personal()};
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
  (F.map(function(x){var p=per(x.personal_id)||{};return'<tr><td><b>'+esc(p.nombre||'')+'</b><br><span class="dim">'+esc(p.area||'')+'</span></td><td>'+esc(TIPOS[x.tipo])+'</td><td>'+fd(x.desde)+(x.hasta!==x.desde?' al '+fd(x.hasta):'')+'</td><td class="num">'+num(x.dias)+'</td><td>'+({aprobada:'<span class="st ac">Aprobada</span>',solicitada:'<span class="st pa">Por autorizar</span>',rechazada:'<span class="st re">Rechazada</span>'}[x.estatus])+'</td><td class="dim">'+esc(x.motivo||'')+(x.folio?' · folio '+esc(x.folio):'')+(x.archivo?' <a class="lnk" data-ver="'+esc(x.archivo)+'" style="cursor:pointer">📄</a>':'')+'</td><td style="white-space:nowrap"><button class="lnk" data-ed="'+x.id+'">Corregir</button> · <button class="lnk" data-del="'+x.id+'">Quitar</button></td></tr>'}).join('')||'<tr><td colspan="7" class="dim">Nada en el mes.</td></tr>')+'</tbody></table></div>'+
  (bajos.length?'<div class="ch" style="margin-top:14px"><h4>Vacaciones por vencer</h4><p class="dim">Personas con días disponibles cuyo año de servicio termina en menos de 60 días.</p>'+bajos.slice(0,20).map(function(s){var p=per(s.personal_id)||{};return'<div class="rf-al"><b>'+esc(p.nombre||'')+'</b> · '+num(s.disponibles)+' día(s) · su aniversario es el '+fd(new Date(new Date(s.aniversario).setFullYear(new Date(s.aniversario).getFullYear()+1)).toISOString())+'</div>'}).join('')+'</div>':'');
 $('iM').onchange=function(){IN.mes=this.value;incidencias()};$('iT').onchange=function(){IN.tipo=this.value;incidencias()};$('iN').onclick=function(){nuevaInc(null)};
 [].forEach.call($('rhB').querySelectorAll('[data-ok],[data-no]'),function(b){b.onclick=async function(){var ok=!!b.dataset.ok;var r=await sb.from('rh_incidencias').update({estatus:ok?'aprobada':'rechazada',aprobado_por:A.me().user_id}).eq('id',+(b.dataset.ok||b.dataset.no));if(err(r))return;await cargarP();incidencias()}});
 [].forEach.call($('rhB').querySelectorAll('[data-ed]'),function(b){b.onclick=function(){nuevaInc(null,L.find(function(x){return x.id===+b.dataset.ed}))}});
 [].forEach.call($('rhB').querySelectorAll('[data-del]'),function(b){b.onclick=async function(){var x=L.find(function(y){return y.id===+b.dataset.del});if(!confirm('¿Quitar este registro?'))return;var r=await sb.from('rh_incidencias').delete().eq('id',x.id);if(err(r))return;await sb.from('rh_historial').insert({personal_id:x.personal_id,evento:'Registro quitado',detalle:TIPOS[x.tipo]+' '+fd(x.desde)+' ('+num(x.dias)+' día(s))'});await cargarP();incidencias()}});
 [].forEach.call($('rhB').querySelectorAll('[data-ver]'),function(a){a.onclick=function(){abrir(a.dataset.ver)}});
}
function nuevaInc(pid,E,despues){E=E?Object.assign({},E):null;if(E)pid=E.personal_id;
 var o=modal('<span class="tag">Vacaciones e incidencias</span><h3>'+(E?'Corregir registro':'Registrar')+'</h3><label>Trabajador</label>'+selPer('nP',pid,!E)+'<div id="nS" class="dim" style="margin:4px 0 8px"></div>'+
  '<div class="two"><div><label>Tipo</label><select class="inp" id="nT">'+Object.keys(TIPOS).map(function(k){return'<option value="'+k+'">'+TIPOS[k]+'</option>'}).join('')+'</select></div><div><label>Estatus</label><select class="inp" id="nE"><option value="aprobada">Aprobada</option><option value="solicitada">Por autorizar (avisa a Dirección)</option></select></div></div>'+
  '<div class="two"><div><label>Desde</label><input class="inp" type="date" id="nD" value="'+hoy()+'"></div><div><label>Hasta</label><input class="inp" type="date" id="nH" value="'+hoy()+'"></div></div>'+
  '<div class="two"><div><label>Días (sin contar domingos)</label><input class="inp" type="number" step="0.5" id="nN" value="1"></div><div><label>Folio (incapacidad)</label><input class="inp" id="nF"></div></div>'+
  '<label>Motivo / comentario</label><input class="inp" id="nM"><label class="btn ghost sm" style="cursor:pointer;margin-top:8px">Adjuntar comprobante<input type="file" id="nA" hidden></label> <span id="nAn" class="dim"></span>'+
  '<div class="acts"><button class="btn ghost" id="nX">Cancelar</button><button class="btn" id="nG">Guardar</button></div>');
 var q=function(s){return o.querySelector(s)};
 function sal(){var s=SAL[+q('#nP').value];q('#nS').textContent=s?'Vacaciones: le quedan '+num(s.disponibles)+' de '+s.derecho+' días ('+s.anios+' año(s) de antigüedad).':''}
 function dias(){q('#nN').value=diasEntre(q('#nD').value,q('#nH').value||q('#nD').value)}
 if(E){q('#nT').value=E.tipo;q('#nE').value=E.estatus==='rechazada'?'aprobada':E.estatus;q('#nD').value=E.desde;q('#nH').value=E.hasta;q('#nN').value=Number(E.dias);q('#nF').value=E.folio||'';q('#nM').value=E.motivo||'';if(E.archivo)q('#nAn').textContent='Ya tiene comprobante (suba otro sólo si lo quiere cambiar)';q('#nG').textContent='Guardar cambios'}
 q('#nP').onchange=sal;sal();q('#nD').onchange=function(){if(q('#nH').value<q('#nD').value)q('#nH').value=q('#nD').value;dias()};q('#nH').onchange=dias;
 q('#nA').onchange=function(){q('#nAn').textContent=this.files[0]?this.files[0].name:''};
 q('#nX').onclick=function(){o.remove()};
 q('#nG').onclick=async function(){var pid2=+q('#nP').value;if(!pid2)return aviso('Elija al trabajador','err');var s=SAL[pid2],n=Number(q('#nN').value)||1;
  var antes=E&&E.tipo==='vacaciones'&&E.estatus==='aprobada'&&E.personal_id===pid2?Number(E.dias):0;
  if(q('#nT').value==='vacaciones'&&s&&n>s.disponibles+antes&&!confirm('Solo le quedan '+num(s.disponibles+antes)+' días de vacaciones. ¿Registrar de todos modos?'))return;
  this.disabled=true;var path=null,f=q('#nA').files[0];if(f){path=await subir(f,'incidencias/'+pid2);if(!path){this.disabled=false;return}}
  var d={personal_id:pid2,tipo:q('#nT').value,estatus:q('#nE').value,desde:q('#nD').value,hasta:q('#nH').value||q('#nD').value,dias:n,folio:q('#nF').value||null,motivo:q('#nM').value||null,archivo:path||(E?E.archivo:null),aprobado_por:q('#nE').value==='aprobada'?A.me().user_id:null};
  if(d.hasta<d.desde){this.disabled=false;return aviso('La fecha "hasta" no puede ser antes de "desde"','err')}
  var r=E?await sb.from('rh_incidencias').update(d).eq('id',E.id):await sb.from('rh_incidencias').insert(d);
  if(!r.error&&E)await sb.from('rh_historial').insert({personal_id:pid2,evento:'Registro corregido',detalle:TIPOS[E.tipo]+' '+fd(E.desde)+' ('+num(E.dias)+' día(s)) → '+TIPOS[d.tipo]+' '+fd(d.desde)+(d.hasta!==d.desde?' al '+fd(d.hasta):'')+' ('+num(d.dias)+' día(s))'});
  this.disabled=false;if(err(r))return;aviso(E?'Corregido':'Registrado','ok');o.remove();await cargarP();if(despues)return despues();if(TAB==='inc')incidencias();else if(TAB==='vac')vacaciones();else personal()};
}

// ================= Control de vacaciones (por año de servicio) =================
// Regla: al cumplir su año de servicio, los días que no tomó se le pagan (los marca la tarea diaria como "por pagar").
async function vacaciones(){
 var V=(await sb.from('rh_vac_periodos').select('*').order('inicio',{ascending:false})).data||[],ult={};V.forEach(function(v){if(!ult[v.personal_id])ult[v.personal_id]=v});
 var act=P.filter(function(p){return p.estatus==='activo'}),porPagar=V.filter(function(v){return v.estado==='por_pagar'});
 var filas=act.map(function(p){var s=SAL[p.id]||null,v=ult[p.id]||null,fin=s&&s.aniversario?sumarMeses(s.aniversario,12):null;return{p:p,s:s,v:v,fin:fin,d:fin?dHasta(fin):null}}).sort(function(a,b){return(a.d==null?9999:a.d)-(b.d==null?9999:b.d)});
 var pronto=filas.filter(function(x){return x.d!=null&&x.d<=60&&x.s&&x.s.disponibles>0});
 $('rhB').innerHTML='<div class="kpis"><div class="kpi"><p>Por pagar</p><h3 class="rf-neg">'+porPagar.length+'</h3><small>años cerrados con días sin tomar</small></div><div class="kpi"><p>Cierran en 60 días</p><h3>'+pronto.length+'</h3><small>con días pendientes de tomar</small></div><div class="kpi"><p>Días pendientes (todos)</p><h3>'+num(filas.reduce(function(a,x){return a+(x.s?Math.max(0,x.s.disponibles):0)},0))+'</h3><small>personal activo</small></div></div>'+
  (porPagar.length?'<div class="ch" style="margin-bottom:14px"><h4>Vacaciones por pagar</h4><p class="dim">Su año de servicio terminó y no tomaron todos sus días. Cuando se paguen en la nómina, márquelas aquí.</p>'+porPagar.map(function(v){var p=per(v.personal_id)||{},q=Math.max(0,v.derecho-Number(v.disfrutados)-Number(v.pagados));return'<div class="rf-al" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="flex:1"><b>'+esc(p.nombre||'')+'</b> · año que inició el '+fd(v.inicio)+' · le tocaban '+v.derecho+', tomó '+num(v.disfrutados)+(Number(v.pagados)?', pagados '+num(v.pagados):'')+' · <b>quedan '+num(q)+' día(s) por pagar</b></span><button class="btn sm" data-pg="'+v.id+'" data-q="'+q+'">Marcar pagadas</button></div>'}).join('')+'</div>':'')+
  (pronto.length?'<div class="ch" style="margin-bottom:14px"><h4>Su año de servicio cierra pronto</h4><p class="dim">Si no las toman antes de la fecha, se pagan.</p>'+pronto.map(function(x){return'<div class="rf-al"><b>'+esc(x.p.nombre)+'</b> · '+num(x.s.disponibles)+' día(s) sin tomar · cierra el '+fd(x.fin)+' ('+(x.d<=0?'hoy':'en '+x.d+' días')+')</div>'}).join('')+'</div>':'')+
  '<div class="fbar"><span class="dim">Haga clic en un trabajador para ver y corregir sus vacaciones. Días según la Ley Federal del Trabajo (12 el primer año, +2 por año hasta 20; después +2 cada 5 años). La antigüedad se cuenta desde el alta en el IMSS.</span><span style="flex:1"></span><button class="btn ghost sm" id="vExp">Descargar Excel</button><button class="btn sm" id="vN">+ Registrar vacaciones</button></div>'+
  '<div class="tbl"><table><thead><tr><th>Trabajador</th><th>Antigüedad desde</th><th class="num">Años</th><th class="num">Le tocan</th><th class="num">Tomados</th><th class="num">Quedan</th><th>Su año cierra</th><th>Notas del control</th><th></th></tr></thead><tbody>'+
  filas.map(function(x){var p=x.p,s=x.s;return'<tr class="ck" data-id="'+p.id+'"><td><b>'+esc(p.nombre)+'</b><br><span class="dim">'+esc(EMP_CORTO[p.razon_social]||'')+'</span></td><td>'+fd(p.fecha_alta_imss||p.fecha_ingreso)+'</td><td class="num">'+(s?s.anios:'—')+'</td><td class="num">'+(s?s.derecho:'—')+'</td><td class="num">'+(s?num(s.tomados):'—')+'</td><td class="num"><b>'+(s?num(s.disponibles):'—')+'</b></td><td>'+(x.fin?fd(x.fin)+(x.d<=60?' <span class="st pa">'+x.d+' días</span>':''):'<span class="dim">Falta fecha de ingreso</span>')+'</td><td class="dim">'+esc(x.v&&x.v.nota||'')+'</td><td><button class="btn ghost sm" data-cv="'+p.id+'">✏️ Corregir</button></td></tr>'}).join('')+'</tbody></table></div>';
 $('vN').onclick=function(){nuevaInc(null)};
 $('vExp').onclick=function(){var ws=XLSX.utils.json_to_sheet(filas.map(function(x){return{'Trabajador':x.p.nombre,'Razón social':x.p.razon_social||'','Antigüedad desde':x.p.fecha_alta_imss||x.p.fecha_ingreso||'','Años':x.s?x.s.anios:'','Le tocan':x.s?x.s.derecho:'','Tomados':x.s?x.s.tomados:'','Quedan':x.s?x.s.disponibles:'','Su año cierra':x.fin||''}}));var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Vacaciones');XLSX.writeFile(wb,'Vacaciones Capricornio '+hoy()+'.xlsx')};
 $('rhB').querySelector('.tbl tbody').onclick=function(e){var tr=e.target.closest('tr[data-id]');if(!tr)return;var pp=per(+tr.dataset.id);if(!pp)return aviso('No encontré a este trabajador; recargue la página','err');vacPersona(pp)};
 [].forEach.call($('rhB').querySelectorAll('[data-pg]'),function(b){b.onclick=async function(){var v=V.find(function(x){return x.id===+b.dataset.pg});if(!confirm('¿Confirmar que ya se pagaron '+b.dataset.q+' día(s) de vacaciones a '+((per(v.personal_id)||{}).nombre||'')+'?'))return;
  var r=await sb.from('rh_vac_periodos').update({pagados:Number(v.pagados)+Number(b.dataset.q),estado:'cerrado',nota:(v.nota?v.nota+' · ':'')+'Pagadas el '+fd(hoy())}).eq('id',v.id);if(err(r))return;await sb.from('rh_historial').insert({personal_id:v.personal_id,evento:'Vacaciones pagadas',detalle:b.dataset.q+' día(s) del año que inició el '+fd(v.inicio)});aviso('Marcadas como pagadas','ok');await cargarP();vacaciones()}});
}

async function vacPersona(p){
 var o=modal('<div class="empty">Cargando…</div>',true);
 async function pinta(){try{await pinta2()}catch(e){o.querySelector('.mdl').innerHTML='<p class="rf-neg">No se pudo abrir: '+esc(e&&e.message||String(e))+'</p><div class="acts"><button class="btn ghost" onclick="this.closest(\'.ov\').remove()">Cerrar</button></div>'}}
 async function pinta2(){
  await cargarP();var s=SAL[p.id]||null;
  var r=await Promise.all([sb.from('rh_vac_periodos').select('*').eq('personal_id',p.id).order('inicio',{ascending:false}),sb.from('rh_incidencias').select('*').eq('personal_id',p.id).eq('tipo','vacaciones').order('desde',{ascending:false})]);
  var V=r[0].data||[],I=r[1].data||[],EST={en_curso:'En curso',por_pagar:'<span class="st pa">Por pagar</span>',cerrado:'Cerrado'};
  o.querySelector('.mdl').innerHTML='<span class="tag">Vacaciones</span><h3>'+esc(p.nombre)+'</h3><p class="dim">Antigüedad desde '+fd(p.fecha_alta_imss||p.fecha_ingreso)+(s?' · '+s.anios+' año(s)':'')+'</p>'+
   (s?'<div class="kpis"><div class="kpi"><p>Le tocan este año</p><h3>'+s.derecho+'</h3></div><div class="kpi"><p>Tomados</p><h3>'+num(s.tomados)+'</h3></div><div class="kpi"><p>Le quedan</p><h3>'+num(s.disponibles)+'</h3></div></div>':'<p class="rf-neg">Falta la fecha de alta en el IMSS o de ingreso: corríjala en sus datos para calcular sus vacaciones.</p>')+
   '<h4 style="margin:14px 0 6px">Años de servicio</h4><p class="dim" style="margin:-2px 0 8px">"Tomados antes" son los días que ya llevaba tomados cuando se pasó el control al portal. Los días que se registran en el portal se suman solos.</p>'+
   '<div class="tbl"><table><thead><tr><th>Año que inicia</th><th class="num">Le tocan</th><th class="num">Tomados antes</th><th class="num">Pagados</th><th>Estado</th><th>Nota</th><th></th></tr></thead><tbody>'+
   (V.map(function(v){return'<tr><td>'+fd(v.inicio)+'</td><td class="num">'+v.derecho+'</td><td class="num">'+num(v.disfrutados)+'</td><td class="num">'+num(v.pagados)+'</td><td>'+(EST[v.estado]||esc(v.estado))+'</td><td class="dim">'+esc(v.nota||'')+'</td><td><button class="lnk" data-pe="'+v.id+'">Corregir</button></td></tr>'}).join('')||'<tr><td colspan="7" class="dim">Sin años registrados.</td></tr>')+'</tbody></table></div>'+
   '<div class="fbar" style="margin-top:6px"><button class="btn ghost sm" id="vpN">+ Agregar año de servicio</button></div>'+
   '<h4 style="margin:14px 0 6px">Vacaciones registradas</h4><div class="tbl"><table><thead><tr><th>Fechas</th><th class="num">Días</th><th>Estatus</th><th>Comentario</th><th></th></tr></thead><tbody>'+
   (I.map(function(i){return'<tr><td>'+fd(i.desde)+(i.hasta!==i.desde?' al '+fd(i.hasta):'')+'</td><td class="num">'+num(i.dias)+'</td><td>'+({aprobada:'<span class="st ac">Aprobada</span>',solicitada:'<span class="st pa">Por autorizar</span>',rechazada:'<span class="st re">Rechazada</span>'}[i.estatus]||'')+'</td><td class="dim">'+esc(i.motivo||'')+'</td><td style="white-space:nowrap"><button class="lnk" data-ie="'+i.id+'">Corregir</button> · <button class="lnk" data-id2="'+i.id+'">Quitar</button></td></tr>'}).join('')||'<tr><td colspan="5" class="dim">No hay vacaciones registradas en el portal.</td></tr>')+'</tbody></table></div>'+
   '<div class="acts"><button class="btn ghost" id="vpX">Cerrar</button><button class="btn ghost" id="vpA">Cambiar fecha de antigüedad</button><button class="btn ghost" id="vpF">Ver expediente</button><button class="btn" id="vpI">+ Registrar vacaciones</button></div>';
  var q=function(x){return o.querySelector(x)};
  q('#vpX').onclick=function(){o.remove();vacaciones()};
  q('#vpA').onclick=async function(){var f=prompt('Fecha de antigüedad (alta en el IMSS) de '+p.nombre+' (AAAA-MM-DD):',p.fecha_alta_imss||p.fecha_ingreso||'');if(f==null)return;f=f.trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(f))return aviso('Escriba la fecha como AAAA-MM-DD','err');var ant=p.fecha_alta_imss||p.fecha_ingreso;var r=await sb.from('rh_personal').update({fecha_alta_imss:f}).eq('id',p.id);if(err(r))return;await sb.from('rh_historial').insert({personal_id:p.id,evento:'Antigüedad corregida',detalle:fd(ant)+' → '+fd(f)});p.fecha_alta_imss=f;aviso('Guardado','ok');pinta()};q('#vpF').onclick=function(){o.remove();ficha(p)};
  q('#vpI').onclick=function(){nuevaInc(p.id,null,pinta)};q('#vpN').onclick=function(){periodo(p,null,pinta)};
  [].forEach.call(o.querySelectorAll('[data-pe]'),function(b){b.onclick=function(){periodo(p,V.find(function(v){return v.id===+b.dataset.pe}),pinta)}});
  [].forEach.call(o.querySelectorAll('[data-ie]'),function(b){b.onclick=function(){nuevaInc(p.id,I.find(function(i){return i.id===+b.dataset.ie}),pinta)}});
  [].forEach.call(o.querySelectorAll('[data-id2]'),function(b){b.onclick=async function(){var x=I.find(function(i){return i.id===+b.dataset.id2});if(!confirm('¿Quitar las vacaciones del '+fd(x.desde)+' ('+num(x.dias)+' día(s))? Se le regresan esos días.'))return;
   var r=await sb.from('rh_incidencias').delete().eq('id',x.id);if(err(r))return;await sb.from('rh_historial').insert({personal_id:p.id,evento:'Vacaciones quitadas',detalle:fd(x.desde)+' ('+num(x.dias)+' día(s))'});aviso('Quitadas','ok');pinta()}});
 }
 pinta();
}
function periodo(p,v,despues){v=v?Object.assign({},v):null;
 var o=modal('<span class="tag">Año de servicio</span><h3>'+(v?'Corregir':'Agregar')+' · '+esc(p.nombre)+'</h3>'+
  '<div class="two"><div><label>Año que inicia (aniversario)</label><input class="inp" type="date" id="pI" value="'+(v?v.inicio:'')+'"></div><div><label>Días que le tocan</label><input class="inp" type="number" min="0" id="pD" value="'+(v?v.derecho:'')+'"></div></div>'+
  '<div class="two"><div><label>Tomados antes del portal</label><input class="inp" type="number" step="0.5" min="0" id="pT" value="'+(v?Number(v.disfrutados):0)+'"></div><div><label>Pagados</label><input class="inp" type="number" step="0.5" min="0" id="pP" value="'+(v?Number(v.pagados):0)+'"></div></div>'+
  '<label>Estado</label><select class="inp" id="pE"><option value="en_curso">En curso</option><option value="por_pagar">Por pagar</option><option value="cerrado">Cerrado</option></select>'+
  '<label>Nota</label><input class="inp" id="pN" value="'+esc(v&&v.nota||'')+'">'+
  '<div class="acts">'+(v?'<button class="btn ghost" id="pB" style="margin-right:auto">Borrar este año</button>':'')+'<button class="btn ghost" id="pX">Cancelar</button><button class="btn" id="pG">Guardar</button></div>');
 var q=function(x){return o.querySelector(x)};if(v)q('#pE').value=v.estado;
 q('#pX').onclick=function(){o.remove()};
 if(q('#pB'))q('#pB').onclick=async function(){if(!confirm('¿Borrar el año que inicia el '+fd(v.inicio)+'? Si es el año en curso, la tarea diaria lo vuelve a crear con los días de ley.'))return;
  var r=await sb.from('rh_vac_periodos').delete().eq('id',v.id);if(err(r))return;await sb.from('rh_historial').insert({personal_id:p.id,evento:'Año de vacaciones borrado',detalle:'Año que iniciaba el '+fd(v.inicio)});o.remove();aviso('Borrado','ok');despues()};
 q('#pG').onclick=async function(){var d={personal_id:p.id,inicio:q('#pI').value,derecho:parseInt(q('#pD').value,10),disfrutados:Number(q('#pT').value)||0,pagados:Number(q('#pP').value)||0,estado:q('#pE').value,nota:q('#pN').value.trim()||null,actualizado:new Date().toISOString()};
  if(!d.inicio||isNaN(d.derecho))return aviso('Ponga la fecha y los días que le tocan','err');
  var r=v?await sb.from('rh_vac_periodos').update(d).eq('id',v.id):await sb.from('rh_vac_periodos').insert(d);if(err(r))return;
  var det=v?'Año '+fd(v.inicio)+': le tocan '+v.derecho+'→'+d.derecho+', tomados antes '+num(v.disfrutados)+'→'+num(d.disfrutados)+', pagados '+num(v.pagados)+'→'+num(d.pagados):'Año que inicia el '+fd(d.inicio)+' ('+d.derecho+' días)';
  await sb.from('rh_historial').insert({personal_id:p.id,evento:v?'Vacaciones corregidas':'Año de vacaciones agregado',detalle:det});
  o.remove();aviso('Guardado','ok');despues()};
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
function curso(c,pre,onSave,nota){
 pre=pre||{};var asis={};((c&&c.rh_curso_asist)||[]).forEach(function(x){asis[x.personal_id]=x});
 var o=modal('<span class="tag">Capacitación</span><h3>'+(c?esc(c.nombre):'Nuevo curso')+'</h3>'+
  (nota?'<div class="reco" style="margin:6px 0">'+esc(nota)+'</div>':'')+'<div class="two"><div><label>Nombre del curso</label><input class="inp" id="cNo" value="'+esc(c?c.nombre:pre.nombre||'')+'"></div><div><label>Fecha</label><input class="inp" type="date" id="cF" value="'+(c?c.fecha||'':pre.fecha||hoy())+'"></div></div>'+
  '<div class="two"><div><label>Tipo</label><select class="inp" id="cT"><option'+(c&&c.tipo==='interna'?' selected':'')+'>interna</option><option'+((c?c.tipo:pre.tipo)==='externa'?' selected':'')+'>externa</option></select></div><div><label>Instructor</label><input class="inp" id="cI" value="'+esc(c?c.instructor||'':pre.instructor||'')+'"></div></div>'+
  '<div class="two"><div><label>Horas</label><input class="inp" type="number" step="0.5" id="cH" value="'+(c?c.horas||'':'')+'"></div><div><label>Tema / área</label><input class="inp" id="cTe" value="'+esc(c?c.tema||'':pre.tema||'')+'"></div></div>'+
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
  aviso('Curso guardado','ok');o.remove();if(onSave)onSave(r.data);else capacitacion()};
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

var st=document.createElement('style');st.textContent='.rh-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:10px}.rh-tc{background:var(--card);border:1px solid var(--line);border-left:4px solid var(--line2);border-radius:10px;padding:10px 12px;cursor:pointer;display:flex;flex-direction:column;gap:3px;font-size:.84rem}.rh-tc:hover{border-color:var(--or)}.rh-tc b{font-size:.92rem}.rh-tc.ok{border-left-color:var(--ok)}.rh-tc.wa{border-left-color:#e0a100}.rh-tc.bad{border-left-color:var(--bad)}.rh-tc.gr{border-left-color:var(--tx3)}.rh-tl{display:flex;align-items:center;gap:6px;font-size:.76rem;font-weight:600;color:var(--tx2)}.rh-tl i{width:9px;height:9px;border-radius:50%;background:var(--tx3);flex:none}.ok>.rh-tl i,.rh-tl.ok i{background:var(--ok)}.wa>.rh-tl i,.rh-tl.wa i{background:#e0a100}.bad>.rh-tl i,.rh-tl.bad i{background:var(--bad)}.bad>.rh-tl{color:var(--bad)}.rh-tl.big{font-size:.9rem;margin:4px 0 12px}.rh-tl.big i{width:12px;height:12px}.rh-tf{display:flex;gap:10px;margin-top:4px;color:var(--tx3);font-size:.76rem}.rh-ca{white-space:nowrap;font-size:.8rem}.rh-cks{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}.rh-ck{font-size:.78rem;padding:3px 8px;border-radius:20px;border:1px solid var(--line)}.rh-ck.si{color:var(--ok)}.rh-ck.no{color:var(--bad)}.rh-ops{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:6px;margin:6px 0 10px}.rh-ops label{display:flex;gap:8px;align-items:center;border:1px solid var(--line);border-radius:8px;padding:8px;cursor:pointer;margin:0}.rh-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:10px}.rh-kv{display:grid;grid-template-columns:minmax(130px,auto) 1fr;gap:6px 14px;font-size:.88rem;margin-top:10px}.rh-kv>div:nth-child(odd){color:var(--tx3)}'+
 '.rh-asis{max-height:320px;overflow:auto;border:1px solid var(--line);border-radius:10px;padding:6px}.rh-asis label{display:flex;gap:8px;align-items:center;padding:5px 6px;border-bottom:1px solid var(--line);font-size:.88rem}.rh-asis label .inp{width:80px;margin-left:auto;padding:4px 8px}'+
 '.rh-kan{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:10px}.rh-kan>div{background:rgba(127,127,127,.06);border-radius:10px;padding:8px;font-size:.82rem}.rh-card{background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px;margin-top:6px;cursor:pointer}'+
 '.rh-hb{display:grid;grid-template-columns:minmax(110px,35%) 1fr 46px;gap:8px;align-items:center;font-size:.84rem;margin-bottom:6px}.rh-hb i{display:block;height:12px;background:var(--or);border-radius:4px}.rh-hb b{text-align:right}';document.head.appendChild(st);
window.RH={render:render};
})();
