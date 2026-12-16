/* Calidad · Cumplimiento ISO por área: qué procesos lleva cada área, con qué porcentaje y quién va atrasado.
   Imprime el reporte y descarga la evidencia en ZIP (todo, por fechas o por evento). Lo ven Calidad y Dirección. */
(function(){
var A,sb,esc,$,F={desde:new Date().getFullYear()+'-01-01',hasta:null},ULT=null;
function hoy(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function fd(s){if(!s)return'—';var p=String(s).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function pct(x){return x==null||isNaN(x)?'—':Math.round(x*1000)/10+' %'}
function sem(v,m){return v==null?'gr':v>=m?'ok':v>=m-0.1?'wa':'bad'}
function aviso(t,k){if(window.OFF&&OFF.aviso)OFF.aviso(t,k||'ok');else alert(t)}
function limpio(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 ._-]+/g,'_').replace(/\s+/g,' ').trim().slice(0,90)}
function modal(h){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl wide">'+h+'</div>';document.body.appendChild(o);o.addEventListener('mousedown',function(e){if(e.target===o)o.remove()});return o}
var AREAS=[['direccion','Dirección'],['ingenieria','Ingeniería'],['calidad','Calidad'],['rh','Recursos Humanos'],['compras','Compras'],['administracion','Administración'],['refacciones','Refacciones']];

// ---------- datos ----------
async function datos(){
 var desde=F.desde,hasta=F.hasta||hoy();
 RHISO.prep({sb:sb,esc:esc,$:$,fd:fd,hoy:hoy,aviso:aviso,P:function(){return[]},per:function(){return null},esDir:A.esDir,me:A.me});await RHISO.cargarDatos();ISO.init(A);
 var r=await sb.rpc('sgc_rh',{desde:desde,hasta:hasta});if(r.error)throw r.error;var RH=r.data;
 var T=[];for(var i=0;;i+=1000){var t=await sb.from('intra_trabajos').select('id,ot,cliente_id,descripcion,estatus,fecha_inicio,fecha_entrega,oc_archivo,owner,origen').order('id',{ascending:false}).range(i,i+999);if(t.error)throw t.error;T=T.concat(t.data||[]);if(!t.data||t.data.length<1000)break}
 T=T.filter(function(t){var f=t.fecha_inicio||t.fecha_entrega;return!(t.origen==='carga_inicial'&&t.estatus==='terminado')&&(t.estatus!=='terminado'||!f||(f>=desde&&f<=hasta))});
 var R=await ISO.regs(T.map(function(t){return t.id}));T.forEach(function(t){t._av=ISO.avance(t,R.filter(function(x){return x.trabajo_id===t.id}))});
 return{desde:desde,hasta:hasta,RH:RH,T:T,C:await ISO.clientes()};
}
// ---------- cálculo por área ----------
function calcular(X){
 var RH=X.RH,M=RH.metas||{},hasta=X.hasta,yH=+hasta.slice(0,4),mH=+hasta.slice(5,7),out={};
 // Ingeniería · expediente F-PLA-007 por OT
 var term=X.T.filter(function(t){return t.estatus==='terminado'}),act=X.T.filter(function(t){return t.estatus!=='terminado'}),comp=term.filter(function(t){return t._av[0]===t._av[1]});
 var porR={};X.T.forEach(function(t){var k=t.owner||'';porR[k]=porR[k]||{n:0,ok:0,s:0,falta:[]};porR[k].n++;porR[k].s+=t._av[0]/t._av[1];if(t._av[0]===t._av[1])porR[k].ok++;else porR[k].falta.push(t)});
 var resp=Object.keys(porR).map(function(k){var x=porR[k];return{quien:(A.nombres||{})[k]||'Ingeniería (sin responsable asignado en la OT)',n:x.n,ok:x.ok,v:x.s/x.n,falta:x.falta}}).sort(function(a,b){return a.v-b.v});
 out.ingenieria={proc:[
  {n:'Expediente ISO completo en OT terminadas (F-PLA-007)',v:term.length?comp.length/term.length:null,meta:1,det:comp.length+' de '+term.length+' OT terminadas con expediente completo',quien:resp.filter(function(r){return r.falta.some(function(t){return t.estatus==='terminado'})}).map(function(r){return r.quien})},
  {n:'Avance del expediente en OT activas',v:act.length?act.reduce(function(s,t){return s+t._av[0]/t._av[1]},0)/act.length:null,meta:0.5,det:act.length+' OT activas · avance promedio de sus documentos',quien:resp.filter(function(r){return r.falta.some(function(t){return t.estatus!=='terminado'})}).map(function(r){return r.quien})}],resp:resp};
 // RH
 var cap=RH.cap.filter(function(c){return c.anio<yH||(c.anio===yH&&(c.mes_original||c.mes)<=mH)}),prog=cap.filter(function(c){return!c.no_programado&&c.estado!=='cancelado'}),hech=prog.filter(function(c){return c.estado==='realizado'&&c.mes===(c.mes_original||c.mes)}),atr=prog.filter(function(c){return c.estado!=='realizado'});
 var cl=RH.clima.filter(function(c){return c.enc.anio===yH})[0],clP=null;if(cl){var Cn={};(cl.conteos||[]).forEach(function(c){Cn[c.pregunta]=c});clP=RHISO.climaPuntaje(Cn).total}
 var planAb=RH.clima.reduce(function(s,c){return s+(c.plan||[]).filter(function(a){return a.estado==='abierta'}).length},0);
 var dY=RH.desemp.filter(function(d){return d.periodo===yH}),fl=RH.flex,rhN=(RH.rh||[]).map(function(m){return m.nombre}).join(' y ')||'Recursos Humanos';
 var cv=RH.contratos,okc=RH.activos?Math.max(0,RH.activos-cv.vencidos-cv.sin_contrato)/RH.activos:null;
 out.rh={proc:[
  {n:'Programa de capacitación (F-RHU-008)',v:prog.length?hech.length/prog.length:null,meta:M.capacitacion||0.6,det:hech.length+' de '+prog.length+' cursos realizados en su mes · '+atr.length+' sin registrar',quien:atr.length?[rhN]:[],lista:atr.map(function(c){return c.curso+' ('+RHISO.MES[(c.mes_original||c.mes)-1]+(c.estado==='reprogramado'?', reprogramado a '+RHISO.MES[c.mes-1]:'')+')'})},
  {n:'Encuesta de clima laboral '+yH+' (F-RHU-011)',v:cl?(cl.enc.estado==='cerrada'?1:0.5):0,meta:1,det:cl?('Encuesta '+(cl.enc.estado==='cerrada'?'cerrada':'abierta')+(clP!=null?' · resultado '+pct(clP)+' (meta '+pct(M.clima||0.7)+')':'')):'No se ha aplicado la encuesta '+yH,quien:cl&&cl.enc.estado==='cerrada'?[]:[rhN],lista:planAb?[planAb+' acción(es) del plan de acción siguen abiertas']:[]},
  {n:'Evaluación de desempeño '+yH+' (F-RHU-007)',v:RH.activos?RH.desemp_eval/RH.activos:null,meta:1,det:RH.desemp_eval+' de '+RH.activos+' activos evaluados'+(dY.length?' · resultado '+pct(dY.reduce(function(s,d){return s+Number(d.promedio||0)},0)/dY.length/4):''),quien:RH.desemp_eval<RH.activos?[rhN]:[]},
  {n:'Evaluación de flexibilidad (F-RHU-009)',v:fl.length?fl.reduce(function(s,f){return s+Number(f.cumplimiento||0)},0)/fl.length:0,meta:M.flexibilidad||0.8,det:fl.length?fl.length+' evaluaciones en el periodo':'Sin evaluaciones capturadas en el periodo',quien:fl.length?[]:[rhN]},
  {n:'Contratos vigentes del personal',v:okc,meta:1,det:cv.vencidos+' vencidos · '+cv.sin_contrato+' sin contrato registrado · '+cv.sin_archivo+' sin archivo escaneado',quien:(cv.vencidos+cv.sin_contrato)?[rhN]:[]}],resp:[]};
 AREAS.forEach(function(a){var x=out[a[0]];if(x){var v=x.proc.filter(function(p){return p.v!=null});x.v=v.length?v.reduce(function(s,p){return s+Math.min(1,p.v/(p.meta||1))},0)/v.length:null}});
 return out;
}

// ---------- pantalla ----------
async function render(api,box){
 A=api;sb=api.sb;esc=api.esc;$=api.$;
 box.innerHTML='<div class="fbar"><label>Desde</label><input class="inp" type="date" id="sD" value="'+F.desde+'"><label>Hasta</label><input class="inp" type="date" id="sH" value="'+(F.hasta||hoy())+'">'+
  '<span style="flex:1"></span><button class="btn ghost sm" id="sP">Imprimir reporte</button><button class="btn ghost sm" id="sE">ZIP por evento</button><button class="btn sm" id="sZ">Descargar ZIP del periodo</button></div><div id="sB"><div class="empty">Revisando los procesos de cada área…</div></div>';
 $('sD').onchange=function(){F.desde=this.value;render(A,box)};$('sH').onchange=function(){F.hasta=this.value;render(A,box)};
 var X;try{X=await datos()}catch(e){$('sB').innerHTML='<div class="reco">No se pudo leer: '+esc(e.message||e)+'</div>';return}
 ULT=X;var K=calcular(X);
 var pend=[];AREAS.forEach(function(a){var x=K[a[0]];if(!x)return;x.proc.forEach(function(p){if(p.v!=null&&p.v<(p.meta||1))p.quien.forEach(function(q){pend.push({area:a[1],quien:q,proc:p.n,v:p.v,det:p.det})})})});
 $('sB').innerHTML='<p class="dim" style="margin:0 0 12px">Periodo '+fd(X.desde)+' al '+fd(X.hasta)+'. Cada porcentaje se calcula con lo que el área registró en el portal.</p>'+
  '<div class="sgc-ar">'+AREAS.map(function(a){var x=K[a[0]];return'<div class="sgc-a '+(x?sem(x.v,0.9):'gr')+'"><b>'+a[1]+'</b><h3>'+(x?pct(x.v):'—')+'</h3><small>'+(x?x.proc.length+' procesos':'Sin procesos ISO en el portal todavía')+'</small></div>'}).join('')+'</div>'+
  (pend.length?'<div class="ch" style="margin:14px 0"><h4>Quién va atrasado en sus procesos ('+pend.length+')</h4><div class="tbl"><table><thead><tr><th>Área</th><th>Responsable</th><th>Proceso</th><th class="num">Avance</th><th>Detalle</th></tr></thead><tbody>'+pend.sort(function(a,b){return a.v-b.v}).map(function(p){return'<tr><td>'+esc(p.area)+'</td><td><b>'+esc(p.quien)+'</b></td><td>'+esc(p.proc)+'</td><td class="num rf-neg"><b>'+pct(p.v)+'</b></td><td class="dim">'+esc(p.det)+'</td></tr>'}).join('')+'</tbody></table></div></div>':'<div class="reco" style="margin:14px 0">Todas las áreas con procesos en el portal van al corriente en este periodo.</div>')+
  AREAS.filter(function(a){return K[a[0]]}).map(function(a){var x=K[a[0]];return'<div class="ch" style="margin-bottom:14px"><div class="sgc-h"><h4>'+a[1]+'</h4><span class="st '+(x.v>=0.9?'ac':x.v>=0.7?'pa':'re')+'">'+pct(x.v)+'</span><span style="flex:1"></span><button class="btn ghost sm" data-za="'+a[0]+'">ZIP de '+a[1]+'</button></div>'+
   x.proc.map(function(p){var c=sem(p.v,p.meta||1);return'<div class="sgc-p"><div><b>'+esc(p.n)+'</b><br><span class="dim">'+esc(p.det)+(p.quien.length&&p.v<(p.meta||1)?' · Responsable: <b>'+esc(p.quien.join(', '))+'</b>':'')+'</span>'+(p.lista&&p.lista.length?'<details><summary class="dim">Ver pendientes ('+p.lista.length+')</summary><ul>'+p.lista.map(function(l){return'<li>'+esc(l)+'</li>'}).join('')+'</ul></details>':'')+'</div><div class="sgc-b"><i class="'+c+'" style="width:'+Math.min(100,(p.v||0)*100)+'%"></i></div><em class="'+(c==='bad'?'rf-neg':'')+'">'+pct(p.v)+'</em></div>'}).join('')+
   (x.resp.length?'<details style="margin-top:8px"><summary><b>Por responsable</b></summary><div class="tbl" style="margin-top:6px"><table><thead><tr><th>Responsable</th><th class="num">OT</th><th class="num">Expediente completo</th><th class="num">Avance promedio</th><th>OT incompletas</th></tr></thead><tbody>'+x.resp.map(function(r){return'<tr><td><b>'+esc(r.quien)+'</b></td><td class="num">'+r.n+'</td><td class="num">'+r.ok+'</td><td class="num '+(r.v<0.9?'rf-neg':'')+'">'+pct(r.v)+'</td><td class="dim">'+r.falta.slice(0,12).map(function(t){return esc(t.ot)+' ('+t._av[0]+'/'+t._av[1]+')'}).join(', ')+(r.falta.length>12?' y '+(r.falta.length-12)+' más':'')+'</td></tr>'}).join('')+'</tbody></table></div></details>':'')+'</div>'}).join('');
 $('sP').onclick=function(){RHISO.imprimir(reporteHTML(X,K))};
 $('sZ').onclick=function(){zipear(X,K,null,this)};
 $('sE').onclick=function(){porEvento(X,K)};
 [].forEach.call(box.querySelectorAll('[data-za]'),function(b){b.onclick=function(){zipear(X,K,{area:b.dataset.za},b)}});
}

// ---------- documentos HTML ----------
var CSS='body{font-family:Arial,sans-serif;font-size:11px;margin:22px;color:#111}h2,h3{margin:6px 0}table{border-collapse:collapse;width:100%;margin:6px 0 12px}td,th{border:1px solid #777;padding:4px 6px;vertical-align:top;text-align:left}th{background:#eee}.r{color:#b91c1c;font-weight:bold}.n{text-align:right}';
function doc(t,b){return'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>'+esc(t)+'</title><style>'+CSS+'</style></head><body><p style="font-size:10px;color:#555">OLEOHIDRÁULICA ESPECIALIZADA DE IRAPUATO · Sistema de Gestión de Calidad</p>'+b+'</body></html>'}
function reporteHTML(X,K){return doc('Cumplimiento ISO por área','<h2>CUMPLIMIENTO ISO POR ÁREA</h2><p>Periodo del '+fd(X.desde)+' al '+fd(X.hasta)+' · generado el '+fd(hoy())+'</p>'+
 '<table><tr><th>Área</th><th class="n">Cumplimiento</th></tr>'+AREAS.map(function(a){var x=K[a[0]];return'<tr><td>'+a[1]+'</td><td class="n">'+(x?pct(x.v):'Sin procesos en el portal')+'</td></tr>'}).join('')+'</table>'+
 AREAS.filter(function(a){return K[a[0]]}).map(function(a){var x=K[a[0]];return'<h3>'+a[1]+' · '+pct(x.v)+'</h3><table><tr><th>Proceso</th><th class="n">Avance</th><th>Detalle</th><th>Responsable si va atrasado</th></tr>'+x.proc.map(function(p){return'<tr><td>'+esc(p.n)+'</td><td class="n'+(p.v<(p.meta||1)?' r':'')+'">'+pct(p.v)+'</td><td>'+esc(p.det)+(p.lista&&p.lista.length?'<br>Pendientes: '+p.lista.map(esc).join('; '):'')+'</td><td>'+(p.v<(p.meta||1)?esc(p.quien.join(', ')):'')+'</td></tr>'}).join('')+'</table>'+
  (x.resp.length?'<table><tr><th>Responsable</th><th class="n">OT</th><th class="n">Completas</th><th class="n">Avance</th></tr>'+x.resp.map(function(r){return'<tr><td>'+esc(r.quien)+'</td><td class="n">'+r.n+'</td><td class="n">'+r.ok+'</td><td class="n'+(r.v<0.9?' r':'')+'">'+pct(r.v)+'</td></tr>'}).join('')+'</table>':'')}).join('')+
 '<br><br><table><tr><td style="height:40px;vertical-align:bottom;text-align:center">Elaboró (Calidad)</td><td style="vertical-align:bottom;text-align:center">Revisó (Dirección)</td></tr></table>')}
function cursoHTML(c){return doc('Lista de asistencia '+c.nombre,'<h2>LISTA DE ASISTENCIA A CAPACITACIÓN</h2><table><tr><th>Curso</th><td>'+esc(c.nombre)+'</td><th>Fecha</th><td>'+fd(c.fecha)+'</td></tr><tr><th>Tipo</th><td>'+esc(c.tipo||'')+'</td><th>Instructor</th><td>'+esc(c.instructor||'')+'</td></tr><tr><th>Horas</th><td>'+(c.horas||'')+'</td><th>DC-3</th><td>'+(c.dc3?'Sí':'No')+'</td></tr></table><table><tr><th>#</th><th>Nombre</th><th>Puesto</th><th class="n">Calificación</th><th>Firma</th></tr>'+(c.asistentes||[]).map(function(a,i){return'<tr><td>'+(i+1)+'</td><td>'+esc(a.nombre)+'</td><td>'+esc(a.puesto||'')+'</td><td class="n">'+(a.calificacion==null?'':a.calificacion)+'</td><td style="width:120px"></td></tr>'}).join('')+'</table>')}
function programaHTML(L,anio){var M=RHISO.MES;return doc('Programa de capacitación '+anio,'<h2>PROGRAMA DE CAPACITACIÓN '+anio+' · F-RHU-008</h2><table><tr><th>Curso</th><th>Tipo</th><th>Dirigido a</th><th>Expositor</th><th>Mes programado</th><th>Mes real</th><th>Estado</th><th>Justificación / nota</th></tr>'+L.map(function(c){return'<tr><td>'+esc(c.curso)+'</td><td>'+esc(c.tipo||'')+'</td><td>'+esc(c.dirigido||'')+'</td><td>'+esc(c.expositor||'')+'</td><td>'+M[(c.mes_original||c.mes)-1]+'</td><td>'+M[c.mes-1]+'</td><td'+(c.estado!=='realizado'?' class="r"':'')+'>'+esc(c.estado)+(c.no_programado?' (no programado)':'')+(c.fecha_real?' '+fd(c.fecha_real):'')+'</td><td>'+esc([c.justificacion,c.nota].filter(Boolean).join(' · '))+'</td></tr>'}).join('')+'</table>'+
 '<h3>Cumplimiento por mes</h3><table><tr><th>Mes</th><th class="n">Programados</th><th class="n">Realizados en su mes</th><th class="n">Resultado</th></tr>'+M.map(function(m,i){var x=RHISO.capMes(L,i+1);return x.p?'<tr><td>'+m+'</td><td class="n">'+x.p+'</td><td class="n">'+x.r+'</td><td class="n">'+pct(x.v)+'</td></tr>':''}).join('')+'</table>')}
function climaHTML(c){var Cn={};(c.conteos||[]).forEach(function(x){Cn[x.pregunta]=x});var P=RHISO.climaPuntaje(Cn),Q=window.ISO_DATA.Q;
 return doc('Clima laboral '+c.enc.anio,'<h2>ENCUESTA DE CLIMA LABORAL '+c.enc.anio+' · F-RHU-011</h2><p>Resultado general: <b>'+pct(P.total)+'</b></p><table><tr><th>Dimensión</th><th class="n">Resultado</th></tr>'+RHISO.DIMS.map(function(d){return'<tr><td>'+d+'</td><td class="n">'+pct(P.dim[d])+'</td></tr>'}).join('')+'</table>'+
  '<table><tr><th>#</th><th>Reactivo</th><th>Dimensión</th><th class="n">1</th><th class="n">2</th><th class="n">3</th><th class="n">4</th><th class="n">5</th><th class="n">Resultado</th></tr>'+Q.map(function(q){var x=Cn[q[0]];return x?'<tr><td>'+q[0]+'</td><td>'+esc(q[1])+'</td><td>'+q[2]+'</td><td class="n">'+x.c1+'</td><td class="n">'+x.c2+'</td><td class="n">'+x.c3+'</td><td class="n">'+x.c4+'</td><td class="n">'+x.c5+'</td><td class="n">'+pct(RHISO.reactivo(x))+'</td></tr>':''}).join('')+'</table>'+
  ((c.plan||[]).length?'<h3>Plan de acción · F-RHU-017</h3><table><tr><th>Dimensión</th><th>Resultado / meta</th><th>Hallazgos</th><th>Actividades</th><th>Para qué</th><th>Fechas</th><th>Responsables</th><th>Eficacia</th><th>Estado</th></tr>'+c.plan.map(function(a){return'<tr><td>'+esc(a.tema||'')+'</td><td>'+pct(a.indicador)+' / '+pct(a.meta)+'</td><td>'+esc(a.hallazgos||'')+'</td><td>'+esc(a.actividades||'')+'</td><td>'+esc(a.para_que||'')+'</td><td>'+esc(a.fechas||'')+'</td><td>'+esc(a.responsables||'')+'</td><td>'+esc(a.eficacia||'')+'</td><td>'+esc(a.estado)+'</td></tr>'}).join('')+'</table>':'')+
  '<h3>Comentarios</h3><table><tr><th>Lo que consideran excepcional</th><th>Lo que piden cambiar</th></tr><tr><td><ul>'+(c.coment||[]).filter(function(k){return k.tipo==='bueno'}).map(function(k){return'<li>'+esc(k.texto)+'</li>'}).join('')+'</ul></td><td><ul>'+(c.coment||[]).filter(function(k){return k.tipo==='mejorar'}).map(function(k){return'<li>'+esc(k.texto)+'</li>'}).join('')+'</ul></td></tr></table>')}
function desHistHTML(d){return doc('Desempeño '+d.nombre,'<h2>EVALUACIÓN DE DESEMPEÑO · F-RHU-007</h2><table><tr><th>Evaluado</th><td>'+esc(d.nombre||'')+'</td><th>Puesto</th><td>'+esc(d.puesto||'')+'</td></tr><tr><th>Fecha</th><td>'+fd(d.fecha)+'</td><th>Calificación</th><td><b>'+Number(d.promedio).toFixed(2)+' de 4</b></td></tr></table><p>'+esc(d.origen||'')+'. El formato firmado está en el archivo en papel.</p>')}
function indicadoresXLSX(X){var RH=X.RH,M=RH.metas||{},wb=XLSX.utils.book_new(),H=RH.hist||[];
 var anios={};RH.cap.forEach(function(c){anios[c.anio]=1});var filas=[['Indicador','Año','Mes','Resultado','Meta','Fuente']];
 Object.keys(anios).forEach(function(a){var L=RH.cap.filter(function(c){return c.anio===+a});for(var m=1;m<=12;m++){var x=RHISO.capMes(L,m);if(x.p)filas.push(['Cumplimiento del programa de capacitación',+a,RHISO.MES[m-1],x.v,M.capacitacion,'Portal (F-RHU-008)'])}});
 RH.clima.forEach(function(c){var Cn={};(c.conteos||[]).forEach(function(x){Cn[x.pregunta]=x});filas.push(['Clima laboral',c.enc.anio,'',RHISO.climaPuntaje(Cn).total,M.clima,'Portal (F-RHU-011)'])});
 H.forEach(function(h){filas.push([h.indicador,h.anio,h.mes?RHISO.MES[h.mes-1]:'',Number(h.valor),Number(h.meta),h.fuente])});
 XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(filas),'F-SGC-012');return XLSX.write(wb,{type:'array',bookType:'xlsx'})}

// ---------- ZIP ----------
async function zipear(X,K,op,btn){
 op=op||{};if(!window.JSZip)return aviso('No se cargó la herramienta de ZIP','err');
 var txt=btn&&btn.textContent,z=new JSZip(),RH=X.RH,area=op.area,nombre;
 if(btn){btn.disabled=true;btn.textContent='Preparando…'}
 try{
  z.file('00 Reporte de cumplimiento por área.html',reporteHTML(X,K));
  if(!area||area==='rh'){var r=z.folder('Recursos Humanos'),ev=op.ev||{};
   if(!ev.tipo||ev.tipo==='curso'||ev.tipo==='programa'){var pr=r.folder('01 Capacitación F-RHU-008'),anios={};RH.cap.forEach(function(c){anios[c.anio]=1});
    if(!ev.tipo||ev.tipo==='programa')Object.keys(anios).forEach(function(a){var L=RH.cap.filter(function(c){return c.anio===+a});pr.file('Programa de capacitación '+a+'.html',programaHTML(L,a))});
    RH.cursos.filter(function(c){return!ev.id||c.id===ev.id}).forEach(function(c){pr.file('Cursos realizados/'+limpio(String(c.fecha).slice(0,10)+' '+c.nombre)+'.html',cursoHTML(c))})}
   if(!ev.tipo||ev.tipo==='clima')RH.clima.filter(function(c){return!ev.id||c.enc.anio===ev.id}).forEach(function(c){r.file('02 Clima laboral F-RHU-011/Encuesta '+c.enc.anio+'.html',climaHTML(c))});
   if(!ev.tipo||ev.tipo==='desemp')RH.desemp.filter(function(d){return!ev.id||d.periodo===ev.id}).forEach(function(d){r.file('03 Desempeño F-RHU-007/'+(d.periodo)+'/'+limpio(d.nombre)+'.html',d.criterios?RHISO.desHTML(d,{nombre:d.nombre,puesto:d.puesto}):desHistHTML(d))});
   if(!ev.tipo||ev.tipo==='flex')RH.flex.filter(function(f){return!ev.id||String(f.fecha).slice(0,4)===String(ev.id)}).forEach(function(f){r.file('04 Flexibilidad F-RHU-009/'+limpio(String(f.fecha).slice(0,10)+' '+(f.nombre||'')+' '+f.operacion)+'.html',RHISO.flexHTML(f,{nombre:f.nombre}))});
   if(!ev.tipo)r.file('05 Indicadores F-SGC-012.xlsx',indicadoresXLSX(X));
  }
  if(!area||area==='ingenieria'){var TS=op.ev&&op.ev.tipo==='ot'?X.T.filter(function(t){return t.id===op.ev.id}):(op.ev&&op.ev.tipo?[]:X.T);
   if(TS.length){if(TS.length>40&&!confirm('Se incluirán '+TS.length+' expedientes de OT con sus archivos. Puede tardar varios minutos. ¿Continuar?'))throw new Error('cancelado');
    await ISO.zip(TS,null,z.folder('Ingeniería - Expedientes por OT F-PLA-007'),function(n,t){if(btn)btn.textContent='Descargando archivos '+n+' de '+t+'…'})}}
  if(btn)btn.textContent='Armando el ZIP…';
  nombre=op.nombre||('Evidencias ISO '+(area?(AREAS.find(function(a){return a[0]===area})||[0,''])[1]+' ':'')+X.desde+' a '+X.hasta);
  var b=await z.generateAsync({type:'blob'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=limpio(nombre)+'.zip';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},2000);
  if(A.log)A.log('descarga','evidencias ISO '+nombre);
 }catch(e){if(String(e.message||e)!=='cancelado')aviso('Error: '+(e.message||e),'err')}
 if(btn){btn.disabled=false;btn.textContent=txt}
}
function porEvento(X,K){var RH=X.RH;
 var G=[['ot','Expediente de una OT (Ingeniería)',X.T.map(function(t){return[t.id,'OT '+t.ot+' · '+(X.C[t.cliente_id]||'')+' · '+t._av[0]+'/'+t._av[1]]})],
  ['curso','Curso de capacitación (lista de asistencia)',RH.cursos.map(function(c){return[c.id,fd(c.fecha)+' · '+c.nombre]})],
  ['programa','Programa de capacitación completo',[[0,'Programa del periodo']]],
  ['clima','Encuesta de clima laboral',RH.clima.map(function(c){return[c.enc.anio,'Encuesta '+c.enc.anio]})],
  ['desemp','Evaluaciones de desempeño de un periodo',Object.keys(RH.desemp.reduce(function(m,d){m[d.periodo]=1;return m},{})).map(function(p){return[+p,'Periodo '+p]})],
  ['flex','Evaluaciones de flexibilidad de un año',Object.keys(RH.flex.reduce(function(m,f){m[String(f.fecha).slice(0,4)]=1;return m},{})).map(function(y){return[+y,'Año '+y]})]];
 var o=modal('<span class="tag">Evidencias ISO</span><h3>Descargar por evento</h3><p class="dim">Solo eventos del periodo '+fd(X.desde)+' al '+fd(X.hasta)+'. Cambie las fechas arriba para ver otros.</p><label>Tipo de evento</label><select class="inp" id="vT">'+G.map(function(g,i){return'<option value="'+i+'"'+(g[2].length?'':' disabled')+'>'+g[1]+(g[2].length?'':' (no hay en el periodo)')+'</option>'}).join('')+'</select><label>Evento</label><select class="inp" id="vE"></select><div class="acts"><button class="btn ghost" id="vX">Cancelar</button><button class="btn ghost" id="vP">Imprimir</button><button class="btn" id="vG">Descargar ZIP</button></div>');
 function opts(){var g=G[+o.querySelector('#vT').value];o.querySelector('#vE').innerHTML=g[2].map(function(x){return'<option value="'+x[0]+'">'+esc(x[1])+'</option>'}).join('')}
 var first=G.findIndex(function(g){return g[2].length});o.querySelector('#vT').value=String(Math.max(0,first));opts();o.querySelector('#vT').onchange=opts;o.querySelector('#vX').onclick=function(){o.remove()};
 function sel(){var g=G[+o.querySelector('#vT').value],id=+o.querySelector('#vE').value,et=o.querySelector('#vE').selectedOptions[0];return{tipo:g[0],id:g[0]==='programa'?null:id,txt:et?et.textContent:''}}
 o.querySelector('#vG').onclick=function(){var s=sel();zipear(X,K,{area:s.tipo==='ot'?'ingenieria':'rh',ev:s,nombre:'Evidencia ISO '+s.txt},this)};
 o.querySelector('#vP').onclick=function(){var s=sel(),RH=X.RH,h=null;
  if(s.tipo==='ot'){var t=X.T.find(function(x){return x.id===s.id});ISO.regs([t.id]).then(function(R){RHISO.imprimir(ISO.checklistHTML(t,R,X.C))});return}
  if(s.tipo==='curso')h=cursoHTML(RH.cursos.find(function(c){return c.id===s.id}));
  if(s.tipo==='programa'){var a=+X.hasta.slice(0,4);h=programaHTML(RH.cap.filter(function(c){return c.anio===a}),a)}
  if(s.tipo==='clima')h=climaHTML(RH.clima.find(function(c){return c.enc.anio===s.id}));
  if(s.tipo==='desemp'){var L=RH.desemp.filter(function(d){return d.periodo===s.id});h=doc('Desempeño '+s.id,'<h2>EVALUACIONES DE DESEMPEÑO '+s.id+' · F-RHU-007</h2><table><tr><th>Nombre</th><th>Puesto</th><th>Fecha</th><th class="n">Calificación</th><th>Nivel</th></tr>'+L.map(function(d){var p=Number(d.promedio);return'<tr><td>'+esc(d.nombre)+'</td><td>'+esc(d.puesto||'')+'</td><td>'+fd(d.fecha)+'</td><td class="n'+(p<3?' r':'')+'">'+p.toFixed(2)+'</td><td>'+(p>=3.5?'Excelente':p>=3?'Bueno':p>=2?'Regular':'Deficiente')+'</td></tr>'}).join('')+'</table>')}
  if(s.tipo==='flex'){var F2=RH.flex.filter(function(f){return String(f.fecha).slice(0,4)===String(s.id)});h=doc('Flexibilidad '+s.id,'<h2>EVALUACIONES DE FLEXIBILIDAD '+s.id+' · F-RHU-009</h2><table><tr><th>Fecha</th><th>Nombre</th><th>Operación</th><th class="n">Cumple</th><th>Nivel</th></tr>'+F2.map(function(f){return'<tr><td>'+fd(f.fecha)+'</td><td>'+esc(f.nombre||'')+'</td><td>'+esc(f.operacion)+'</td><td class="n">'+pct(f.cumplimiento)+'</td><td>'+(f.nivel==null?'':f.nivel)+'</td></tr>'}).join('')+'</table>')}
  if(h)RHISO.imprimir(h)};
}

var st=document.createElement('style');st.textContent='.sgc-ar{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.sgc-a{background:var(--card);border:1px solid var(--line);border-top:4px solid var(--line2);border-radius:12px;padding:10px 12px}.sgc-a h3{margin:4px 0 0;font-size:1.5rem}.sgc-a small{color:var(--tx3);font-size:.76rem}.sgc-a.ok{border-top-color:var(--ok)}.sgc-a.wa{border-top-color:#e0a100}.sgc-a.bad{border-top-color:var(--bad)}.sgc-a.bad h3{color:var(--bad)}.sgc-a.gr h3{color:var(--tx3)}'+
 '.sgc-h{display:flex;align-items:center;gap:10px;margin-bottom:6px}.sgc-h h4{margin:0}.sgc-p{display:grid;grid-template-columns:1fr 160px 64px;gap:12px;align-items:center;padding:8px 0;border-top:1px solid var(--line);font-size:.86rem}.sgc-p em{font-style:normal;font-weight:700;text-align:right}.sgc-p ul{margin:4px 0 0;padding-left:18px;font-size:.8rem}'+
 '.sgc-b{height:10px;background:rgba(127,127,127,.18);border-radius:5px;overflow:hidden}.sgc-b i{display:block;height:100%;background:var(--tx3)}.sgc-b i.ok{background:var(--ok)}.sgc-b i.wa{background:#e0a100}.sgc-b i.bad{background:var(--bad)}@media(max-width:700px){.sgc-p{grid-template-columns:1fr 70px}.sgc-b{display:none}}';document.head.appendChild(st);
window.SGC={render:render};
})();
