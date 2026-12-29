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
'main,#view{min-width:0}'+
'.hall{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 18px}.hall ul{margin:0;padding-left:18px;line-height:1.65;color:var(--tx2);font-size:.88rem}.hall b{color:var(--tx)}'+
'#pres{position:fixed;inset:0;z-index:80;background:#E9EBEF;overflow:auto;--bg:#fff;--card:#fff;--card2:#F3F4F6;--line:#E5E7EB;--line2:#D1D5DB;--tx:#111827;--tx2:#374151;--tx3:#6B7280;color:#111827;-webkit-print-color-adjust:exact;print-color-adjust:exact}'+
'#pres .pbar{position:sticky;top:0;display:flex;gap:8px;align-items:center;padding:10px 18px;background:#111827;color:#fff;z-index:2}#pres .pbar .btn.ghost{color:#fff;border-color:#4B5563}'+
'#pres .pdeck{padding:24px;display:flex;flex-direction:column;align-items:center;gap:24px}'+
'#pres .slide{width:min(1200px,100%);aspect-ratio:16/9;background:#fff;border-radius:10px;box-shadow:0 10px 40px rgba(0,0,0,.15);position:relative;display:flex;flex-direction:column;padding:30px 40px 36px;overflow:hidden}'+
'#pres .sh{display:flex;justify-content:space-between;align-items:baseline;gap:20px;border-bottom:3px solid #FF7900;padding-bottom:8px;margin-bottom:16px}'+
'#pres .sh span{font-family:Archivo,sans-serif;font-weight:900;font-stretch:80%;text-transform:uppercase;font-size:1.6rem;color:#111827;white-space:nowrap}#pres .sh small{color:#6B7280;font-size:.78rem;text-align:right}'+
'#pres .sb{flex:1;min-height:0}#pres .sf{position:absolute;left:40px;right:40px;bottom:12px;font-size:.66rem;color:#9CA3AF;text-align:right}'+
'#pres .portada{justify-content:center;background:linear-gradient(135deg,#fff 55%,#FFF1E3)}#pres .portada h1{font-family:Archivo,sans-serif;font-weight:900;font-stretch:80%;text-transform:uppercase;font-size:3.2rem;line-height:1;margin:10px 0 14px;color:#111827}#pres .portada p{font-size:1.15rem;color:#374151;margin:4px 0}#pres .portada .mono{color:#FF7900}'+
'#pres .two2{display:grid;grid-template-columns:1fr 1fr;gap:16px}#pres .kpis{margin-bottom:14px}#pres .kpi h3{font-size:1.5rem}#pres .tbl{background:#fff}#pres .tbl table{font-size:.8rem}#pres .hall ul{font-size:.92rem}'+
'@media print{@page{size:landscape;margin:0}body.con-pres>*:not(#pres){display:none!important}#pres{position:static;background:#fff;overflow:visible}#pres .pbar{display:none}#pres .pdeck{padding:0;gap:0;display:block}#pres .slide{width:100%;height:100vh;aspect-ratio:auto;border-radius:0;box-shadow:none;break-after:page;page-break-after:always}}'+
'.pend{background:var(--card);border:1px solid rgba(255,121,0,.35);border-radius:14px;padding:4px 14px 10px;margin-bottom:14px}.pend summary{cursor:pointer;padding:8px 0;font-weight:700;color:var(--orl);font-size:.86rem}'+
'.pend .pi{padding:6px 0;border-top:1px solid var(--line);font-size:.84rem}.pend .pi b{color:var(--tx);font-weight:600}.pend .pi div{margin-top:4px;display:flex;flex-wrap:wrap;gap:6px}'+
'.pend a{cursor:pointer;padding:3px 9px;border-radius:999px;background:var(--card2);border:1px solid var(--line2);color:var(--tx2);font-size:.78rem}.pend a:hover{border-color:var(--or);color:var(--tx)}'+
'.fbar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:-6px 0 18px;padding:10px 12px;background:var(--card);border:1px solid var(--line);border-radius:14px}'+
'.fbar label{font-size:.72rem;color:var(--tx3);font-weight:700;letter-spacing:.06em;text-transform:uppercase}'+
'.fbar select.inp{padding:7px 10px}'+
'.tbl tr.mes td{background:var(--card2);color:var(--tx2);font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding-top:9px;padding-bottom:9px}'+
'.tbl tr.mes td span{color:var(--tx3);font-weight:600;letter-spacing:0;text-transform:none;margin-left:8px}'+
'.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:18px}'+
'.kpi{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px}'+
'.kpi p{margin:0;color:var(--tx2);font-size:.8rem;font-weight:600}.kpi h3{margin:6px 0 2px;font-size:1.7rem;font-variant-numeric:tabular-nums}.kpi small{color:var(--tx3);font-size:.75rem}'+
'.charts{display:grid;grid-template-columns:repeat(auto-fit,minmax(340px,1fr));gap:14px;margin-bottom:18px}'+
'.ch{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 18px;min-width:0}'+
'.ch h4{margin:0 0 4px;font-size:.92rem}.ch .dim{margin:0 0 10px}'+
'.ch svg{display:block;width:100%;height:auto;overflow:visible}.ch svg text{fill:var(--tx3);font-size:10px;font-family:inherit}'+
'.ch svg rect.m:hover{opacity:.8}'+
'.leg{display:flex;gap:14px;flex-wrap:wrap;font-size:.75rem;color:var(--tx2);margin:8px 0 0}.leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:5px;vertical-align:-1px}'+
'.hb{display:grid;grid-template-columns:minmax(90px,38%) 1fr auto;gap:6px 10px;align-items:center;font-size:.8rem}'+
'.hb .l{color:var(--tx2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hb .b{height:12px;border-radius:0 4px 4px 0;min-width:2px}.hb .v{color:var(--tx);font-variant-numeric:tabular-nums;text-align:right}'+
'.res{position:relative}.res .lst{position:absolute;top:100%;right:0;width:360px;max-width:90vw;z-index:20;background:var(--card);border:1px solid var(--line2);border-radius:12px;margin-top:4px;max-height:340px;overflow:auto;box-shadow:0 20px 50px rgba(0,0,0,.5)}'+
'.res .lst div{padding:9px 12px;cursor:pointer;font-size:.85rem;border-bottom:1px solid var(--line)}.res .lst div:hover{background:var(--card2)}.res .lst div .dim{border:0;padding:0}'+
'.kv{display:grid;grid-template-columns:140px 1fr;gap:6px 12px;font-size:.9rem;margin-bottom:8px}.kv div:nth-child(odd){color:var(--tx3)}'+
'.thread{margin-top:16px;border-top:1px solid var(--line);padding-top:12px}'+
'.msg{padding:8px 0;border-bottom:1px dashed var(--line);font-size:.88rem}.msg small{color:var(--tx3)}'+
'.msg.sg{color:var(--orl)}'+
'.bars div{display:flex;align-items:center;gap:10px;font-size:.85rem;margin:6px 0}.bars span{flex:none;width:170px;color:var(--tx2)}.bars i{height:10px;border-radius:5px;background:var(--or);display:block}'+
'@media(max-width:700px){.two{grid-template-columns:1fr}.kv{grid-template-columns:1fr}}';
document.head.appendChild(css);

var A, sb, $, esc, TAB='cot', FILT='abierta', Q='', CLIS=[], MIS=[];
var ANIO=String(new Date().getFullYear()), ING='todos', INGS=[];
var MESES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
var MES3=['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
var COLS=['#338ced','#e76624','#00a888','#d28e05','#e24d8b','#0aac23','#9887ef','#eb6263'];
var ST={aceptada:'#0aac23',abierta:'#fbb315',rechazada:'#dc3c3d'};
function anioDe(d){return d?String(d).slice(0,4):''}
function enAnio(d){return ANIO==='todos'||anioDe(d)===ANIO}
function deIng(r){return ING==='todos'||r.owner===ING}
function colorIng(uid){var i=INGS.map(function(x){return x.user_id}).indexOf(uid);return COLS[(i<0?7:i)%8]}
function mesKey(d){return d?String(d).slice(0,7):''}
function mesN(k){if(!k)return'Sin fecha';var p=k.split('-');return MESES[+p[1]-1]+' '+p[0]}
function mxc(n){if(!n)return'$0';if(n>=1e6)return'$'+(n/1e6).toFixed(n>=1e7?0:1)+' M';if(n>=1e3)return'$'+Math.round(n/1e3)+' mil';return'$'+Math.round(n)}
var MOTIVOS=['Precio','Tiempo de entrega','Se fue con otro proveedor','El cliente canceló el proyecto','Sin presupuesto del cliente','Especificación / alcance distinto','Equipo sin reparación','Por definir','Otro'];
var TC={MXN:1};async function cargaTC(){try{var r=await sb.from('intra_tipo_cambio').select('*');(r.data||[]).forEach(function(t){TC[t.moneda]=+t.mxn;TC._f=t.fuente})}catch(e){}}
function mn(x){var v=+x.monto||0;var m=x.moneda||'MXN';return m==='MXN'?v:v*(TC[m]||0)}
function mxEq(x){return x.moneda&&x.moneda!=='MXN'&&x.monto&&TC[x.moneda]?'<div class="dim" style="font-size:.78rem">≈ '+mx(mn(x))+' · TC '+TC[x.moneda].toFixed(2)+'</div>':''}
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
// ---------- selector de cliente con buscador ----------
var CLI_STOP={LA:1,EL:1,LOS:1,LAS:1,DE:1,DEL:1,Y:1,UNIDAD:1,PLANTA:1,SUCURSAL:1,CIA:1,COMPANIA:1,CV:1,SA:1,S:1,A:1,C:1,V:1,RL:1};
function cliTok(s){return normTxt(s).split(' ').filter(function(w){return w&&!CLI_STOP[w]})}
function cliTxt(c){return c.empresa+(c.planta?' · '+c.planta:'')}
function buscaCli(q,max){var T=cliTok(q);if(!T.length)return[];var out=[];
 CLIS.forEach(function(c){var W=cliTok(cliTxt(c)),s=0;
  T.forEach(function(t){if(W.indexOf(t)>=0)s+=2;else if(W.some(function(w){return w.indexOf(t)===0}))s+=1.5;else if(t.length>=3&&W.some(function(w){return w.indexOf(t)>=0}))s+=1});
  if(s>0)out.push({c:c,s:s})});
 out.sort(function(x,y){return y.s-x.s||cliTxt(x.c).localeCompare(cliTxt(y.c))});return out.slice(0,max||12).map(function(x){return x.c})}
function cliCss(){if(document.getElementById('cbxCss'))return;var st=document.createElement('style');st.id='cbxCss';
 st.textContent='.cbx{position:relative}.cbx-l{position:relative;z-index:60;background:var(--card);border:1px solid var(--line2);border-radius:10px;margin-top:4px;max-height:280px;overflow:auto;box-shadow:0 10px 30px rgba(0,0,0,.25);display:none}'+
 '.cbx-l div{padding:9px 12px;cursor:pointer;font-size:14px;color:var(--tx);border-bottom:1px solid var(--line)}.cbx-l div:last-child{border-bottom:0}.cbx-l div.on,.cbx-l div:hover{background:var(--card2)}'+
 '.cbx-l .cbx-n{color:var(--or);font-weight:600}.cbx-l .cbx-v{color:var(--tx3);cursor:default}.cbx-l .cbx-v:hover{background:none}.cbx-ok{font-size:12px;color:var(--ok);margin-top:4px;min-height:16px}';
 document.head.appendChild(st)}
function selCli(id,sel){cliCss();var c=CLIS.filter(function(x){return x.id==sel})[0];
 return'<div class="cbx"><input type="hidden" id="'+id+'" value="'+(c?c.id:'')+'"><input class="inp cbx-q" autocomplete="off" placeholder="Escriba para buscar: empresa, mina o planta…" value="'+(c?esc(cliTxt(c)):'')+'">'+
  '<div class="cbx-l"></div><div class="cbx-ok">'+(c?'✓ Cliente seleccionado':'')+'</div></div>'}
function hookCli(hid){var box=hid.parentNode,inp=box.querySelector('.cbx-q'),lst=box.querySelector('.cbx-l'),ok=box.querySelector('.cbx-ok'),R=[],k=-1;
 var desc=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value');
 function pon(c,avisa){desc.set.call(hid,c?String(c.id):'');inp.value=c?cliTxt(c):'';ok.textContent=c?'✓ Cliente seleccionado':'';lst.style.display='none';if(avisa)hid.dispatchEvent(new Event('change'))}
 Object.defineProperty(hid,'value',{get:function(){return desc.get.call(hid)},set:function(v){pon(CLIS.filter(function(x){return String(x.id)===String(v)})[0]||null,false)}});
 function pinta(){var q=inp.value.trim();R=q.length>=2?buscaCli(q,12):[];k=-1;
  lst.innerHTML=R.map(function(c,i){return'<div data-i="'+i+'">'+esc(cliTxt(c))+'</div>'}).join('')+
   (q.length>=2&&!R.length?'<div class="cbx-v">No se encontró ningún cliente con "'+esc(q)+'".</div>':'')+
   (q.length>=2?'<div class="cbx-n" data-n="1">+ Registrar cliente nuevo'+(R.length?' (no está en la lista)':'')+'</div>':'<div class="cbx-v">Escriba al menos 2 letras…</div>');
  lst.style.display='block'}
 async function nuevo(){lst.style.display='none';var id=await nuevoCliente(inp.value.trim());if(id)pon(CLIS.filter(function(x){return x.id===id})[0],true)}
 inp.addEventListener('input',function(){if(desc.get.call(hid)){desc.set.call(hid,'');ok.textContent='';hid.dispatchEvent(new Event('change'))}pinta()});
 inp.addEventListener('focus',function(){if(!desc.get.call(hid))pinta();else inp.select()});
 inp.addEventListener('blur',function(){setTimeout(function(){lst.style.display='none';if(!desc.get.call(hid)&&inp.value.trim())ok.innerHTML='<span style="color:var(--bad)">Elija un cliente de la lista o regístrelo como nuevo.</span>'},180)});
 inp.addEventListener('keydown',function(e){var it=lst.querySelectorAll('[data-i],[data-n]');if(!it.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();k=(k+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;[].forEach.call(it,function(x,i){x.className=(x.dataset.n?'cbx-n':'')+(i===k?' on':'')});it[k].scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){e.preventDefault();var t=it[k<0?0:k];if(t.dataset.n)nuevo();else pon(R[+t.dataset.i],true)}
  else if(e.key==='Escape')lst.style.display='none'});
 lst.addEventListener('mousedown',function(e){e.preventDefault();var t=e.target.closest('[data-i],[data-n]');if(!t)return;if(t.dataset.n)nuevo();else pon(R[+t.dataset.i],true)});
}
async function nuevoCliente(pref){
 return new Promise(function(res){
  var o=modal('<div class="mono">Catálogo</div><h3>Registrar cliente nuevo</h3>'+
   '<label>Empresa</label><input class="inp" id="nEmp" placeholder="Ej. MINERA MEXICANA CIENEGA" value="'+esc(pref||'')+'">'+
   '<label>Planta / unidad / sucursal (opcional)</label><input class="inp" id="nPla" placeholder="Ej. Unidad La Ciénega, Silao…">'+
   '<div id="nPar"></div>'+
   '<div class="acts"><button class="btn ghost" id="nX">Cancelar</button><button class="btn" id="nOk">Registrar</button></div>');
  var q=function(i){return o.querySelector('#'+i)};
  function parecidos(){var L=buscaCli(q('nEmp').value+' '+q('nPla').value,6);
   q('nPar').innerHTML=L.length?'<div class="dim" style="margin-top:12px">¿Es alguno de estos? Ya están registrados:</div>'+L.map(function(c){return'<button class="btn ghost sm" style="margin:6px 6px 0 0" data-c="'+c.id+'">'+esc(cliTxt(c))+'</button>'}).join(''):''}
  parecidos();q('nEmp').addEventListener('input',parecidos);q('nPla').addEventListener('input',parecidos);
  q('nPar').onclick=function(e){var b=e.target.closest('[data-c]');if(b){o.remove();res(+b.dataset.c)}};
  q('nX').onclick=function(){o.remove();res(null)};
  setTimeout(function(){q('nEmp').focus()},50);
  q('nOk').onclick=async function(){
   var e=q('nEmp').value.trim().toUpperCase(),p=q('nPla').value.trim().toUpperCase();
   if(!e)return alert('Escriba la empresa.');
   var ig=CLIS.filter(function(c){return normTxt(c.empresa)===normTxt(e)&&normTxt(c.planta)===normTxt(p)})[0];
   if(ig){o.remove();return res(ig.id)}
   var r=await sb.from('intra_clientes').insert({empresa:e,planta:p}).select().single();
   if(r.error){if(/duplicate/i.test(r.error.message)){await cargaClientes();var ex=CLIS.filter(function(c){return c.empresa.toLowerCase()===e.toLowerCase()&&(c.planta||'').toLowerCase()===p.toLowerCase()})[0];o.remove();return res(ex?ex.id:null)}return err(r.error)}
   A.log('cliente_alta',e+(p?' · '+p:''));await cargaClientes();if(!CLIS.some(function(c){return c.id===r.data.id}))CLIS.push(r.data);o.remove();res(r.data.id)};
 })}

// ---------- asignar máquina / área y personas ----------
var MAQ_SIN=['nave','ofip','rack','bancos','escalera','almacen','caseta','oficina','edificio','cuarto','jaula','compresor','estac'],COLAB=null;
function maquinas(){return window.MAPA?MAPA.maquinas().filter(function(m){return MAQ_SIN.indexOf(m.tipo)<0}):[]}
function maqN(id){var m=window.MAPA?MAPA.maquinas().filter(function(x){return x.id===id})[0]:null;return m?m.corto:id}
async function colaboradores(){if(COLAB)return COLAB;var r=await sb.rpc('intra_colaboradores');COLAB=(r.data||[]);return COLAB}
function buscaTxt(L,q,txt){var T=normTxt(q).split(' ').filter(Boolean);if(!T.length)return L.slice(0,40);return L.map(function(x){var W=normTxt(txt(x)).split(' '),s=0;T.forEach(function(t){if(W.some(function(w){return w.indexOf(t)===0}))s+=2;else if(W.some(function(w){return w.indexOf(t)>=0}))s+=1});return{x:x,s:s}}).filter(function(o){return o.s>0}).sort(function(a,b){return b.s-a.s}).slice(0,15).map(function(o){return o.x})}
function selector(box,o){cliCss();var sel=o.multi?(o.val||[]).slice():(o.val||null),R=[],k=-1;
 box.innerHTML='<div class="cbx">'+(o.multi?'<div class="chips-sel"></div>':'')+'<input class="inp cbx-q" autocomplete="off" placeholder="'+esc(o.ph||'Escriba para buscar…')+'"><div class="cbx-l"></div></div>';
 var inp=box.querySelector('.cbx-q'),lst=box.querySelector('.cbx-l'),ch=box.querySelector('.chips-sel');
 function pintaSel(){if(o.multi){ch.innerHTML=sel.map(function(id,i){var x=o.items().filter(function(y){return o.key(y)===id})[0];return'<span class="chip-s">'+esc(x?o.label(x):id)+'<b data-q="'+i+'">×</b></span>'}).join('')}
  else{var x=o.items().filter(function(y){return o.key(y)===sel})[0];inp.value=x?o.label(x):''}}
 function pinta(){R=buscaTxt(o.items().filter(function(x){return!o.multi||sel.indexOf(o.key(x))<0}),inp.value,function(x){return o.label(x)+' '+(o.sub?o.sub(x):'')});k=-1;
  lst.innerHTML=R.map(function(x,i){return'<div data-i="'+i+'">'+esc(o.label(x))+(o.sub&&o.sub(x)?' <span class="dim">· '+esc(o.sub(x))+'</span>':'')+'</div>'}).join('')||'<div class="cbx-v">No se encontró.</div>';lst.style.display='block'}
 function elige(x){if(!x)return;if(o.multi){sel.push(o.key(x));inp.value='';pintaSel();pinta();inp.focus()}else{sel=o.key(x);pintaSel();lst.style.display='none'}o.onChange&&o.onChange(sel)}
 inp.addEventListener('input',pinta);inp.addEventListener('focus',function(){if(!o.multi&&sel)inp.select();pinta()});
 inp.addEventListener('blur',function(){setTimeout(function(){lst.style.display='none';if(!o.multi)pintaSel()},180)});
 inp.addEventListener('keydown',function(e){var it=lst.querySelectorAll('[data-i]');if(!it.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();k=(k+(e.key==='ArrowDown'?1:-1)+it.length)%it.length;[].forEach.call(it,function(x,i){x.className=i===k?'on':''})}else if(e.key==='Enter'){e.preventDefault();elige(R[k<0?0:k])}else if(e.key==='Escape')lst.style.display='none'});
 lst.addEventListener('mousedown',function(e){e.preventDefault();var t=e.target.closest('[data-i]');if(t)elige(R[+t.dataset.i])});
 if(ch)ch.addEventListener('click',function(e){var b=e.target.closest('[data-q]');if(b){sel.splice(+b.dataset.q,1);pintaSel();o.onChange&&o.onChange(sel)}});
 pintaSel();return{get:function(){return sel}}}
function asigCss(){if(document.getElementById('asigCss'))return;var st=document.createElement('style');st.id='asigCss';
 st.textContent='.chips-sel{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.chip-s{display:inline-flex;align-items:center;gap:6px;background:var(--card2);border:1px solid var(--line2);border-radius:999px;padding:5px 6px 5px 12px;font-size:14px}.chip-s b{cursor:pointer;width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:var(--line)}.asg{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 12px;border:1px solid var(--line);border-radius:10px;margin-bottom:8px}.asg b{color:var(--orl)}';document.head.appendChild(st)}
async function formAsig(t,a,onOk){asigCss();await colaboradores();
 var o=modal('<div class="mono">OT '+esc(t.ot)+'</div><h3>'+(a?'Cambiar asignación':'Asignar máquina y personas')+'</h3>'+
  '<label>Máquina o área donde se va a trabajar</label><div id="aM"></div>'+
  '<label>Quién va a trabajar (puede elegir varios)</label><div id="aP"></div>'+
  '<p class="dim" style="margin-top:8px">Así sale en el mapa de planta: la máquina en verde con esta OT y las personas trabajando en ella.</p>'+
  '<div class="acts"><button class="btn ghost" id="aX">Cancelar</button><button class="btn" id="aOk">Guardar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};
 var sm=selector(q('aM'),{items:maquinas,key:function(m){return m.id},label:function(m){return m.corto},sub:function(m){return m.nombre!==m.corto?m.nombre:''},val:a?a.maquina:null,ph:'Ej. torno 4, dobladora, área de producción 2…'});
 var sp=selector(q('aP'),{multi:true,items:function(){return COLAB},key:function(p){return p.id},label:function(p){return p.nombre_corto},sub:function(p){return p.puesto||''},val:a?a.personal:[],ph:'Escriba el nombre…'});
 q('aX').onclick=function(){o.remove()};
 q('aOk').onclick=async function(){var m=sm.get(),p=sp.get();if(!m)return alert('Elija la máquina o el área.');if(!p.length)return alert('Elija al menos a una persona.');
  this.disabled=true;var r=a?await sb.from('intra_asignaciones').update({maquina:m,personal:p}).eq('id',a.id):await sb.from('intra_asignaciones').insert({trabajo_id:t.id,maquina:m,personal:p,activo:true});
  if(r.error){this.disabled=false;return err(r.error)}
  var nom=p.map(function(id){var x=COLAB.filter(function(c){return c.id===id})[0];return x?x.nombre_corto:id}).join(', ');
  await nota('trabajo',t.id,'sistema',(a?'Cambió la asignación: ':'Asignada a ')+maqN(m)+' · '+nom+'.');o.remove();onOk&&onOk()};
}
async function asignacionesHTML(t,box,own,reabrir){asigCss();
 var r=await sb.from('intra_asignaciones').select('*').eq('trabajo_id',t.id).eq('activo',true).order('creado');var L=r.data||[];if(L.length)await colaboradores();
 box.innerHTML='<div style="margin:14px 0 6px;font-weight:700">Dónde se trabaja</div>'+(L.map(function(a){return'<div class="asg"><span style="flex:1"><b>'+esc(maqN(a.maquina))+'</b> · '+esc(a.personal.map(function(id){var x=(COLAB||[]).filter(function(c){return c.id===id})[0];return x?x.nombre_corto:'—'}).join(', '))+'</span>'+
   (own?'<button class="btn ghost sm" data-ae="'+a.id+'">Cambiar</button><button class="btn ghost sm" data-at="'+a.id+'">Ya terminó aquí</button>':'')+'</div>'}).join('')||'<p class="dim">Todavía no se asigna máquina ni personas.</p>')+
  (own&&t.estatus!=='terminado'?'<button class="btn sm" data-an="1">+ Asignar máquina y personas</button>':'');
 box.onclick=async function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.an)formAsig(t,null,reabrir);
  else if(b.dataset.ae)formAsig(t,L.filter(function(a){return a.id===+b.dataset.ae})[0],reabrir);
  else if(b.dataset.at){var a=L.filter(function(x){return x.id===+b.dataset.at})[0];if(!confirm('¿Ya se terminó la parte de esta OT en '+maqN(a.maquina)+'? La máquina queda libre en el mapa.'))return;
   var u=await sb.from('intra_asignaciones').update({activo:false,terminado:new Date().toISOString()}).eq('id',a.id);if(u.error)return err(u.error);await nota('trabajo',t.id,'sistema','Terminó en '+maqN(a.maquina)+'.');reabrir&&reabrir()}};
}

async function refaDeOT(t,box){var r=await sb.rpc('ref_cots_ing2');var L=(r.data||[]).filter(function(c){return c.ot_id===t.id});if(!L.length){box.innerHTML='';return}
 var E={enviada:'Enviada',autorizada:'Autorizada',rechazada:'No autorizada',surtida:'Surtida',borrador:'Borrador'};
 box.innerHTML='<div style="margin:14px 0 6px;font-weight:700">Refacciones para esta OT</div>'+L.map(function(c){return'<div class="asg"><span style="flex:1"><b>Cotización '+esc(c.numero)+'</b> · '+fd(c.fecha)+' · '+(c.partidas||[]).length+' partida(s) · $'+Number(c.total||0).toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})+' sin IVA'+(c.fecha_entrega?' · entrega '+fd(c.fecha_entrega):'')+'</span><span class="st '+(c.estatus==='autorizada'||c.estatus==='surtida'?'ac':c.estatus==='rechazada'?'re':'ab')+'">'+(E[c.estatus]||c.estatus)+'</span></div>'}).join('')+'<p class="dim">Se ven completas en la pestaña Refacciones.</p>'}

// ---------- render principal ----------
async function render(api){
 A=api;sb=api.sb;$=api.$;esc=api.esc;
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Ingeniería</h2></div></div>'+
  '<div class="tabs" id="itabs">'+[['cot','Cotizaciones'],['trab','Trabajos (OT)'],['planos','Planos'],['iso','Expedientes ISO'],['refa','Refacciones'],['mapa','Mapa'],['hist','Historial 2019–2025'],['cli','Clientes'],['doc','Documentos']].concat(A.esDir()?[['ind','Indicadores']]:[]).map(function(t){
   return'<div class="tab'+(t[0]===TAB?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('')+'</div><div id="ifil"></div><div id="ibody"></div>';
 $('itabs').onclick=function(e){var t=e.target.closest('.tab');if(t){TAB=t.dataset.t;render(A)}};
 if(window.REFA&&REFA.badgeIng)REFA.badgeIng(A);
 await cargaClientes();await cargaTC();
 if(!INGS.length){var cr=await sb.rpc('intra_companeros');INGS=(cr.data||[]).filter(function(x){return x.departamento==='ingenieria'&&x.user_id}).sort(function(a,b){return a.nombre<b.nombre?-1:1})}
 filtros();
 if(TAB==='cot')return cotizaciones();
 if(TAB==='trab')return trabajos();
 if(TAB==='cli')return clientes();
 if(TAB==='ind')return indicadores();
 if(TAB==='hist')return historial();
 if(TAB==='mapa')return mapa();
 if(TAB==='planos')return planos();
 if(TAB==='iso'){if(window.ISO)return ISO.lista(A,$('ibody'),A.esDir()?'Expediente ISO (F-PLA-007) de cada OT. Toque una OT para ver, subir o llenar sus documentos; marque varias para descargarlas en un ZIP con una carpeta por OT.':'Expediente ISO (F-PLA-007) de sus OT. Toque una OT para subir o llenar sus documentos.');return}
 if(TAB==='refa')return refa();
 if(DOCV==='mios'){$('ibody').innerHTML='<div class="tool"><button class="chip" id="dvC">📁 Por empresa</button><button class="chip on">Mis archivos sueltos</button></div><p class="dim" style="margin:4px 0 12px">'+(A.esDir()?'Dirección ve las carpetas de todo el personal del área.':'Solo usted y Dirección pueden ver esta carpeta.')+'</p><div id="docs"></div>';$('dvC').onclick=function(){DOCV='cli';render(A)};A.docs();return}
 return carpetasCli();
}

function hreq(){return{cliN:cliN,hilo:hilo}}
var RSUB='req';
async function refa(){var b=$('ibody');var n=window.REQ?await REQ.pendIng(A):0;
 b.innerHTML='<div class="tool">'+[['req','Requisiciones de material'+(n?' <span class="st ab">'+n+' por autorizar</span>':'')],['cot','Cotizaciones de Refacciones a Oleo']].map(function(t){return'<button class="chip'+(RSUB===t[0]?' on':'')+'" data-s="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div><div id="rqb"></div>';
 [].forEach.call(b.querySelectorAll('.chip[data-s]'),function(c){c.onclick=function(){RSUB=c.dataset.s;refa()}});
 if(RSUB==='req'&&window.REQ)return REQ.paraIng($('rqb'),A,hreq());
 if(window.REFA)return REFA.paraIng($('rqb'),A);$('rqb').innerHTML='<div class="empty">No disponible.</div>'}
// ---------- filtros por año / ingeniero y búsqueda exacta ----------
function filtros(){
 if(TAB==='cli'||TAB==='doc'||TAB==='mapa'||TAB==='planos'||TAB==='refa'||TAB==='iso'){$('ifil').innerHTML='';return}
 var y=new Date().getFullYear(),ys=[];for(var i=y;i>=2019;i--)ys.push(String(i));
 $('ifil').innerHTML='<div class="fbar"><label>Año</label><select class="inp" id="fA"><option value="todos">Todos los años</option>'+ys.map(function(v){return'<option'+(v===ANIO?' selected':'')+'>'+v+'</option>'}).join('')+'</select>'+
  (A.esDir()?'<label style="margin-left:8px">Ingeniero</label><select class="inp" id="fI"><option value="todos">Todos</option>'+INGS.map(function(x){return'<option value="'+x.user_id+'"'+(x.user_id===ING?' selected':'')+'>'+esc(x.nombre)+'</option>'}).join('')+'</select>':'')+
  '<span style="flex:1"></span><div class="res"><input class="inp" id="fB" placeholder="Buscar OT o folio exacto…" style="width:230px" autocomplete="off"><div class="lst hide" id="fL"></div></div></div>';
 if(ANIO==='todos')$('fA').value='todos';
 $('fA').onchange=function(){ANIO=this.value;render(A)};
 if($('fI'))$('fI').onchange=function(){ING=this.value;render(A)};
 var tm;$('fB').oninput=function(){var v=this.value.trim();clearTimeout(tm);if(!v){$('fL').classList.add('hide');return}tm=setTimeout(function(){buscar(v)},250)};
 $('fB').onkeydown=function(e){if(e.key==='Escape'){this.value='';$('fL').classList.add('hide')}};
}
async function abrir(tipo,id){
 if(tipo==='cot'){var r=await sb.from('intra_cotizaciones').select('*').eq('id',id).single();if(r.data){MIS=[r.data];verCot(r.data.id)}}
 else if(tipo==='trab'){var r2=await sb.from('intra_trabajos').select('*').eq('id',id).single();if(r2.data){TRAB=[r2.data];var m={};m[r2.data.id]=r2.data;verTrab(r2.data.id,m)}}
}
async function buscar(v){
 var q=v.replace(/[%_,()*]/g,'');if(!q)return;
 var a=await Promise.all([
  sb.from('intra_trabajos').select('id,ot,cliente_id,descripcion,estatus,owner').ilike('ot',q+'%').order('ot').limit(8),
  sb.from('intra_cotizaciones').select('id,folio,cliente_id,descripcion,estatus,owner,fecha').ilike('folio',q+'%').order('folio').limit(8),
  sb.from('intra_historial_ot').select('id,ot,cliente_id,descripcion,estatus,fecha_ingreso').ilike('ot',q+'%').order('ot').limit(8)]);
 var it=[];
 (a[0].data||[]).forEach(function(x){it.push({t:'trab',id:x.id,h:'<b>OT '+esc(x.ot)+'</b> · '+esc(cliN(x.cliente_id))+'<div class="dim">Trabajo '+esc(x.estatus)+' · '+esc(quien(x.owner))+' · '+esc(x.descripcion)+'</div>'})});
 (a[1].data||[]).forEach(function(x){it.push({t:'cot',id:x.id,h:'<b>Cotización '+esc(x.folio)+'</b> · '+esc(cliN(x.cliente_id))+'<div class="dim">'+esc(x.estatus)+' · '+fd(x.fecha)+' · '+esc(x.descripcion)+'</div>'})});
 (a[2].data||[]).forEach(function(x){it.push({t:'hist',id:x.id,ot:x.ot,h:'<b>OT '+esc(x.ot)+'</b> · '+esc(cliN(x.cliente_id))+'<div class="dim">Historial · '+fd(x.fecha_ingreso)+' · '+esc(x.descripcion||'')+'</div>'})});
 var L=$('fL');if(!L)return;L.classList.remove('hide');
 L.innerHTML=it.length?it.map(function(x,i){return'<div data-i="'+i+'">'+x.h+'</div>'}).join(''):'<div class="dim">Sin resultados para “'+esc(v)+'”.</div>';
 L.onclick=function(e){var d=e.target.closest('[data-i]');if(!d)return;var x=it[+d.dataset.i];L.classList.add('hide');
  if(x.t==='hist'){TAB='hist';HQ=x.ot;ANIO='todos';render(A)}else abrir(x.t,x.id)};
}
// ---------- gráficas (SVG propio, sin librerías externas) ----------
function chartV(cols,opt){ // cols:[{lab,full,segs:[{v,c,n}]}]
 opt=opt||{};var W=560,H=opt.H||210,pl=46,pb=22,pt=16,n=cols.length||1;
 var tots=cols.map(function(c){return c.segs.reduce(function(s,x){return s+(x.v||0)},0)});
 var max=Math.max.apply(null,tots.concat([0]));
 if(!max)return'<div class="dim" style="padding:34px 0;text-align:center">Sin datos para este periodo.</div>';
 var step=Math.pow(10,Math.floor(Math.log10(max)));var top=Math.ceil(max/step)*step;if(top/step<=2)top=Math.ceil(max/(step/2))*(step/2);
 var bw=Math.min(34,(W-pl)/n*0.6),g='',f=opt.fmt||function(v){return Math.round(v)};
 [0,0.5,1].forEach(function(k){var y=pt+(H-pb-pt)*(1-k);g+='<line x1="'+pl+'" x2="'+W+'" y1="'+y+'" y2="'+y+'" stroke="var(--line)" stroke-width="1"/><text x="'+(pl-6)+'" y="'+(y+3)+'" text-anchor="end">'+f(top*k)+'</text>'});
 cols.forEach(function(c,i){var cx=pl+(W-pl)/n*(i+.5),y=H-pb,segs=c.segs.filter(function(z){return z.v>0});
  segs.forEach(function(sg,j){var h=(H-pb-pt)*sg.v/top,last=j===segs.length-1;y-=h;
   var gap=last?0:2,hh=Math.max(h-gap,1),yy=y+gap,tip=esc(c.full||c.lab)+' · '+esc(sg.n)+': '+f(sg.v);
   if(last){var r=Math.min(4,hh,bw/2);g+='<path class="m" d="M'+(cx-bw/2)+','+(yy+hh)+'V'+(yy+r)+'Q'+(cx-bw/2)+','+yy+' '+(cx-bw/2+r)+','+yy+'H'+(cx+bw/2-r)+'Q'+(cx+bw/2)+','+yy+' '+(cx+bw/2)+','+(yy+r)+'V'+(yy+hh)+'Z" fill="'+sg.c+'"><title>'+tip+'</title></path>'}
   else g+='<rect class="m" x="'+(cx-bw/2)+'" y="'+yy+'" width="'+bw+'" height="'+hh+'" fill="'+sg.c+'"><title>'+tip+'</title></rect>'});
  if(opt.tot&&tots[i])g+='<text x="'+cx+'" y="'+(y-5)+'" text-anchor="middle" style="fill:var(--tx2)">'+f(tots[i])+'</text>';
  g+='<text x="'+cx+'" y="'+(H-6)+'" text-anchor="middle">'+esc(c.lab)+'</text>'});
 g+='<line x1="'+pl+'" x2="'+W+'" y1="'+(H-pb)+'" y2="'+(H-pb)+'" stroke="var(--line2)" stroke-width="1"/>';
 return'<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(opt.aria||'Gráfica')+'">'+g+'</svg>';
}
function leyenda(it){return'<div class="leg">'+it.map(function(x){return'<span><i style="background:'+x[1]+'"></i>'+esc(x[0])+'</span>'}).join('')+'</div>'}
function chartH(rows,fmt,color){ // rows:[{l,v,c}]
 if(!rows.length)return'<div class="dim" style="padding:20px 0">Sin datos para este periodo.</div>';
 var max=Math.max.apply(null,rows.map(function(r){return r.v}))||1;
 return'<div class="hb">'+rows.map(function(r){return'<div class="l" title="'+esc(r.l)+'">'+esc(r.l)+'</div><div><div class="b" style="width:'+Math.max(1,r.v/max*100)+'%;background:'+(r.c||color||'#338ced')+'" title="'+esc(r.l)+': '+(fmt?fmt(r.v):r.v)+'"></div></div><div class="v">'+(fmt?fmt(r.v):r.v)+'</div>'}).join('')+'</div>';
}
function filaMes(k,ncol,extra){return'<tr class="mes"><td colspan="'+ncol+'">'+mesN(k)+'<span>'+extra+'</span></td></tr>'}

// ---------- pendientes automáticos ----------
async function pendientes(el){
 if(!el)return;
 var a=await Promise.all([todo(function(){return sb.from('intra_cotizaciones').select('id,folio,cliente_id,monto,moneda,fecha,estatus,owner,actualizado,motivo_rechazo').order('id')}),
  todo(function(){return sb.from('intra_trabajos').select('id,ot,cliente_id,cotizacion_id,fecha_inicio,fecha_entrega,estatus,autorizacion,oc_archivo,owner,origen,terminado_en').order('id')})]);
 var C=(a[0].data||[]).filter(deIng),TT=(a[1].data||[]).filter(deIng),conOt={};TT.forEach(function(t){if(t.cotizacion_id)conOt[t.cotizacion_id]=1});
 var T=TT.filter(function(t){return t.estatus!=='terminado'}),hoyS0=hoy();
 var malC=C.filter(function(x){return!x.fecha||x.fecha>hoyS0||x.fecha<'2015-01-01'});
 var malT=TT.filter(function(t){return(t.terminado_en&&t.terminado_en>hoyS0)||(t.estatus==='terminado'&&!t.terminado_en)||(t.fecha_inicio&&t.fecha_inicio>hoyS0)||(t.fecha_entrega&&(t.fecha_entrega<'2015-01-01'||t.fecha_entrega>'2035-01-01'))});
 var porDef=C.filter(function(x){return x.estatus==='rechazada'&&x.motivo_rechazo==='Por definir'});
 var hoyS=hoy(),it=[];
 var seg=C.filter(function(x){return x.estatus==='abierta'&&dias(x.fecha)>=7}).sort(function(a,b){return(+b.monto||0)-(+a.monto||0)});
 var vence=T.filter(function(t){var d=dias(hoyS,t.fecha_entrega);return d>=0&&d<=3});
 var atr=T.filter(function(t){return t.fecha_entrega<hoyS});
 var sinOt=C.filter(function(x){return x.estatus==='aceptada'&&!conOt[x.id]&&dias(x.actualizado||x.fecha)<=90});
 var doc=T.filter(function(t){return!t.cotizacion_id||(t.autorizacion==='orden_compra'&&!t.oc_archivo)});
 function lst(L,f){return L.slice(0,6).map(f).join('')+(L.length>6?'<span class="dim"> y '+(L.length-6)+' más</span>':'')}
 if(seg.length)it.push(['Dar seguimiento: cotizaciones sin respuesta hace 7 días o más',lst(seg,function(x){return'<a data-cot="'+x.id+'">'+esc(x.folio)+' · '+esc(cliN(x.cliente_id))+' · '+dias(x.fecha)+' d</a>'})]);
 if(vence.length)it.push(['Se entregan en los próximos 3 días',lst(vence,function(t){return'<a data-trab="'+t.id+'">OT '+esc(t.ot)+' · '+fd(t.fecha_entrega)+'</a>'})]);
 if(atr.length)it.push(['Atrasados: registre por qué y la nueva fecha',lst(atr,function(t){return'<a data-trab="'+t.id+'">OT '+esc(t.ot)+' · '+dias(t.fecha_entrega)+' d</a>'})]);
 if(sinOt.length)it.push(['Aceptadas sin OT liberada',lst(sinOt,function(x){return'<a data-cot="'+x.id+'">'+esc(x.folio)+'</a>'})]);
 if(malC.length||malT.length)it.push(['Datos por corregir: fechas imposibles o faltantes',lst(malC,function(x){return'<a data-cot="'+x.id+'">Cot. '+esc(x.folio)+' · '+fd(x.fecha)+'</a>'})+lst(malT,function(t){return'<a data-trab="'+t.id+'">OT '+esc(t.ot)+'</a>'})]);
 if(porDef.length)it.push(['No autorizadas sin motivo real (“Por definir”): registre por qué',lst(porDef,function(x){return'<a data-cot="'+x.id+'">'+esc(x.folio)+'</a>'})]);
 if(doc.length)it.push(['Trabajos sin cotización u orden de compra adjunta',lst(doc,function(t){return'<a data-trab="'+t.id+'">OT '+esc(t.ot)+'</a>'})]);
 el.innerHTML=it.length?'<details class="pend" open><summary>Pendientes de hoy · el sistema detectó '+it.length+' tipo'+(it.length>1?'s':'')+' de pendiente</summary>'+it.map(function(x){return'<div class="pi"><b>'+x[0]+'</b><div>'+x[1]+'</div></div>'}).join('')+'</details>':'';
 el.onclick=function(e){var t=e.target.closest('[data-cot],[data-trab]');if(t)abrir(t.dataset.cot?'cot':'trab',+(t.dataset.cot||t.dataset.trab))};
}
// ---------- mapa de planta ----------
function mapa(){
 var b=$('ibody');
 if(!window.MAPA){b.innerHTML='<div class="empty">Cargando mapa…</div>';window.addEventListener('mapa-listo',function(){if(TAB==='mapa')mapa()},{once:true});return}
 b.innerHTML='<div class="empty">Cargando mapa…</div>';
 sb.rpc('intra_mapa_estado').then(function(r){if(TAB!=='mapa')return;try{MAPA.render(b,{estado:r.data||{}})}catch(e){b.innerHTML='<div class="empty">No se pudo abrir el mapa en este equipo: '+esc(e.message||String(e))+'</div>'}});
}
// ---------- cotizaciones ----------
async function cotizaciones(){
 var r=await todo(function(){return sb.from('intra_cotizaciones').select('*').order('fecha',{ascending:false}).order('id',{ascending:false})});
 if(r.error)return $('ibody').innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';
 MIS=(r.data||[]).filter(function(x){return enAnio(x.fecha)&&deIng(x)});
 var n={abierta:0,aceptada:0,rechazada:0};MIS.forEach(function(x){n[x.estatus]++});
 $('ibody').innerHTML='<div class="tool">'+
  [['abierta','Activas · sin respuesta'],['aceptada','Aceptadas'],['rechazada','Rechazadas'],['todas','Todas']].map(function(f){
   return'<button class="chip'+(FILT===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+(A.esDir()?'<b>'+(f[0]==='todas'?MIS.length:n[f[0]])+'</b>':'')+'</button>'}).join('')+
  '<input class="inp" id="qq" placeholder="Buscar folio, cliente o descripción" style="flex:1;min-width:200px" value="'+esc(Q)+'">'+
  '<button class="btn" id="bSube">+ Subir cotización</button></div><div id="cgA"></div><div id="pend"></div><div id="smc"></div><div class="tbl" id="ct"></div>';
 [].forEach.call(document.querySelectorAll('.chip[data-f]'),function(c){c.onclick=function(){FILT=c.dataset.f;cotizaciones()}});
 $('qq').oninput=function(){Q=this.value;pinta()};
 $('bSube').onclick=function(){subir()};pendientes($('pend'));if(window.CARGA)CARGA.aviso(A,$('cgA'));if(window.REQ)REQ.compartidasConmigo(A,$('smc'),hreq());
 pinta();
 function pinta(){
  var q=Q.toLowerCase();
  var L=MIS.filter(function(x){return(FILT==='todas'||x.estatus===FILT)&&(!q||(x.folio+' '+cliN(x.cliente_id)+' '+x.descripcion).toLowerCase().indexOf(q)>=0)});
  var verQ=A.esDir()||L.some(function(x){return x.owner!==A.me().user_id});
  if(!L.length){$('ct').innerHTML='<div class="empty">'+(MIS.length?'No hay cotizaciones con ese filtro.':'No hay cotizaciones en '+(ANIO==='todos'?'el periodo':ANIO)+'. Cambie el año arriba o use “Subir cotización”.')+'</div>';return}
  var nc=verQ?7:6,mk='',grp={};L.forEach(function(x){var k=mesKey(x.fecha);var g=grp[k]=grp[k]||{n:0,m:0};g.n++;g.m+=mn(x)});
  $('ct').innerHTML='<table><tr><th>Folio</th><th>Cliente</th><th>Descripción</th><th class="num">Monto</th><th>Fecha</th><th>'+(FILT==='abierta'?'Días sin respuesta':'Estatus')+'</th>'+(verQ?'<th>Ingeniero</th>':'')+'</tr>'+
   L.map(function(x){var k=mesKey(x.fecha),hd='';if(k!==mk){mk=k;hd=filaMes(k,nc,A.esDir()?grp[k].n+' cotizaci'+(grp[k].n===1?'ón':'ones')+' · '+mx(grp[k].m):'')}
    var est=FILT==='abierta'?(function(d){return'<span class="sem '+(d>30?'r':d>15?'a':'v')+'"><i></i>'+d+' día'+(d===1?'':'s')+'</span>'})(dias(x.fecha)):
     '<span class="st '+(x.estatus==='abierta'?'ab':x.estatus==='aceptada'?'ac':'re')+'">'+x.estatus+'</span>'+(x.motivo_rechazo?'<div class="dim">'+esc(x.motivo_rechazo)+'</div>':'');
    return hd+'<tr class="ck" data-id="'+x.id+'"><td><b>'+esc(x.folio)+'</b>'+(x.compartida?' <span class="dim">· compartida</span>':'')+'</td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+esc(x.descripcion)+'</td><td class="num">'+mx(x.monto,x.moneda)+mxEq(x)+'</td><td>'+fd(x.fecha)+'</td><td>'+est+'</td>'+(verQ?'<td>'+esc(quien(x.owner))+'</td>':'')+'</tr>'}).join('')+'</table>';
  $('ct').onclick=function(e){var tr=e.target.closest('tr[data-id]');if(tr)verCot(+tr.dataset.id)};
 }
}
// ---------- lectura automática de cotizaciones (Excel de la plantilla o PDF) ----------
async function leerPdf(file){
 try{
  if(!window.pdfjsLib)return'';
  pdfjsLib.GlobalWorkerOptions.workerSrc='/pdfjs/pdf.worker.min.js';
  var doc=await pdfjsLib.getDocument({data:await file.arrayBuffer()}).promise,t='';
  for(var i=1;i<=Math.min(doc.numPages,3);i++){var c=await(await doc.getPage(i)).getTextContent();t+=c.items.map(function(x){return x.str}).join(' ')+'\n'}
  return t;
 }catch(e){return''}
}
function adivinarPdf(t){
 var o={partidas:[],materiales:[]};if(!t)return o;var T=t.replace(/\s+/g,' ');
 var m=T.match(/cotizaci[oó]n\s*n[°ºo]?\.?\s*:?\s*([A-Z]{0,4}[-\s]?\d{3,6})/i)||T.match(/\bcot\.?\s*[-#:]?\s*(\d{3,6})/i);if(m)o.folio=m[1].replace(/\s/g,'');
 var st=T.match(/subtotal[^0-9$]{0,15}\$?\s*([\d,]+(?:\.\d{1,2})?)/i);if(st)o.subtotal=parseFloat(st[1].replace(/,/g,''));
 var tot=T.match(/total:?[^0-9$]{0,15}\$?\s*([\d,]+(?:\.\d{1,2})?)/gi);if(tot){var v=tot[tot.length-1].match(/([\d,]+(?:\.\d{1,2})?)\s*$/);if(v)o.total=parseFloat(v[1].replace(/,/g,''))}
 var en=T.match(/tiempo de entrega:?\s*([^.]{3,80})/i);if(en)o.entrega=en[1].trim();
 var pg=T.match(/condiciones de pago:?\s*([^.]{2,60})/i);if(pg)o.pago=pg[1].trim();
 if(/\bUSD\b|d[oó]lares/i.test(T))o.moneda='USD';
 o.textoCliente=T.slice(0,600);
 return o;
}
function sv(v){return v==null?'':(v instanceof Date?v.toISOString().slice(0,10):String(v).trim())}
function nv(v){if(typeof v==='number')return v;var m=String(v==null?'':v).replace(/[$,\s]/g,'').match(/-?\d+(\.\d+)?/);return m?parseFloat(m[0]):null}
async function leerExcel(file){
 if(!window.XLSX)return null;
 var wb;try{wb=XLSX.read(await file.arrayBuffer(),{type:'array',cellDates:true})}catch(e){return null}
 var hoja=function(p){var n=wb.SheetNames.filter(function(x){return x.trim().toUpperCase().indexOf(p)===0})[0];return n?XLSX.utils.sheet_to_json(wb.Sheets[n],{header:1,raw:true,defval:null,blankrows:true}):null};
 var c=hoja('COTIZ');if(!c)return null;
 var o={partidas:[],materiales:[]},modo=0;
 c.slice(0,120).forEach(function(row){var t=row.slice(0,8).map(sv),up=t.map(function(x){return x.toUpperCase()});
  if(up[0]==='ÍTEM:'||up[0]==='ITEM:'){modo=1;return}
  up.forEach(function(x,j){
   if(/^COTIZACI[ÓO]N N/.test(x))o.folio=sv(row[j+1]).replace(/\.0$/,'');
   if(x==='OLEO-COT')o.cliente=t[0]||t.slice(0,j).filter(Boolean)[0]||'';
   if(x==='SUBTOTAL'){o.subtotal=nv(row[j+1]);modo=2}
   if(/^IVA/.test(x))o.iva=nv(row[j+1]);
   if(/^TOTAL/.test(x))o.total=nv(row[j+1]);
   if(x.indexOf('IRAPUATO, GTO')>=0&&row[j+1]){var f=row[j+1];o.fecha=f instanceof Date?new Date(f.getTime()-f.getTimezoneOffset()*6e4).toISOString().slice(0,10):sv(f).slice(0,10)}
   if(/^TIEMPO DE ENTREGA/.test(x))o.entrega=t.slice(j+1).filter(Boolean)[0]||'';
   if(/^CONDICIONES DE PAGO/.test(x))o.pago=t.slice(j+1).filter(Boolean)[0]||'';
   if(/^ING\./.test(x)&&x.length>8)o.elaboro=t[j];
   if(x.indexOf('MONEDA NACIONAL')>=0)o.moneda='MXN';
   if(/D[OÓ]LAR|\bUSD\b/.test(x))o.moneda='USD';
  });
  if(modo===1&&t[2]&&t[2]!=='0')o.partidas.push({cant:nv(row[1]),desc:t[2],imp:nv(row[4])});
 });
 var p=hoja('PEDIDO'),on=0;
 if(p)p.slice(0,40).some(function(row){var t=row.slice(0,8).map(sv);
  if(t[1]==='PART.'){on=1;return false}
  if(on){if(/^OBSERV/i.test(t[1]))return true;
   if(t[5]&&t[5]!=='0'&&!/^mano de obra/i.test(t[5]))o.materiales.push({cant:nv(t[2]),unidad:t[3]||null,stock:t[4]||null,desc:t[5],precio:nv(row[6])})}
  return false});
 var ot=hoja('O.T'),hdr=0,vistos={};
 if(ot)ot.slice(0,40).forEach(function(row){var t=row.slice(0,14).map(sv);
  t.forEach(function(x,j){if(x==='AUTORIZACION'&&t[j+1])o.autorizacion=t[j+1]});
  if(t[1]==='PIEZA'){hdr=1;return}
  if(hdr&&!o.materiales.length&&t[3]&&t[3]!=='0'&&!/^mano de obra/i.test(t[3])&&!vistos[t[3].toLowerCase()]){vistos[t[3].toLowerCase()]=1;o._matOT=(o._matOT||[]).concat([{cant:null,unidad:null,stock:null,desc:t[3],precio:null}])}});
 if(!o.materiales.length&&o._matOT)o.materiales=o._matOT;
 var p0=o.partidas[0];
 o.descripcion=p0?p0.desc.replace(/,?\s*consistente en:?\s*$/i,'').trim():'';
 return o;
}
function plazoDe(txt){
 var t=(txt||'').toLowerCase();if(!t)return null;
 if(/mismo d[ií]a|inmediat/.test(t))return{d:0,txt:'el mismo día'};
 var m=t.match(/(\d+)\s*(?:-|–|a|al|ó|o|y)?\s*(\d+)?\s*(semana|d[ií]a|mes)/);if(!m)return null;
 var n=Math.max(+m[1],+(m[2]||0)),u=m[3],hab=/h[aá]bil/.test(t);
 if(u.indexOf('sem')===0)return{d:n*7,txt:n+' semana'+(n>1?'s':'')+' ('+n*7+' días)'};
 if(u.indexOf('mes')===0)return{d:n*30,txt:n+' mes'+(n>1?'es':'')};
 return{d:n,h:hab,txt:n+' día'+(n>1?'s':'')+(hab?' hábiles':'')};
}
function sumaDias(base,p){var d=new Date((base||hoy())+'T12:00:00');if(p.h){var k=p.d;while(k>0){d.setDate(d.getDate()+1);var w=d.getDay();if(w&&w<6)k--}}else d.setDate(d.getDate()+p.d);return d.toISOString().slice(0,10)}
function fdl(d){if(!d)return'—';return new Date(d+'T12:00:00').toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
function normTxt(s){return String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toUpperCase().replace(/\b(S\.?\s*A\.?|DE C\.?\s*V\.?|S\.?\s*DE\s*R\.?\s*L\.?)\b/g,'').replace(/[^A-Z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function clienteDe(txt){
 var n=normTxt(txt);if(!n)return null;var best=null,bs=0;
 CLIS.forEach(function(c){var e=normTxt(c.empresa),s=0;
  if(e===n)s=10;else if(n.indexOf(e)>=0&&e.length>=4)s=6+e.length/100;else if(e.indexOf(n)>=0&&n.length>=4)s=5;
  if(s&&c.planta&&n.indexOf(normTxt(c.planta))>=0)s+=3;else if(s&&!c.planta)s+=.5;
  if(s>bs){bs=s;best=c}});
 return best?best.id:null;
}
function sigRev(r){if(!r||r==='A')return'B';return String.fromCharCode(Math.min(90,r.toUpperCase().charCodeAt(0)+1))}
function etiquetaPrecio(v,m){
 if(!m||!m.veces||v==null)return'<span class="dim">Sin historial</span>';
 var med=+m.mediana,p25=+m.p25,p75=+m.p75,d=med?Math.round((v/med-1)*100):0;
 var tip='Se ha cobrado '+m.veces+' vez'+(m.veces>1?'es':'')+'. Rango típico '+mx(p25)+' – '+mx(p75)+', mediana '+mx(med)+', último '+mx(m.ultimo)+(m.ultimo_fecha?' ('+fd(m.ultimo_fecha)+')':'');
 if(v>p75*1.15)return'<span class="st re" title="'+esc(tip)+'">Alto +'+d+'%</span>';
 if(v<p25*0.85)return'<span class="st pa" title="'+esc(tip)+'">Bajo '+d+'%</span>';
 return'<span class="st ac" title="'+esc(tip)+'">En rango</span>';
}
// Análisis completo de una cotización: fechas, sumas, precios por partida, materiales y cotizaciones parecidas
async function analizar(d,box,excluir){
 var h=[],av=[];
 var pz=plazoDe(d.entrega);
 if(pz){d.plazo=pz.d;d.fechaLimite=sumaDias(hoy(),pz);
  h.push('<div><b>Entrega prometida:</b> '+esc(d.entrega)+' → '+pz.txt+'. Si el cliente autoriza hoy, la <b>fecha límite</b> sería el <b>'+fdl(d.fechaLimite)+'</b>. Se recalcula al liberar el trabajo.</div>')}
 else if(d.entrega)av.push('No entendí el tiempo de entrega “'+esc(d.entrega)+'”. Escríbalo como “3-4 semanas” o “10 días hábiles” para calcular la fecha límite.');
 else av.push('La cotización no indica tiempo de entrega.');
 var sub=d.partidas.slice(1).reduce(function(s,p){return s+(p.imp||0)},0);
 if(d.subtotal&&d.partidas.length>1&&sub&&Math.abs(sub-d.subtotal)>1&&Math.abs((d.partidas[0].imp||0)-d.subtotal)>1)av.push('Las partidas suman '+mx(sub)+' pero el subtotal dice '+mx(d.subtotal)+'.');
 if(d.subtotal&&d.total&&Math.abs(d.subtotal*1.16-d.total)>2)av.push('El total con IVA ('+mx(d.total)+') no corresponde al subtotal + 16% ('+mx(d.subtotal*1.16)+').');
 if(d.fecha&&dias(d.fecha)>30)av.push('La fecha de la cotización ('+fd(d.fecha)+') tiene más de 30 días.');
 if(d.fecha&&d.fecha>hoy())av.push('La fecha de la cotización está en el futuro ('+fd(d.fecha)+').');
 d.partidas.forEach(function(p){if(p.imp===0&&p.desc)av.push('“'+esc(p.desc.slice(0,60))+'” está en $0. ¿Va incluido o falta precio?')});
 box.innerHTML='<div class="reco">Analizando precios y cotizaciones parecidas…</div>';
 var tx=d.partidas.map(function(p){return p.desc}),mt=d.materiales.map(function(m){return m.desc});
 var r=await Promise.all([tx.length?sb.rpc('intra_memoria_partidas',{textos:tx}):{data:[]},mt.length?sb.rpc('intra_memoria_materiales',{textos:mt}):{data:[]},
  sb.rpc('intra_cot_parecidas',{texto:(d.descripcion||'')+' '+tx.slice(1,5).join(' '),cli:d.cliente||null,excluir:excluir||null})]);
 var MP={},MM={};(r[0].data||[]).forEach(function(x){MP[x.idx]=x});(r[1].data||[]).forEach(function(x){MM[x.idx]=x});
 var altos=0,bajos=0;
 var tp=d.partidas.length?'<div class="mono" style="margin:14px 0 6px">Precios por partida vs. historial</div><div class="tbl"><table><tr><th>Concepto</th><th class="num">Precio</th><th class="num">Normalmente</th><th>Evaluación</th></tr>'+
  d.partidas.map(function(p,i){var m=MP[i+1],e=(i===0&&d.subtotal&&Math.abs((p.imp||0)-d.subtotal)<1)?'<span class="dim">Total del trabajo</span>':etiquetaPrecio(p.imp,m);if(/Alto/.test(e))altos++;if(/Bajo/.test(e))bajos++;
   return'<tr><td>'+esc(p.desc)+'</td><td class="num">'+(p.imp==null?'—':mx(p.imp))+'</td><td class="num">'+(m&&m.veces?mx(m.p25)+' – '+mx(m.p75):'—')+'</td><td>'+e+'</td></tr>'}).join('')+'</table></div>':'';
 var tm=d.materiales.length?'<div class="mono" style="margin:14px 0 6px">Materiales</div><div class="tbl"><table><tr><th>Material</th><th class="num">Cant.</th><th class="num">Precio anterior</th></tr>'+
  d.materiales.map(function(m,i){var x=MM[i+1];return'<tr><td>'+esc(m.desc)+'</td><td class="num">'+(m.cant==null?'':m.cant)+'</td><td class="num">'+(x&&x.veces?mx(x.ultimo)+' <span class="dim">('+fd(x.ultimo_fecha)+', '+x.veces+' compra'+(x.veces>1?'s':'')+')</span>':'<span class="dim">Sin precio registrado</span>')+'</td></tr>'}).join('')+'</table></div>'+
  (d.materiales.some(function(m,i){return!(MM[i+1]&&MM[i+1].veces)})?'<p class="dim" style="margin-top:6px">Los precios de materiales se irán llenando conforme Compras registre sus compras.</p>':''):'';
 var par=r[2].data||[],tpar='';
 if(par.length){var ms=par.filter(function(x){return x.monto>0&&x.moneda==='MXN'}).map(function(x){return+x.monto}).sort(function(a,b){return a-b});
  var med=ms.length?ms[Math.floor(ms.length/2)]:null;
  if(med&&d.subtotal){var dd=Math.round((d.subtotal/med-1)*100);h.push('<div><b>Comparado con trabajos parecidos:</b> la mediana es '+mx(med)+'; esta cotización está <b>'+(Math.abs(dd)<10?'en línea':(dd>0?dd+'% arriba':(-dd)+'% abajo'))+'</b>.</div>')}
  tpar='<div class="mono" style="margin:14px 0 6px">Cotizaciones parecidas</div><div class="tbl"><table><tr><th>Folio</th><th>Fecha</th><th class="num">Monto</th><th>Resultado</th><th></th></tr>'+
   par.map(function(x){return'<tr'+(x.id?' class="ck" data-cot="'+x.id+'"':'')+'><td>'+(x.folio?'<b>'+esc(x.folio)+'</b>':'<span class="dim">De otro ingeniero</span>')+'</td><td>'+fd(x.fecha)+'</td><td class="num">'+mx(x.monto,x.moneda)+'</td><td><span class="st '+(x.estatus==='abierta'?'ab':x.estatus==='aceptada'?'ac':'re')+'">'+(x.estatus==='aceptada'?'autorizada':x.estatus==='rechazada'?'no autorizada':'sin respuesta')+'</span></td><td class="dim">'+(x.mismo_cliente?'mismo cliente':'')+'</td></tr>'}).join('')+'</table></div>'}
 if(altos||bajos)h.push('<div><b>Precios:</b> '+(altos?altos+' partida'+(altos>1?'s':'')+' por arriba de lo normal':'')+(altos&&bajos?' y ':'')+(bajos?bajos+' por debajo':'')+'. Pase el cursor sobre la etiqueta para ver el detalle.</div>');
 box.innerHTML='<div class="reco"><div class="mono" style="margin-bottom:6px">Análisis automático</div>'+(h.join('')||'Sin observaciones.')+
  (av.length?'<div style="margin-top:8px;color:#FDE047">'+av.map(function(a){return'⚠ '+a}).join('<br>')+'</div>':'')+'</div>'+tp+tm+tpar;
 box.onclick=function(e){var t=e.target.closest('[data-cot]');if(t){var m=box.closest('.ov');if(m)m.remove();abrir('cot',+t.dataset.cot)}};
}
// Subir una cotización nueva, o una nueva versión (base) de una existente
function subir(base){
 var up=!!base,D={partidas:[],materiales:[]};
 var o=modal('<div class="mono">'+(up?'Cotización '+esc(base.folio)+' · versión actual '+esc(base.revision||'A'):'Cotizaciones')+'</div><h3>'+(up?'Actualizar cotización':'Subir cotización')+'</h3>'+
  '<label>Archivo de la cotización (Excel de la plantilla o PDF)</label><input class="inp" type="file" id="sF" accept=".xlsx,.xls,.pdf,application/pdf">'+
  '<div class="dim" id="sLee" style="margin-top:6px">Con el Excel de la plantilla el sistema llena todo solo y analiza los precios.</div><div id="sDup"></div>'+
  '<div class="two"><div><label>No. de cotización</label><input class="inp" id="sFo" placeholder="Folio"'+(up?' value="'+esc(base.folio)+'" disabled':'')+'></div><div><label>Fecha</label><input class="inp" type="date" id="sFe" value="'+hoy()+'"></div></div>'+
  '<label>Cliente / planta</label><div>'+selCli('sCl',up?base.cliente_id:null)+'</div>'+
  '<label>Descripción del trabajo</label><textarea class="inp" id="sDe" placeholder="Ej. Reparación de cilindro hidráulico de plato giratorio">'+(up?esc(base.descripcion):'')+'</textarea>'+
  '<div class="two"><div><label>Monto sin IVA</label><input class="inp" id="sMo" inputmode="decimal" placeholder="0.00"></div><div><label>Moneda</label><select class="inp" id="sMn"><option>MXN</option><option>USD</option><option>EUR</option></select></div></div>'+
  '<div class="two"><div><label>Tiempo de entrega</label><input class="inp" id="sEn" placeholder="Ej. 3-4 semanas"></div><div><label>Condiciones de pago</label><input class="inp" id="sPg" placeholder="Ej. Contado"></div></div>'+
  (up?'<label>¿Qué cambió en esta versión?</label><input class="inp" id="sMot" placeholder="Ej. el cliente pidió bajar precio; se quitó la fabricación de tapa">'+
   '<label style="display:flex;gap:8px;align-items:center;margin-top:12px;color:var(--tx)"><input type="checkbox" id="sRe"'+(base.estatus==='rechazada'?' checked':'')+'> Se vuelve a enviar al cliente (queda como activa, sin respuesta)</label>':
   (window.REQ?REQ.pickerHTML('sq',false):''))+
  '<div id="sAn"></div>'+
  '<div class="acts"><button class="btn ghost" id="sX">Cancelar</button><button class="btn ghost" id="sAz">Analizar</button><button class="btn" id="sOk">'+(up?'Guardar nueva versión':'Guardar cotización')+'</button></div>');
 o.querySelector('.mdl').style.maxWidth='860px';
 var q=function(id){return o.querySelector('#'+id)};
 hookCli(q('sCl'));if(!up&&window.REQ){REQ.ini(A,hreq());REQ.pickerLlenar(o,'sq',A.me().user_id,[])}
 q('sX').onclick=function(){o.remove()};
 function tomar(){D.folio=up?base.folio:q('sFo').value.trim();D.fecha=q('sFe').value;D.cliente=+q('sCl').value||null;D.descripcion=q('sDe').value.trim();
  var mo=nv(q('sMo').value);D.subtotal=mo;D.moneda=q('sMn').value;D.entrega=q('sEn').value.trim();D.pago=q('sPg').value.trim()}
 var ta;function reanaliza(){clearTimeout(ta);ta=setTimeout(function(){tomar();analizar(D,q('sAn'),up?base.id:null)},500)}
 q('sAz').onclick=function(){tomar();analizar(D,q('sAn'),up?base.id:null)};
 ['sMo','sEn','sDe'].forEach(function(i){q(i).addEventListener('input',reanaliza)});q('sCl').addEventListener('change',reanaliza);
 async function revisaFolio(){if(up)return;var fo=q('sFo').value.trim();q('sDup').innerHTML='';if(!fo)return;
  var r=await sb.from('intra_cotizaciones').select('*').ilike('folio',fo.replace(/[%_]/g,'')).limit(1);var x=(r.data||[])[0];
  if(x){q('sDup').innerHTML='<div class="reco" style="border-color:rgba(234,179,8,.5)">Ya existe la cotización <b>'+esc(x.folio)+'</b> ('+esc(x.estatus)+', '+mx(x.monto,x.moneda)+', versión '+esc(x.revision||'A')+'). Si es un cambio de precio o de alcance, regístrela como <b>nueva versión</b>. <button class="btn sm" id="sVer" style="margin-left:6px">Actualizar esa cotización</button></div>';
   q('sVer').onclick=function(){var f=q('sF').files[0];o.remove();subir(x);if(f)setTimeout(function(){var m=document.querySelectorAll('.ov');m=m[m.length-1];var inp=m.querySelector('#sF');var dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new Event('change'))},50)}}}
 q('sFo').addEventListener('change',revisaFolio);
 q('sF').onchange=async function(){var f=this.files[0];if(!f)return;
  q('sLee').textContent='Leyendo el archivo…';var g=null;
  if(/\.xlsx?$/i.test(f.name))g=await leerExcel(f);
  else if(/\.pdf$/i.test(f.name)){g=adivinarPdf(await leerPdf(f));g.cliente=clienteDe(g.textoCliente);if(g.cliente)g.cliente=CLIS.filter(function(c){return c.id===g.cliente})[0].empresa}
  if(!g){q('sLee').textContent='No reconocí el formato; capture los datos abajo.';return}
  D.partidas=g.partidas||[];D.materiales=g.materiales||[];D.total=g.total||null;D.elaboro=g.elaboro||null;D.autorizacion=g.autorizacion||null;
  if(g.folio&&!up)q('sFo').value=g.folio;
  if(g.fecha)q('sFe').value=g.fecha;
  var cid=g.cliente?clienteDe(g.cliente):null;if(cid&&!up)q('sCl').value=cid;
  if(g.descripcion&&(!up||!q('sDe').value))q('sDe').value=g.descripcion;
  if(g.subtotal!=null)q('sMo').value=g.subtotal;
  if(g.moneda)q('sMn').value=g.moneda;
  if(g.entrega)q('sEn').value=g.entrega;if(g.pago)q('sPg').value=g.pago;
  var falt=[];if(!g.folio&&!up)falt.push('folio');if(!cid)falt.push('cliente'+(g.cliente?' (“'+g.cliente+'” no está en el catálogo; elíjalo o dé de alta)':''));if(g.subtotal==null)falt.push('monto');
  q('sLee').innerHTML=(/\.xlsx?$/i.test(f.name)?'✓ Leí el Excel: '+D.partidas.length+' partidas y '+D.materiales.length+' materiales.':'✓ Leí lo que pude del PDF.')+(falt.length?' <b style="color:#FDE047">Revise: '+falt.join(', ')+'.</b>':' Revise y guarde.');
  await revisaFolio();tomar();analizar(D,q('sAn'),up?base.id:null);
 };
 q('sOk').onclick=async function(){
  tomar();var f=q('sF').files[0];
  if(!f)return alert('Adjunte el archivo de la cotización.');
  if(!D.folio)return alert('Escriba el número de cotización.');
  if(!D.cliente)return alert('Seleccione el cliente / planta.');
  if(!D.descripcion)return alert('Escriba la descripción.');
  if(!fechaOk(D.fecha,sumaDias(hoy(),{d:7})))return alert('La fecha de la cotización no es válida (¿año mal escrito?).');
  var btn=this;btn.disabled=true;btn.textContent='Guardando…';
  var pz=plazoDe(D.entrega);
  var path='ingenieria/'+(up?base.owner:A.me().user_id)+'/cotizaciones/'+(D.fecha||hoy()).slice(0,7)+'/'+limpio(D.folio)+(up?'-'+sigRev(base.revision):'')+'__'+Date.now()+'__'+limpio(f.name);
  var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});
  if(u.error){btn.disabled=false;btn.textContent='Guardar';return err(u.error)}
  var campos={cliente_id:D.cliente,descripcion:D.descripcion,monto:D.subtotal,moneda:D.moneda,fecha:D.fecha||hoy(),archivo:path,tiempo_entrega:D.entrega||null,condiciones_pago:D.pago||null,
   total_con_iva:D.total||(D.subtotal!=null&&D.moneda?Math.round(D.subtotal*116)/100:null),elaboro:D.elaboro||null,plazo_dias:pz?pz.d:null,fecha_limite:pz?sumaDias(hoy(),pz):null,actualizado:new Date().toISOString()};
  var id;
  if(up){
   var pa=await sb.from('intra_cot_partidas').select('cantidad,descripcion,importe').eq('cotizacion_id',base.id).order('orden');
   var ma=await sb.from('intra_cot_materiales').select('cantidad,unidad,en_stock,descripcion,precio').eq('cotizacion_id',base.id).order('orden');
   var mot=(q('sMot').value||'').trim();
   var rv=await sb.from('intra_cot_revisiones').insert({cotizacion_id:base.id,revision:base.revision||'A',monto:base.monto,total_con_iva:base.total_con_iva,moneda:base.moneda,fecha:base.fecha,tiempo_entrega:base.tiempo_entrega,archivo:base.archivo,partidas:pa.data||[],materiales:ma.data||[],motivo:mot||null});
   if(rv.error){await sb.storage.from('intranet').remove([path]);btn.disabled=false;return err(rv.error)}
   campos.revision=sigRev(base.revision);
   if(q('sRe').checked){campos.estatus='abierta';campos.motivo_rechazo=null;campos.detalle_rechazo=null;campos.fecha_respuesta=null}
   var r=await sb.from('intra_cotizaciones').update(campos).eq('id',base.id);if(r.error){btn.disabled=false;return err(r.error)}
   id=base.id;
   await sb.from('intra_cot_partidas').delete().eq('cotizacion_id',id);await sb.from('intra_cot_materiales').delete().eq('cotizacion_id',id);
   await nota('cotizacion',id,'sistema','Nueva versión '+campos.revision+': '+mx(base.monto,base.moneda)+' → '+mx(D.subtotal,D.moneda)+(mot?'. '+mot:'')+(campos.estatus==='abierta'&&base.estatus!=='abierta'?'. Se reenvió al cliente.':''));
   A.log('cotizacion_version',D.folio+' '+campos.revision);
  }else{
   campos.folio=D.folio;var SQ=window.REQ?REQ.pickerLeer(o,'sq'):{todos:false,L:[]};campos.compartida=SQ.todos;
   var r2=await sb.from('intra_cotizaciones').insert(campos).select().single();
   if(r2.error){await sb.storage.from('intranet').remove([path]);btn.disabled=false;btn.textContent='Guardar cotización';return alert(/duplicate/i.test(r2.error.message)?'Ya existe una cotización con el folio '+D.folio+' (de otro ingeniero). Hable con Dirección.':r2.error.message)}
   id=r2.data.id;A.log('cotizacion_alta',D.folio);if(window.REQ&&SQ.L.some(function(z){return z.v!=='no'})){var eq=await REQ.pickerGuardar(id,SQ,[]);if(eq)alert('La cotización se guardó, pero no se pudo compartir: '+(eq.message||eq))}
  }
  if(D.partidas.length)await sb.from('intra_cot_partidas').insert(D.partidas.map(function(p,i){return{cotizacion_id:id,orden:i+1,cantidad:p.cant,descripcion:p.desc.slice(0,500),importe:p.imp}}));
  if(D.materiales.length)await sb.from('intra_cot_materiales').insert(D.materiales.map(function(m,i){return{cotizacion_id:id,orden:i+1,cantidad:m.cant,unidad:m.unidad,en_stock:m.stock,descripcion:m.desc.slice(0,500),precio:m.precio}}));
  o.remove();if(!up)FILT='abierta';cotizaciones();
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
 var o=modal('<div class="mono">Cotización '+esc(x.folio)+'</div><h3>'+esc(x.descripcion||x.folio)+'</h3><p class="dim" style="margin:-4px 0 10px">'+esc(cliN(x.cliente_id))+'</p>'+
  '<div class="kv"><div>Cliente</div><div>'+esc(cliN(x.cliente_id))+'</div><div>Descripción</div><div>'+esc(x.descripcion)+'</div>'+
  '<div>Monto</div><div>'+mx(x.monto,x.moneda)+mxEq(x)+'</div><div>Fecha</div><div>'+fd(x.fecha)+'</div><div>Ingeniero</div><div>'+esc(quien(x.owner))+'</div>'+
  '<div>Estatus</div><div><span class="st '+(x.estatus==='abierta'?'ab':x.estatus==='aceptada'?'ac':'re')+'">'+x.estatus+'</span>'+(x.estatus==='abierta'?' <span class="dim">· '+dias(x.fecha)+' días sin respuesta</span>':'')+'</div>'+
  (x.motivo_rechazo?'<div>Motivo de rechazo</div><div><b>'+esc(x.motivo_rechazo)+'</b>'+(x.detalle_rechazo?'<br>'+esc(x.detalle_rechazo):'')+'</div>':'')+
  (x.total_con_iva?'<div>Total con IVA</div><div>'+mx(x.total_con_iva,x.moneda)+'</div>':'')+(x.condiciones_pago?'<div>Pago</div><div>'+esc(x.condiciones_pago)+'</div>':'')+
  (x.tiempo_entrega?'<div>Tiempo de entrega</div><div>'+esc(x.tiempo_entrega)+'</div>':'')+'<div>Versión</div><div>'+esc(x.revision||'A')+'</div>'+(x.fecha_limite?'<div>Fecha límite</div><div>'+fdl(x.fecha_limite)+' <span class="dim">(si autorizaban al subirla)</span></div>':'')+'</div>'+
  '<div id="vSh"></div><div id="vPart"></div><div id="vMat"></div><div id="vRev"></div>'+
  '<div class="acts" style="justify-content:flex-start">'+(x.archivo?'<button class="btn ghost sm" id="vA">Ver archivo</button>':'')+
  (own&&x.estatus==='abierta'?'<button class="btn sm" id="vAc">✓ Aceptada</button><button class="btn ghost sm" id="vRe">✕ Rechazada</button><button class="btn ghost sm" id="vSg">Registrar seguimiento</button>':'')+
  (own?'<button class="btn ghost sm" id="vCo">👁 ¿Quién puede verla?</button>':'')+
  (own?'<button class="btn ghost sm" id="vUp">↻ Actualizar cotización (nueva versión)</button><button class="btn ghost sm" id="vEd">Corregir datos</button>':'')+(own&&x.estatus==='rechazada'?'<button class="btn ghost sm" id="vMo">Cambiar motivo</button>':'')+(own&&x.estatus==='rechazada'?'<button class="btn ghost sm" id="vRa">Reabrir</button>':'')+
  (own&&x.estatus==='abierta'?'<button class="btn ghost sm" id="vDel">Eliminar</button>':'')+'</div>'+
  '<div id="vCos"></div><div class="thread" id="vH"></div><div class="acts"><button class="btn ghost" id="vX">Cerrar</button></div>');
 o.querySelector('.mdl').style.maxWidth='1000px';
 var q=function(i){return o.querySelector('#'+i)};
 q('vX').onclick=function(){o.remove()};
 if(window.REQ){REQ.ini(A,hreq());REQ.compartidaCon(A,x,q('vSh'));REQ.costeo(q('vCos'),{cot:x,puedeVerMontos:own})}
 if(q('vA'))q('vA').onclick=function(){abrirArchivo(x.archivo)};
 hilo('cotizacion',x.id,q('vH'));detalleCot(x,q('vPart'),q('vMat'));
 if(q('vCo'))q('vCo').onclick=function(){if(window.REQ)REQ.compartir(A,x,function(){REQ.compartidaCon(A,x,q('vSh'))})};
 if(q('vDel'))q('vDel').onclick=async function(){if(!confirm('¿Eliminar la cotización '+x.folio+'? No se puede deshacer.'))return;
  var r=await sb.from('intra_cotizaciones').delete().eq('id',x.id);if(r.error)return err(r.error);if(x.archivo)await sb.storage.from('intranet').remove([x.archivo]);A.log('cotizacion_baja',x.folio);o.remove();cotizaciones()};
 if(q('vSg'))q('vSg').onclick=async function(){var t=prompt('¿Qué respondió el cliente o qué seguimiento se hizo?');if(!t)return;await nota('cotizacion',x.id,'seguimiento',t);hilo('cotizacion',x.id,q('vH'))};
 if(q('vRe'))q('vRe').onclick=function(){o.remove();rechazar(x)};
 if(q('vUp'))q('vUp').onclick=function(){o.remove();subir(x)};
 if(q('vEd'))q('vEd').onclick=function(){o.remove();editarCot(x)};
 if(q('vMo'))q('vMo').onclick=function(){o.remove();rechazar(x)};
 if(q('vRa'))q('vRa').onclick=async function(){if(!confirm('¿Reabrir la cotización '+x.folio+'? Quedará como activa, sin respuesta.'))return;var r=await sb.from('intra_cotizaciones').update({estatus:'abierta',motivo_rechazo:null,detalle_rechazo:null,fecha_respuesta:null,actualizado:new Date().toISOString()}).eq('id',x.id);if(r.error)return err(r.error);await nota('cotizacion',x.id,'sistema','Se reabrió la cotización.');o.remove();cotizaciones()};
 if(q('vAc'))q('vAc').onclick=function(){o.remove();aceptar(x)};
}
function fechaOk(f,max){if(!f)return true;if(f<'2015-01-01')return false;if(max&&f>max)return false;return true}
function editarCot(x){
 var o=modal('<div class="mono">Cotización '+esc(x.folio)+'</div><h3>Corregir datos</h3><p class="dim" style="margin-top:-8px">Para cambios de precio use “Actualizar cotización”, así queda la versión anterior.</p>'+
  '<div class="two"><div><label>Fecha de la cotización</label><input class="inp" type="date" id="eFe" value="'+(x.fecha||'')+'"></div><div><label>Cliente / planta</label><div>'+selCli('eCl',x.cliente_id)+'</div></div></div>'+
  '<label>Descripción</label><textarea class="inp" id="eDe">'+esc(x.descripcion||'')+'</textarea>'+
  '<div class="two"><div><label>Tiempo de entrega</label><input class="inp" id="eEn" value="'+esc(x.tiempo_entrega||'')+'"></div><div><label>Condiciones de pago</label><input class="inp" id="ePg" value="'+esc(x.condiciones_pago||'')+'"></div></div>'+
  (x.monto==null?'<label>Monto sin IVA (no estaba capturado)</label><input class="inp" id="eMo" inputmode="decimal">':'')+
  '<div class="acts"><button class="btn ghost" id="eX">Cancelar</button><button class="btn" id="eOk">Guardar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};hookCli(q('eCl'));q('eX').onclick=function(){o.remove()};
 q('eOk').onclick=async function(){var f=q('eFe').value;if(!fechaOk(f,sumaDias(hoy(),{d:7})))return alert('La fecha no es válida (no puede ser a futuro ni antes de 2015).');
  var ch={fecha:f||x.fecha,cliente_id:+q('eCl').value||x.cliente_id,descripcion:q('eDe').value.trim()||x.descripcion,tiempo_entrega:q('eEn').value.trim()||null,condiciones_pago:q('ePg').value.trim()||null,actualizado:new Date().toISOString()};
  var pz=plazoDe(ch.tiempo_entrega);ch.plazo_dias=pz?pz.d:null;
  if(q('eMo')){var mo=nv(q('eMo').value);if(mo!=null)ch.monto=mo}
  this.disabled=true;var r=await sb.from('intra_cotizaciones').update(ch).eq('id',x.id);if(r.error){this.disabled=false;return err(r.error)}
  var dif=[];if(ch.fecha!==x.fecha)dif.push('fecha '+fd(x.fecha)+' → '+fd(ch.fecha));if(ch.cliente_id!==x.cliente_id)dif.push('cliente → '+cliN(ch.cliente_id));if(ch.monto!=null&&x.monto==null)dif.push('monto '+mx(ch.monto));
  await nota('cotizacion',x.id,'sistema','Se corrigieron datos'+(dif.length?': '+dif.join(', '):'')+'.');o.remove();cotizaciones()};
}
function editarTrab(t){
 var o=modal('<div class="mono">OT '+esc(t.ot)+'</div><h3>Corregir datos</h3>'+
  '<div class="two"><div><label>Fecha de inicio</label><input class="inp" type="date" id="eIn" value="'+(t.fecha_inicio||'')+'"></div><div><label>Fecha de entrega comprometida</label><input class="inp" type="date" id="eEn" value="'+(t.fecha_entrega||'')+'"></div></div>'+
  (t.estatus==='terminado'?'<div class="two"><div><label>Fecha en que se terminó</label><input class="inp" type="date" id="eTe" value="'+(t.terminado_en||'')+'"></div><div></div></div>':'')+
  '<label>Cliente / planta</label><div>'+selCli('eCl',t.cliente_id)+'</div><label>Descripción</label><textarea class="inp" id="eDe">'+esc(t.descripcion||'')+'</textarea>'+
  '<div class="acts"><button class="btn ghost" id="eX">Cancelar</button><button class="btn" id="eOk">Guardar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};hookCli(q('eCl'));q('eX').onclick=function(){o.remove()};
 q('eOk').onclick=async function(){var fi=q('eIn').value,fe=q('eEn').value,te=q('eTe')?q('eTe').value:null;
  if(!fechaOk(fi,hoy()))return alert('La fecha de inicio no es válida.');if(!fe||!fechaOk(fe,'2035-01-01'))return alert('La fecha de entrega no es válida.');if(te!==null&&(!te||!fechaOk(te,hoy())))return alert('La fecha de término no es válida (no puede ser a futuro).');
  if(fi&&fe<fi)return alert('La entrega no puede ser antes del inicio.');
  var ch={fecha_inicio:fi||t.fecha_inicio,fecha_entrega:fe,cliente_id:+q('eCl').value||t.cliente_id,descripcion:q('eDe').value.trim()||t.descripcion};if(te)ch.terminado_en=te;
  if(te&&fe)ch.a_tiempo=te<=fe;
  this.disabled=true;var r=await sb.from('intra_trabajos').update(ch).eq('id',t.id);if(r.error){this.disabled=false;return err(r.error)}
  await nota('trabajo',t.id,'sistema','Se corrigieron datos de la OT (fechas/cliente/descripción).');o.remove();trabajos()};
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
 if(pre.cot&&pre.cot.plazo_dias!=null){q('tFe').value=sumaDias(hoy(),{d:pre.cot.plazo_dias});var hn=document.createElement('div');hn.className='dim';hn.style.marginTop='4px';hn.textContent='Sugerida: hoy + '+(pre.cot.tiempo_entrega||pre.cot.plazo_dias+' días')+' de la cotización.';q('tFe').parentNode.appendChild(hn)}
 q('tAu').onchange=function(){q('tOcB').style.opacity=this.value==='orden_compra'?1:.5};
 sb.rpc('intra_ots_activas').then(function(r){(r.data||[]).forEach(function(t){var op=document.createElement('option');op.value=t.id;op.textContent='OT '+t.ot+' · '+t.cliente+' · '+t.responsable;q('tAs').appendChild(op)})});
 q('tOk').onclick=async function(){
  var ot=q('tOt').value.trim(),fe=q('tFe').value,de=q('tDe').value.trim(),oc=q('tOc').value.trim(),f=q('tOf').files[0],cl=pre.cot?pre.cot.cliente_id:+q('tCl').value;
  if(!ot)return alert('Escriba el número de OT.');if(!fe)return alert('Ponga la fecha de entrega.');if(!fechaOk(fe,'2035-01-01')||fe<hoy())return alert('La fecha de entrega no es válida (debe ser de hoy en adelante).');if(!cl)return alert('Seleccione el cliente.');if(!de)return alert('Escriba la descripción.');
  var au=q('tAu').value;if(pre.cot&&au==='orden_compra'&&(!oc||!f))return alert('Para liberar el trabajo adjunte la orden de compra (número y archivo).');
  this.disabled=true;var path=null;
  if(f){path='ingenieria/'+A.me().user_id+'/ordenes-compra/OT'+limpio(ot)+'__'+Date.now()+'__'+limpio(f.name);
   var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error){this.disabled=false;return err(u.error)}}
  var r=await sb.from('intra_trabajos').insert({ot:ot,cotizacion_id:pre.cot?pre.cot.id:null,cliente_id:cl,descripcion:de,oc_numero:oc||null,oc_archivo:path,autorizacion:au,fecha_entrega:fe,ot_asociada:+q('tAs').value||null,compartida:q('tCo').checked}).select().single();
  if(r.error){if(path)await sb.storage.from('intranet').remove([path]);this.disabled=false;return alert(/duplicate/i.test(r.error.message)?'La OT '+ot+' ya existe.':r.error.message)}
  A.log('ot_alta',ot);o.remove();onOk&&onOk(r.data);
  if(confirm('OT '+ot+' guardada. ¿Quiere asignar ahora la máquina o área y quién va a trabajar?'))formAsig(r.data,null,function(){})};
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
 if(t.estatus==='terminado'){if(t.entregado_en)return'<span class="sem g"><i></i>Entregado '+fd(String(t.entregado_en).slice(0,10))+'</span>';if(!t.terminado_en)return'<span class="sem g"><i></i>Terminado</span>';var dp=dias(t.terminado_en,hoy());return'<span class="sem '+(dp>7?'r':'a')+'"><i></i>Terminado · en planta '+(dp<=0?'desde hoy':dp+' día'+(dp===1?'':'s'))+'</span>'}
 var d=dias(hoy(),t.fecha_entrega);
 if(d<0)return'<span class="sem r"><i></i>Atrasado '+(-d)+' día'+(d===-1?'':'s')+'</span>';
 if(d<=3)return'<span class="sem a"><i></i>Vence en '+d+' día'+(d===1?'':'s')+'</span>';
 return'<span class="sem v"><i></i>A tiempo · '+d+' días</span>';
}
async function trabajos(){
 var r=await todo(function(){return sb.from('intra_trabajos').select('*').order('fecha_entrega').order('id')});
 if(r.error)return $('ibody').innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';
 var ALL=r.data||[];var byId={};ALL.forEach(function(t){byId[t.id]=t});
 TRAB=ALL.filter(function(t){return deIng(t)&&(t.estatus!=='terminado'||enAnio(t.terminado_en||t.fecha_entrega))});
 function falta(t){if(t.origen==='carga_inicial'&&t.estatus==='terminado')return false;return !t.cotizacion_id||(t.autorizacion==='orden_compra'&&!t.oc_archivo)}
 var c={curso:0,atr:0,pau:0,ter:0,doc:0};TRAB.forEach(function(t){if(falta(t))c.doc++;if(t.estatus==='terminado')c.ter++;else{c.curso++;if(t.estatus==='pausado')c.pau++;if(dias(hoy(),t.fecha_entrega)<0)c.atr++}});
 $('ibody').innerHTML='<div class="tool">'+[['curso','En curso',c.curso],['atr','Atrasados',c.atr],['pau','En pausa',c.pau],['ter','Terminados '+(ANIO==='todos'?'':ANIO),c.ter],['doc','Faltan documentos',c.doc]].map(function(f){
   return'<button class="chip'+(TF===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+(A.esDir()||f[0]==='atr'||f[0]==='doc'?'<b>'+f[2]+'</b>':'')+'</button>'}).join('')+
  '<span style="flex:1"></span><button class="btn" id="bOt">+ Nueva OT</button></div>'+
  '<div id="pend"></div><p class="dim" style="margin:-4px 0 12px">Los trabajos se liberan al marcar una cotización como aceptada. Use “Nueva OT” para trabajos sin cotización registrada o para ligar su OT a la de otro ingeniero.</p><div class="tbl" id="tt"></div>';
 [].forEach.call(document.querySelectorAll('.chip[data-f]'),function(b){b.onclick=function(){TF=b.dataset.f;trabajos()}});
 $('bOt').onclick=function(){formTrabajo({},function(){trabajos()})};pendientes($('pend'));
 var L=TRAB.filter(function(t){if(TF==='doc')return falta(t);return TF==='ter'?t.estatus==='terminado':t.estatus!=='terminado'&&(TF==='curso'||(TF==='atr'&&dias(hoy(),t.fecha_entrega)<0)||(TF==='pau'&&t.estatus==='pausado'))});
 if(!L.length){$('tt').innerHTML='<div class="empty">No hay trabajos en esta vista.</div>';return}
 var verQ=A.esDir()||L.some(function(t){return t.owner!==A.me().user_id});
 var porMes=TF==='ter',mk='',grp={};
 if(porMes){L.sort(function(a,b){return(b.terminado_en||b.fecha_entrega)<(a.terminado_en||a.fecha_entrega)?-1:1});L.forEach(function(t){var k=mesKey(t.terminado_en||t.fecha_entrega);var g=grp[k]=grp[k]||{n:0,a:0,c:0};g.n++;if(t.a_tiempo!=null){g.c++;if(t.a_tiempo)g.a++}})}
 $('tt').innerHTML='<table><tr><th>OT</th><th>Cliente</th><th>Descripción</th><th>Entrega</th><th>Situación</th>'+(verQ?'<th>Ingeniero</th>':'')+'</tr>'+L.map(function(t){
  var hd='';if(porMes){var k=mesKey(t.terminado_en||t.fecha_entrega);if(k!==mk){mk=k;hd=filaMes(k,verQ?6:5,A.esDir()?grp[k].n+' terminada'+(grp[k].n===1?'':'s')+(grp[k].c?' · '+Math.round(grp[k].a/grp[k].c*100)+'% a tiempo':''):'')}}
  return hd+'<tr class="ck" data-id="'+t.id+'"><td><b>'+esc(t.ot)+'</b>'+(t.ot_asociada?'<div class="dim">ligada a OT '+esc(byId[t.ot_asociada]?byId[t.ot_asociada].ot:'#'+t.ot_asociada)+'</div>':'')+'</td><td>'+esc(cliN(t.cliente_id))+'</td><td>'+esc(t.descripcion)+(falta(t)?'<div class="dim" style="color:#FDE047">Falta: '+[!t.cotizacion_id?'cotización':'',(t.autorizacion==='orden_compra'&&!t.oc_archivo)?'orden de compra':''].filter(Boolean).join(' y ')+'</div>':'')+'</td><td>'+fd(t.fecha_entrega)+'</td><td>'+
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
  (t.estatus==='terminado'?'<div>Salida de planta</div><div>'+(t.entregado_en?'<span class="st ac">Entregado</span> '+esc(new Date(t.entregado_en).toLocaleString('es-MX',{dateStyle:'short',timeStyle:'short'}))+(t.entregado_a?' · a '+esc(t.entregado_a):''):'<span class="st pa">Esperando entrega en Caseta</span>')+'</div>':'')+(t.notas?'<div>Notas</div><div>'+esc(t.notas)+'</div>':'')+
  '<div>Ingeniero</div><div>'+esc(quien(t.owner))+'</div><div>Estatus</div><div>'+(t.estatus==='pausado'?'<span class="st pa">En pausa</span> '+esc(t.motivo_pausa||''):t.estatus==='terminado'?'<span class="st te">Terminado</span>':'<span class="st ac">Activo</span>')+'</div></div>'+
  '<div class="acts" style="justify-content:flex-start">'+(t.cotizacion_id?'<button class="btn ghost sm" id="wVc">Ver cotización</button>':'')+(t.oc_archivo?'<button class="btn ghost sm" id="wA">Ver orden de compra</button>':'')+
  (own&&!t.cotizacion_id?'<button class="btn sm" id="wAc">+ Adjuntar cotización</button>':'')+(own&&!t.oc_archivo?'<button class="btn sm" id="wAo">+ Adjuntar orden de compra / autorización</button>':'')+
  (own&&t.estatus==='activo'?'<button class="btn ghost sm" id="wP">Pausar</button>':'')+(own&&t.estatus==='pausado'?'<button class="btn sm" id="wR">Reanudar</button>':'')+
  (own?'<button class="btn ghost sm" id="wE">Corregir datos</button>':'')+(own&&t.estatus!=='terminado'?'<button class="btn ghost sm" id="wF">Cambiar fecha de entrega</button><button class="btn sm" id="wT">✓ Terminado</button>':'')+
  (own?'<button class="btn ghost sm" id="wC">'+(t.compartida?'Dejar de compartir':'Compartir con ingeniería')+'</button>':'')+'</div>'+
  '<div class="acts" style="justify-content:flex-start"><button class="btn sm" id="wIso">📁 Expediente ISO (F-PLA-007)</button></div>'+
  '<div class="acts" style="justify-content:flex-start"><button class="btn ghost sm" id="wReq">📦 Pedir material a Refacciones</button></div>'+
  '<div id="wAsg"></div><div id="wFot"></div><div id="wPla"></div><div id="wRef"></div><div id="wCos"></div><div class="thread" id="wH"></div><div class="acts"><button class="btn ghost" id="wX">Cerrar</button></div>');
 o.querySelector('.mdl').style.maxWidth='1000px';
 var q=function(i){return o.querySelector('#'+i)};q('wX').onclick=function(){o.remove()};hilo('trabajo',t.id,q('wH'));
 if(window.REQ){REQ.ini(A,hreq());q('wReq').onclick=function(){REQ.nueva(null,function(){alert('Requisición enviada. Véala en Ingeniería › Refacciones › Requisiciones.')},{trabajo_id:t.id})};
  (async function(){var c=null;if(t.cotizacion_id){var rc=await sb.from('intra_cotizaciones').select('*').eq('id',t.cotizacion_id);c=rc.data&&rc.data[0]}REQ.costeo(q('wCos'),c?{cot:c,trab:t,puedeVerMontos:mio(c)}:{trab:t})})()}else q('wReq').style.display='none';
 var reab=function(){asignacionesHTML(t,q('wAsg'),own,reab);hilo('trabajo',t.id,q('wH'))};asignacionesHTML(t,q('wAsg'),own,reab);refaDeOT(t,q('wRef'));planosDeOT(t,q('wPla'),own);fotosDeOT(t,q('wFot'));
 function upd(ch,txt,clase){return async function(){var r=await sb.from('intra_trabajos').update(ch).eq('id',t.id);if(r.error)return err(r.error);if(txt)await nota('trabajo',t.id,clase||'sistema',txt);o.remove();trabajos()}}
 if(q('wA'))q('wA').onclick=function(){abrirArchivo(t.oc_archivo)};
 if(q('wIso'))q('wIso').onclick=function(){if(window.ISO)ISO.expediente(A,t)};
 if(q('wE'))q('wE').onclick=function(){o.remove();editarTrab(t)};
 if(q('wVc'))q('wVc').onclick=async function(){var r=await sb.from('intra_cotizaciones').select('*').eq('id',t.cotizacion_id).single();if(r.error)return err(r.error);MIS=[r.data];o.remove();verCot(r.data.id)};
 if(q('wAc'))q('wAc').onclick=function(){o.remove();adjCot(t)};
 if(q('wAo'))q('wAo').onclick=function(){o.remove();adjOc(t)};
 if(q('wP'))q('wP').onclick=function(){var m=prompt('¿Por qué se pausa la OT '+t.ot+'? (obligatorio)');if(!m||!m.trim())return;upd({estatus:'pausado',motivo_pausa:m.trim()},'Pausa: '+m.trim(),'pausa')()};
 if(q('wR'))q('wR').onclick=upd({estatus:'activo',motivo_pausa:null},'Se reanudó el trabajo.','reanuda');
 if(q('wT'))q('wT').onclick=function(){if(confirm('¿Marcar la OT '+t.ot+' como terminada hoy?\n\nPasará a Caseta: Francisco registrará la entrega cuando salga de planta.'))upd({estatus:'terminado',terminado_en:hoy()},'Trabajo terminado — pasa a Caseta para su entrega.')()};
 if(q('wF'))q('wF').onclick=function(){var f=prompt('Nueva fecha de entrega (AAAA-MM-DD):',t.fecha_entrega);if(!f||!/^\d{4}-\d{2}-\d{2}$/.test(f))return;var m=prompt('¿Motivo del cambio de fecha?')||'';upd({fecha_entrega:f},'Fecha de entrega cambiada de '+fd(t.fecha_entrega)+' a '+fd(f)+(m?' — '+m:''))()};
 if(q('wC'))q('wC').onclick=upd({compartida:!t.compartida});
}

// ---------- Planos: uno o muchos por OT; se detecta OT, cliente, máquina, número y revisión; versiones por número de plano ----------
var OTP=null,PZ=['VASTAGO','CAMISA','TAPA','PISTON','EMBOLO','BRIDA','EJE','FLECHA','BUJE','CILINDRO','ENGRANE','PERNO','BASE','SOPORTE','HORQUILLA','OJO','GLAND','CABEZAL','PLACA','CARCASA','RUEDA','POLEA','MANGA','ANILLO','ESTRUCTURA','BASTIDOR','TAMBOR'];
async function otsPlanos(f){if(OTP&&!f)return OTP;var r=await sb.rpc('intra_ots_planos');OTP=r.data||[];return OTP}
function pcss(){if(document.getElementById('plaCss'))return;var st=document.createElement('style');st.id='plaCss';st.textContent=
 '.pl-t{width:100%;border-collapse:collapse;font-size:.84rem}.pl-t th{text-align:left;color:var(--tx3);font-size:.7rem;text-transform:uppercase;padding:6px}.pl-t td{padding:6px;border-top:1px solid var(--line);vertical-align:top}'+
 '.pl-t .inp{padding:6px 8px;font-size:.84rem;min-width:0;width:100%}.pl-ok{color:#86EFAC;font-size:.72rem}.pl-w{color:#FDE047;font-size:.72rem}.pl-v{display:inline-block;background:var(--card2);border-radius:6px;padding:1px 6px;font-size:.72rem;font-weight:700;margin-left:4px}'+
 '.pl-r{display:flex;gap:10px;align-items:center;padding:9px 4px;border-top:1px solid var(--line);cursor:pointer}.pl-r:hover{background:var(--card2)}.pl-i{width:34px;height:34px;border-radius:8px;background:var(--card2);display:grid;place-items:center;font-size:.62rem;font-weight:800;color:var(--or);flex:none}'+
 '.pl-g{margin:14px 0 4px;font-weight:800}.pl-g span{color:var(--tx3);font-weight:600;font-size:.8rem;margin-left:6px}';document.head.appendChild(st)}
function extDe(n){var m=String(n).match(/\.([a-z0-9]{2,5})$/i);return m?m[1].toUpperCase():'ARCH'}
function detectaPlano(f,txt,ots,fijo){
 var base=f.name.replace(/\.[^.]+$/,''),B=base.replace(/[_]+/g,' ').replace(/\s+/g,' ').trim(),T=String(txt||'').replace(/\s+/g,' '),o={how:[]};
 // OT: la de la OT abierta; si no, "OT 3667" en el nombre o en el plano, o un número del nombre que sea una OT
 if(fijo)o.t=fijo;else{var c=[],m,re=/\bO\.?\s*T\.?\s*[-#:N°º.o]*\s*(\d{3,6})/gi;while((m=re.exec(B)))c.push([m[1],'nombre']);re.lastIndex=0;while((m=re.exec(T)))c.push([m[1],'plano']);
  (B.match(/\b\d{3,6}\b/g)||[]).forEach(function(n){c.push([n,'nombre'])});
  for(var i=0;i<c.length&&!o.t;i++){var x=c[i];var hit=ots.filter(function(t){return String(t.ot).replace(/\D/g,'')===x[0]});if(hit.length){hit.sort(function(a,b){return(a.estatus==='terminado')-(b.estatus==='terminado')});o.t=hit[0];o.how.push('OT por el '+x[1])}}}
 // revisión
 var rv=B.match(/\b(?:REV(?:ISION|ISIÓN)?|R)\.?\s*[-_:#]?\s*([A-Z]|\d{1,2})\b/i)||T.match(/\bREV(?:ISI[OÓ]N)?\.?\s*[:#-]?\s*([A-Z]|\d{1,2})\b/i);o.rev=rv?rv[1].toUpperCase():'';
 // número de plano: del cuadro de datos del plano o del nombre del archivo
 var np=T.match(/(?:N[°ºo]\.?\s*(?:DE\s*)?(?:PLANO|DIBUJO)|PLANO\s*N[°ºo]?\.?|DWG\.?\s*(?:N[°ºo]|NO)\.?|DRAWING\s*(?:N[°ºo]|NO|NUMBER)\.?|PART\s*(?:N[°ºo]|NO|NUMBER)\.?)\s*[:#]?\s*([A-Z0-9][A-Z0-9\-_.\/]{2,30})/i);
 var limpioB=B.replace(/\b(?:REV(?:ISION|ISIÓN)?|R)\.?\s*[-_:#]?\s*([A-Z]|\d{1,2})\b/ig,'').replace(/\bO\.?\s*T\.?\s*[-#:N°º.o]*\s*\d{3,6}\b/ig,'').replace(o.t?new RegExp('\\b'+String(o.t.ot).replace(/\D/g,'')+'\\b','g'):/$^/,'').replace(/\s*[-–]+\s*$/,'').replace(/^\s*[-–]+\s*/,'').replace(/\s{2,}/g,' ').trim();
 var cod=limpioB.match(/\b[A-Z]{1,5}[-_ ]?\d{2,6}(?:[-_.]\d{1,4})?\b/i);
 o.num=np?np[1].replace(/[.\-_]+$/,''):(cod?cod[0].toUpperCase():(limpioB||B));if(cod&&!np)limpioB=limpioB.replace(cod[0],'').replace(/^[\s\-–]+|[\s\-–]+$/g,'');if(np)o.how.push('número del plano');
 // pieza / título
 var ti=T.match(/(?:T[IÍ]TULO|DESCRIPCI[OÓ]N|NOMBRE DE LA PIEZA|PIEZA|TITLE|PART NAME)\s*:?\s*([A-ZÁÉÍÓÚÑ0-9][^:]{2,50}?)(?=\s{2,}|\s(?:N[°º]|NO\.|REV|ESC|ESCALA|MATERIAL|FECHA|DIBUJ|SCALE|DWG|CLIENTE|CANT)\b|$)/i);
 if(ti)o.tit=ti[1].trim();else{var N=normTxt(B+' '+T.slice(0,2000));var k=PZ.filter(function(p){return N.indexOf(p)>=0})[0];o.tit=k?({VASTAGO:'Vástago',PISTON:'Pistón',EMBOLO:'Émbolo'}[k]||k.charAt(0)+k.slice(1).toLowerCase()):(limpioB!==o.num?limpioB:'')}
 // cliente: el de la OT; si no, el que aparezca en el plano
 o.cli=o.t?o.t.cliente_id:(T?clienteDe(T.slice(0,3000)):null);if(!o.t&&o.cli)o.how.push('cliente del plano');
 // máquina: donde está asignada la OT; si no, la que mencione el plano
 o.maq=o.t&&o.t.maquinas&&o.t.maquinas[0]||'';if(o.maq)o.how.push('máquina asignada');
 if(!o.maq){var NN=normTxt(B+' '+T.slice(0,1500));var mq=maquinas().filter(function(x){return x.corto&&x.corto.length>3&&NN.indexOf(normTxt(x.corto))>=0})[0];if(mq){o.maq=mq.id;o.how.push('máquina en el plano')}}
 return o;
}
async function subirPlanos(pre,onOk){ // pre: {t (OT fija), num, cli, tit (para nueva versión)}
 pcss();await cargaClientes();var ots=await otsPlanos(true);
 var o=modal('<div class="mono">Planos</div><h3>'+(pre.num?'Nueva versión del plano '+esc(pre.num):'Subir planos'+(pre.t?' · OT '+esc(pre.t.ot):''))+'</h3>'+
  '<p class="dim" style="margin:-6px 0 10px">Puede elegir uno o muchos archivos (PDF, imagen, DWG, DXF, STEP…). El sistema lee el nombre y el plano y llena la OT, el cliente, la máquina, el número y la revisión; revíselo antes de guardar. Si el número de plano ya existe para ese cliente, se guarda como <b>nueva versión</b> y la anterior queda en el historial.</p>'+
  '<input class="inp" type="file" id="pF" multiple><div id="pT" style="margin-top:12px;overflow:auto"></div>'+
  '<div class="acts"><button class="btn ghost" id="pX">Cancelar</button><button class="btn" id="pOk" disabled>Guardar planos</button></div>');
 o.querySelector('.mdl').style.maxWidth='1100px';var q=function(i){return o.querySelector('#'+i)};q('pX').onclick=function(){o.remove()};
 if(pre.t)pre.t=ots.filter(function(x){return x.id===pre.t.id})[0]||pre.t;if(pre.num&&!pre.t&&pre.ot){pre.t=ots.filter(function(x){return x.id===pre.ot})[0]||null}
 var R=[],maqs=maquinas(),maqOpt=function(v){return'<option value="">—</option>'+maqs.map(function(m){return'<option value="'+m.id+'"'+(m.id===v?' selected':'')+'>'+esc(m.corto||m.nombre)+'</option>'}).join('')};
 var otOpt=function(v){return'<option value="">Sin OT</option>'+ots.filter(function(t){return t.estatus!=='terminado'||t.id===v}).map(function(t){return'<option value="'+t.id+'"'+(t.id===v?' selected':'')+'>OT '+esc(t.ot)+' · '+esc(cliN(t.cliente_id)).slice(0,28)+'</option>'}).join('')};
 var cliOpt=function(v){return'<option value="">—</option>'+CLIS.slice().sort(function(a,b){return cliTxt(a)<cliTxt(b)?-1:1}).map(function(c){return'<option value="'+c.id+'"'+(c.id===v?' selected':'')+'>'+esc(cliTxt(c))+'</option>'}).join('')};
 async function versionDe(r){if(!r.num){r.vtxt='';return}var x=await sb.from('intra_planos').select('version,revision').eq('cliente_id',r.cli||-1).ilike('numero',r.num.replace(/([%_\\])/g,'\\$1')).order('version',{ascending:false}).limit(1);
  var v=x.data&&x.data[0];r.vtxt=v?'<span class="pl-w">Ya existe (v'+v.version+(v.revision?' · rev '+esc(v.revision):'')+') → se guarda como v'+(v.version+1)+'</span>':'<span class="pl-ok">Plano nuevo · v1</span>'}
 function pinta(){q('pT').innerHTML=!R.length?'':'<table class="pl-t"><tr><th>Archivo</th><th style="width:150px">OT</th><th style="width:170px">Cliente</th><th style="width:120px">Máquina</th><th style="width:150px">No. de plano</th><th>Pieza / título</th><th style="width:56px">Rev.</th></tr>'+
  R.map(function(r,i){return'<tr data-i="'+i+'"><td><b>'+esc(r.f.name)+'</b><div class="dim" style="font-size:.72rem">'+(r.f.size/1048576).toFixed(r.f.size>1e6?1:2)+' MB'+(r.how.length?' · detecté: '+esc(r.how.join(', ')):'')+'</div><div class="vt">'+(r.vtxt||'')+'</div></td>'+
   '<td><select class="inp" data-k="t"'+(pre.t?' disabled':'')+'>'+otOpt(r.t?r.t.id:null)+'</select></td><td><select class="inp" data-k="cli"'+(r.t||pre.num?' disabled':'')+'>'+cliOpt(r.cli)+'</select></td><td><select class="inp" data-k="maq">'+maqOpt(r.maq)+'</select></td>'+
   '<td><input class="inp" data-k="num" value="'+esc(r.num)+'"'+(pre.num?' disabled':'')+'></td><td><input class="inp" data-k="tit" value="'+esc(r.tit||'')+'"></td><td><input class="inp" data-k="rev" value="'+esc(r.rev||'')+'"></td></tr>'}).join('')+'</table>';
  q('pOk').disabled=!R.length;q('pOk').textContent=R.length>1?'Guardar '+R.length+' planos':'Guardar plano'}
 q('pT').onchange=async function(e){var el=e.target,tr=el.closest('tr[data-i]');if(!tr)return;var r=R[+tr.dataset.i],k=el.dataset.k,v=el.value;
  if(k==='t'){r.t=ots.filter(function(x){return x.id==v})[0]||null;if(r.t){r.cli=r.t.cliente_id;if(r.t.maquinas&&r.t.maquinas[0])r.maq=r.t.maquinas[0]}}else if(k==='cli')r.cli=+v||null;else r[k]=v.trim();
  if(k==='t'||k==='cli'||k==='num')await versionDe(r);pinta()};
 q('pF').onchange=async function(){var fs=[].slice.call(this.files);if(!fs.length)return;q('pT').innerHTML='<div class="dim">Leyendo '+fs.length+' archivo'+(fs.length>1?'s':'')+'…</div>';R=[];
  for(var i=0;i<fs.length;i++){var f=fs[i],txt=/\.pdf$/i.test(f.name)?await leerPdf(f):'';var d=detectaPlano(f,txt,ots,pre.t||null);
   var r={f:f,t:d.t||null,cli:pre.cli||d.cli||null,maq:d.maq,num:pre.num||d.num,tit:d.tit||pre.tit||'',rev:d.rev,how:d.how};if(pre.num)r.how=[];await versionDe(r);R.push(r)}pinta()};
 q('pOk').onclick=async function(){var b=this;for(var i=0;i<R.length;i++)if(!R[i].num)return alert('Falta el número de plano de '+R[i].f.name);
  b.disabled=true;var ok=0;for(var j=0;j<R.length;j++){var r=R[j];b.textContent='Subiendo '+(j+1)+' de '+R.length+'…';
   var path='planos/'+(r.cli||'sin-cliente')+'/'+limpio(r.num).replace(/\s+/g,'_').slice(0,60)+'/'+Date.now()+'__'+limpio(r.f.name);
   var u=await sb.storage.from('intranet').upload(path,r.f,{contentType:r.f.type||undefined});if(u.error){alert(r.f.name+': '+u.error.message);continue}
   var ins=await sb.from('intra_planos').insert({trabajo_id:r.t?r.t.id:null,cliente_id:r.cli,maquina:r.maq||null,numero:r.num,titulo:r.tit||null,revision:r.rev||null,archivo:path,nombre:r.f.name,tipo:extDe(r.f.name),tamano:r.f.size}).select().single();
   if(ins.error){await sb.storage.from('intranet').remove([path]);alert(r.f.name+': '+ins.error.message);continue}ok++;
   if(r.t)await nota('trabajo',r.t.id,'sistema','Plano '+r.num+(r.rev?' rev '+r.rev:'')+' (v'+ins.data.version+') subido.');A.log('plano_subido',(r.t?'OT '+r.t.ot+' · ':'')+r.num+' v'+ins.data.version)}
  o.remove();if(onOk)onOk(ok)};
}
function filaPlano(p,conOt){return'<div class="pl-r" data-p="'+p.id+'"><div class="pl-i">'+esc(p.tipo||extDe(p.nombre))+'</div><div style="flex:1;min-width:0"><b>'+esc(p.numero)+'</b>'+(p.revision?' <span class="pl-v">Rev '+esc(p.revision)+'</span>':'')+'<span class="pl-v">v'+p.version+'</span>'+
 '<div class="dim" style="font-size:.78rem">'+[p.titulo,conOt&&p.ot?'OT '+p.ot:'',p.maquina?maqN(p.maquina):'',fd(String(p.creado_en).slice(0,10)),quien(p.subido_por)].filter(Boolean).map(esc).join(' · ')+'</div></div><button class="btn ghost sm" data-ver="'+p.id+'">Ver</button></div>'}
async function versionesPlano(p,onCambio){pcss();var r=await sb.from('intra_planos').select('*').eq('cliente_id',p.cliente_id||-1).ilike('numero',p.numero.replace(/([%_\\])/g,'\\$1')).order('version',{ascending:false});
 if(!p.cliente_id)r=await sb.from('intra_planos').select('*').is('cliente_id',null).ilike('numero',p.numero.replace(/([%_\\])/g,'\\$1')).order('version',{ascending:false});var L=r.data||[];
 var o=modal('<div class="mono">Plano · '+esc(cliN(p.cliente_id))+'</div><h3>'+esc(p.numero)+'</h3><div class="dim" style="margin:-8px 0 10px">'+esc(p.titulo||'')+'</div>'+
  L.map(function(x){var mio2=A.esDir()||x.subido_por===A.me().user_id;return'<div class="pl-r" style="cursor:default"><div class="pl-i">v'+x.version+'</div><div style="flex:1"><b>'+(x.vigente?'Vigente':'Versión anterior')+'</b>'+(x.revision?' <span class="pl-v">Rev '+esc(x.revision)+'</span>':'')+
   '<div class="dim" style="font-size:.78rem">'+[x.nombre,x.ot?'OT '+x.ot:'',x.maquina?maqN(x.maquina):'',fd(String(x.creado_en).slice(0,10)),quien(x.subido_por)].filter(Boolean).map(esc).join(' · ')+'</div></div>'+
   '<button class="btn ghost sm" data-a="'+x.id+'">Ver</button>'+(mio2?'<button class="btn ghost sm" data-b="'+x.id+'" title="Borrar esta versión">✕</button>':'')+'</div>'}).join('')+
  '<div class="acts"><button class="btn ghost" id="vX">Cerrar</button>'+(A.esDir()||A.me().departamento==='ingenieria'?'<button class="btn" id="vN">+ Subir nueva versión</button>':'')+'</div>');
 o.querySelector('#vX').onclick=function(){o.remove()};
 o.onclick=async function(e){var a=e.target.closest('[data-a]'),b=e.target.closest('[data-b]');
  if(a){var x=L.filter(function(y){return y.id==a.dataset.a})[0];abrirArchivo(x.archivo)}
  if(b){var y=L.filter(function(z){return z.id==b.dataset.b})[0];if(!confirm('¿Borrar la versión v'+y.version+' del plano '+y.numero+'? Esto no se puede deshacer.'))return;
   var d=await sb.from('intra_planos').delete().eq('id',y.id);if(d.error)return err(d.error);await sb.storage.from('intranet').remove([y.archivo]);A.log('plano_borrado',y.numero+' v'+y.version);o.remove();if(onCambio)onCambio()}};
 var bn=o.querySelector('#vN');if(bn)bn.onclick=function(){o.remove();subirPlanos({num:p.numero,cli:p.cliente_id,tit:p.titulo,ot:p.trabajo_id},onCambio)};
}
// Fotos de la OT: cualquiera de Ingeniería que vea la OT puede subir fotos (se reducen a 1600 px antes de subir)
function redFoto(f){return new Promise(function(res){if(!/^image\//.test(f.type))return res(f);var img=new Image(),u=URL.createObjectURL(f);img.onload=function(){var k=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);c.toBlob(function(b){res(b||f)},'image/jpeg',.82)};img.onerror=function(){URL.revokeObjectURL(u);res(f)};img.src=u})}
async function fotosDeOT(t,box){if(!box)return;var me=A.me().user_id;
 var r=await sb.from('intra_docs').select('*').eq('trabajo_id',t.id).eq('tipo','foto').order('creado',{ascending:false});var L=r.data||[];
 var urls={};if(L.length){var s2=await sb.storage.from('intranet').createSignedUrls(L.map(function(d){return d.archivo}),3600);(s2.data||[]).forEach(function(x){if(x.signedUrl)urls[x.path]=x.signedUrl})}
 box.innerHTML='<div style="margin-top:14px"><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><b>📷 Fotos de la OT</b><span class="dim">'+L.length+' foto'+(L.length===1?'':'s')+'</span>'+
  '<label class="btn sm" style="cursor:pointer">+ Agregar fotos<input type="file" id="fotIn" accept="image/*" multiple style="display:none"></label><span class="dim" id="fotMsg"></span></div>'+
  (L.length?'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin-top:10px">'+L.map(function(d){var u=urls[d.archivo];
   return '<div style="position:relative"><a href="#" data-fv="'+d.id+'" title="'+esc(d.nombre||'')+'"><div style="aspect-ratio:1;border-radius:10px;background:#0b1220 center/cover no-repeat'+(u?' url(\''+u+'\')':'')+';border:1px solid var(--ln,#334)"></div></a>'+
    '<div class="dim" style="font-size:.72rem;margin-top:2px">'+esc(quien(d.subido_por||d.owner))+' · '+esc(new Date(d.creado).toLocaleDateString('es-MX'))+'</div>'+
    ((d.owner===me||A.esDir())?'<button class="btn ghost sm" data-fb="'+d.id+'" style="position:absolute;top:4px;right:4px;padding:2px 7px">✕</button>':'')+'</div>'}).join('')+'</div>':'<div class="dim" style="margin-top:6px">Todavía no hay fotos. Desde el teléfono puede tomarlas directo con la cámara.</div>')+'</div>';
 box.querySelectorAll('[data-fv]').forEach(function(a){a.onclick=function(e){e.preventDefault();var d=L.filter(function(x){return x.id==a.dataset.fv})[0];if(urls[d.archivo])window.open(urls[d.archivo],'_blank','noopener');else abrirArchivo(d.archivo)}});
 box.querySelectorAll('[data-fb]').forEach(function(b){b.onclick=async function(){if(!confirm('¿Quitar esta foto?'))return;var d=L.filter(function(x){return x.id==b.dataset.fb})[0];
  var x=await sb.from('intra_docs').delete().eq('id',d.id);if(x.error)return err(x.error);await sb.storage.from('intranet').remove([d.archivo]);fotosDeOT(t,box)}});
 box.querySelector('#fotIn').onchange=async function(){var fs=[].slice.call(this.files||[]);if(!fs.length)return;var m=box.querySelector('#fotMsg'),ok=0;
  for(var i=0;i<fs.length;i++){m.textContent='Subiendo '+(i+1)+' de '+fs.length+'…';var f=fs[i],b=await redFoto(f);
   var nm=limpio((f.name||'foto').replace(/\.[^.]+$/,''))+'.jpg';var path='ingenieria/'+me+'/fotos/OT'+limpio(t.ot)+'/'+Date.now()+'__'+nm;
   var u=await sb.storage.from('intranet').upload(path,b,{contentType:'image/jpeg'});if(u.error){alert((f.name||'foto')+': '+u.error.message);continue}
   var d=await sb.from('intra_docs').insert({owner:me,trabajo_id:t.id,cliente_id:t.cliente_id||null,tipo:'foto',nombre:f.name||nm,archivo:path,subido_por:me});
   if(d.error){await sb.storage.from('intranet').remove([path]);alert(d.error.message);continue}ok++}
  m.textContent=ok?'✓ '+ok+' foto'+(ok===1?'':'s')+' agregada'+(ok===1?'':'s'):'';fotosDeOT(t,box)};
}
async function planosDeOT(t,box,own){pcss();var r=await sb.from('intra_planos').select('*').eq('trabajo_id',t.id).order('numero').order('version',{ascending:false});var L=(r.data||[]).filter(function(p){return p.vigente||true});
 var vis={};L=L.filter(function(p){var k=String(p.cliente_id)+'|'+p.numero.toUpperCase();if(vis[k])return false;vis[k]=1;return true});
 box.innerHTML='<div class="mp-k" style="margin-top:16px;color:var(--tx3);font-size:.72rem;font-weight:700;text-transform:uppercase">Planos de esta OT ('+L.length+')</div>'+(L.length?L.map(function(p){return filaPlano(p,false)}).join(''):'<div class="dim" style="font-size:.85rem;padding:6px 0">Aún no hay planos.</div>')+
  (own||A.me().departamento==='ingenieria'?'<div class="acts" style="justify-content:flex-start;margin-top:6px"><button class="btn sm" id="plUp">+ Subir planos</button></div>':'');
 var re=function(){planosDeOT(t,box,own)};
 box.onclick=function(e){var v=e.target.closest('[data-ver]'),row=e.target.closest('[data-p]');if(v){e.stopPropagation();var p=L.filter(function(x){return x.id==v.dataset.ver})[0];abrirArchivo(p.archivo);return}
  if(row){versionesPlano(L.filter(function(x){return x.id==row.dataset.p})[0],re);return}if(e.target.id==='plUp')subirPlanos({t:t},re)};
}
var PF={q:'',cli:'',maq:'',todas:false};
var PNAV=[];
async function planos(){pcss();await cargaClientes();var b=$('ibody');b.innerHTML='<div class="dim">Cargando planos…</div>';
 var r=await todo(function(){return sb.from('intra_planos').select('*').order('creado_en',{ascending:false})});if(r.error)return b.innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';var ALL=r.data||[];
 var clis={};ALL.forEach(function(p){clis[p.cliente_id||0]=1});var mqs={};ALL.forEach(function(p){if(p.maquina)mqs[p.maquina]=1});
 b.innerHTML='<div class="tool"><input class="inp" id="plQ" placeholder="Buscar número, pieza u OT…" style="width:240px" value="'+esc(PF.q)+'"><select class="inp" id="plC"><option value="">Todos los clientes</option>'+Object.keys(clis).map(function(k){return'<option value="'+k+'"'+(PF.cli===k?' selected':'')+'>'+esc(k==='0'?'Sin cliente':cliN(+k))+'</option>'}).join('')+'</select>'+
  '<select class="inp" id="plM"><option value="">Todas las máquinas</option>'+Object.keys(mqs).map(function(k){return'<option value="'+k+'"'+(PF.maq===k?' selected':'')+'>'+esc(maqN(k))+'</option>'}).join('')+'</select>'+
  '<label class="dim" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="plV"'+(PF.todas?' checked':'')+'> Ver versiones anteriores</label><span style="flex:1"></span>'+(A.esDir()||A.me().departamento==='ingenieria'?'<button class="btn" id="plN">+ Subir planos</button>':'')+'</div>'+
  '<p class="dim" style="margin:-4px 0 8px">Carpetas por '+(A.esDir()?'ingeniero, ':'')+'empresa y OT. Cada plano guarda sus versiones; toque uno para ver el historial o subir una nueva. Al buscar o filtrar se ven todos juntos.</p><div id="plL"></div>';
 // Carpetas: (Dirección) Ingeniero › Empresa › OT/equipo › planos. Al buscar o filtrar se ve la lista directa.
 var TO={};var rt=await todo(function(){return sb.from('intra_trabajos').select('id,owner,ot,descripcion')});(rt.data||[]).forEach(function(t){TO[t.id]=t});
 function due(p){return(p.trabajo_id&&TO[p.trabajo_id]&&TO[p.trabajo_id].owner)||p.subido_por}
 if(!A.esDir())ALL=ALL.filter(function(p){return due(p)===A.me().user_id});
 function empN(id){var c=CLIS.filter(function(x){return x.id===id})[0];return c?c.empresa:'Sin cliente'}
 function otN(p){var t=p.trabajo_id&&TO[p.trabajo_id];return p.ot?'OT '+p.ot+(t&&t.descripcion?' · '+t.descripcion:''):'Sin OT'}
 function carpetas(){var dir=A.esDir(),nv=PNAV.length+(dir?0:1);var L=ALL.filter(function(p){return PF.todas||p.vigente});var j=0;
  if(dir&&PNAV[0]!=null)L=L.filter(function(p){return due(p)===PNAV[0]});if(PNAV[dir?1:0]!=null)L=L.filter(function(p){return empN(p.cliente_id)===PNAV[dir?1:0]});if(PNAV[dir?2:1]!=null)L=L.filter(function(p){return otN(p)===PNAV[dir?2:1]});
  var cr='<div class="crumbs" style="margin:0 0 12px;font-size:.95rem"><a data-pn="-1" style="cursor:pointer;color:var(--or)">📁 '+(dir?'Ingenieros':'Mis planos')+'</a>'+PNAV.map(function(v,i){return' › <a data-pn="'+i+'" style="cursor:pointer">'+esc(dir&&i===0?quien(v):v)+'</a>'}).join('')+'</div>';
  function grid(fk,lb){var g={};L.forEach(function(p){var k=fk(p);(g[k]=g[k]||[]).push(p)});return'<div class="grid">'+Object.keys(g).sort(function(a,b){return a.localeCompare(b,'es')}).map(function(k){return'<div class="card ck" data-pv="'+esc(k)+'" style="cursor:pointer"><div style="font-size:1.6rem">📁</div><h3 style="margin:6px 0 2px">'+esc(lb?lb(k):k)+'</h3><p>'+g[k].length+' plano'+(g[k].length===1?'':'s')+'</p></div>'}).join('')+'</div>'}
  var h;if(!L.length)h='<div class="empty">'+(ALL.length?'Esta carpeta está vacía.':'Aún no hay planos. Súbalos aquí o desde cada OT.')+'</div>';
  else if(nv===0)h=grid(due,quien);else if(nv===1)h=grid(function(p){return empN(p.cliente_id)});else if(nv===2)h=grid(otN);
  else h=L.sort(function(a,b){return a.numero<b.numero?-1:a.numero>b.numero?1:b.version-a.version}).map(function(p){return filaPlano(p,true)}).join('');
  $('plL').innerHTML=cr+h;
  $('plL').querySelector('.crumbs').onclick=function(e){var a=e.target.closest('[data-pn]');if(!a)return;var n=+a.dataset.pn;PNAV=n<0?[]:PNAV.slice(0,n+1);carpetas()}}
 function pinta(){if(!PF.q&&!PF.cli&&!PF.maq)return carpetas();
  var T=normTxt(PF.q).split(' ').filter(Boolean);var L=ALL.filter(function(p){if(!PF.todas&&!p.vigente)return false;if(PF.cli&&String(p.cliente_id||0)!==PF.cli)return false;if(PF.maq&&p.maquina!==PF.maq)return false;
   var s=normTxt([p.numero,p.titulo,p.ot,p.nombre,p.revision,cliN(p.cliente_id),p.maquina?maqN(p.maquina):''].join(' '));return T.every(function(w){return s.indexOf(w)>=0})});
  if(!L.length){$('plL').innerHTML='<div class="empty">'+(ALL.length?'No hay planos con ese filtro.':'Aún no hay planos. Súbalos aquí o desde cada OT.')+'</div>';return}
  var g={};L.forEach(function(p){(g[p.cliente_id||0]=g[p.cliente_id||0]||[]).push(p)});
  $('plL').innerHTML=Object.keys(g).sort(function(a,b){return(a==='0'?'zz':cliN(+a))<(b==='0'?'zz':cliN(+b))?-1:1}).map(function(k){var G=g[k].sort(function(a,b){return a.numero<b.numero?-1:a.numero>b.numero?1:b.version-a.version});
   return'<div class="pl-g">'+esc(k==='0'?'Sin cliente':cliN(+k))+'<span>'+G.length+' plano'+(G.length===1?'':'s')+'</span></div>'+G.map(function(p){return filaPlano(p,true)}).join('')}).join('')}
 pinta();var tm;$('plQ').oninput=function(){PF.q=this.value;clearTimeout(tm);tm=setTimeout(pinta,150)};$('plC').onchange=function(){PF.cli=this.value;pinta()};$('plM').onchange=function(){PF.maq=this.value;pinta()};$('plV').onchange=function(){PF.todas=this.checked;pinta()};
 if($('plN'))$('plN').onclick=function(){subirPlanos({},function(){planos()})};
 $('plL').onclick=function(e){var pv=e.target.closest('[data-pv]');if(pv){PNAV.push(pv.dataset.pv);return pinta()}var v=e.target.closest('[data-ver]'),row=e.target.closest('[data-p]');if(v){var p=ALL.filter(function(x){return x.id==v.dataset.ver})[0];abrirArchivo(p.archivo);return}
  if(row)versionesPlano(ALL.filter(function(x){return x.id==row.dataset.p})[0],function(){planos()})};
}

async function detalleCot(x,bp,bm){
 var p=await sb.from('intra_cot_partidas').select('cantidad,descripcion,importe').eq('cotizacion_id',x.id).order('orden');
 if(p.data&&p.data.length){var mm=await sb.rpc('intra_memoria_partidas',{textos:p.data.map(function(r){return r.descripcion})});var MP={};(mm.data||[]).forEach(function(z){MP[z.idx]=z});
  bp.innerHTML='<div class="mono" style="margin:14px 0 6px">Partidas · comparadas con el historial</div><div class="tbl"><table><tr><th class="num">Cant.</th><th>Concepto</th><th class="num">Importe</th><th>Evaluación</th></tr>'+
  p.data.map(function(r,i){return'<tr><td class="num">'+(r.cantidad==null?'':+r.cantidad)+'</td><td>'+esc(r.descripcion)+'</td><td class="num">'+(r.importe==null?'':mx(r.importe,x.moneda))+'</td><td>'+(i===0&&x.monto&&Math.abs((+r.importe||0)-x.monto)<1?'<span class="dim">Total del trabajo</span>':x.moneda==='MXN'?etiquetaPrecio(r.importe==null?null:+r.importe,MP[i+1]):'')+'</td></tr>'}).join('')+'</table></div>'}
 var rv=await sb.from('intra_cot_revisiones').select('*').eq('cotizacion_id',x.id).order('creado',{ascending:false});var bv=bp.parentNode.querySelector('#vRev');
 if(bv&&rv.data&&rv.data.length){bv.innerHTML='<div class="mono" style="margin:14px 0 6px">Versiones anteriores</div><div class="tbl"><table><tr><th>Versión</th><th>Fecha</th><th class="num">Monto</th><th>Qué cambió</th><th></th></tr>'+
  rv.data.map(function(v){return'<tr><td><b>'+esc(v.revision||'A')+'</b></td><td>'+fd(v.fecha)+'</td><td class="num">'+mx(v.monto,v.moneda)+'</td><td class="dim">'+esc(v.motivo||'')+'</td><td>'+(v.archivo?'<button class="btn ghost sm" data-ar="'+esc(v.archivo)+'">Archivo</button>':'')+'</td></tr>'}).join('')+'</table></div>';
  bv.onclick=function(e){var b=e.target.closest('[data-ar]');if(b)abrirArchivo(b.dataset.ar)}}
 var m=await sb.from('intra_cot_materiales').select('cantidad,unidad,en_stock,descripcion,precio').eq('cotizacion_id',x.id).order('orden');
 if(m.data&&m.data.length)bm.innerHTML='<div class="mono" style="margin:14px 0 6px">Materiales requeridos</div><div class="tbl"><table><tr><th class="num">Cant.</th><th>Unidad</th><th>Material</th><th>Stock</th><th class="num">Precio</th></tr>'+
  m.data.map(function(r){return'<tr><td class="num">'+(r.cantidad==null?'':+r.cantidad)+'</td><td>'+esc(r.unidad||'')+'</td><td>'+esc(r.descripcion)+'</td><td>'+esc(r.en_stock||'')+'</td><td class="num">'+(r.precio==null?'':mx(r.precio))+'</td></tr>'}).join('')+'</table></div>';
}

// ---------- Documentos por empresa: Ingeniero (Dirección) › Empresa › Planta › Cotizaciones / Órdenes de compra / OT / Planos / Otros ----------
var DOCV='cli',DNAV=[];
async function carpetasCli(){
 var b=$('ibody');b.innerHTML='<div class="dim">Cargando carpetas…</div>';
 var R=await Promise.all([todo(function(){return sb.from('intra_cotizaciones').select('id,folio,cliente_id,descripcion,monto,moneda,fecha,estatus,archivo,owner').order('fecha',{ascending:false}).order('id')}),
  todo(function(){return sb.from('intra_docs').select('*').order('creado',{ascending:false}).order('id')}),
  todo(function(){return sb.from('intra_trabajos').select('id,ot,cliente_id,descripcion,estatus,owner,oc_archivo,oc_numero,cotizacion_id,fecha_entrega').order('id')}),
  todo(function(){return sb.from('intra_planos').select('id,trabajo_id,ot,cliente_id,numero,titulo,revision,version,vigente,archivo,nombre,subido_por,creado_en').order('numero').order('id')})]);
 var C=R[0].data||[],D=R[1].data||[],T=R[2].data||[],P=R[3].data||[];
 var tOwner={};T.forEach(function(t){tOwner[t.id]=t.owner});var cOwner={};C.forEach(function(c){cOwner[c.id]=c.owner});
 function due(x,k){return k==='c'?x.owner:k==='d'?x.owner:k==='t'?x.owner:(x.trabajo_id&&tOwner[x.trabajo_id])||x.subido_por}
 var I=[];C.forEach(function(x){I.push({k:'c',x:x,o:x.owner,cli:x.cliente_id})});D.forEach(function(x){I.push({k:'d',x:x,o:x.owner,cli:x.cliente_id||(x.cotizacion_id&&(C.filter(function(c){return c.id===x.cotizacion_id})[0]||{}).cliente_id)})});
 T.forEach(function(x){I.push({k:'t',x:x,o:x.owner,cli:x.cliente_id})});P.filter(function(p){return p.vigente}).forEach(function(x){I.push({k:'p',x:x,o:due(x,'p'),cli:x.cliente_id})});
 var dir=A.esDir();if(!dir)I=I.filter(function(i){return i.o===A.me().user_id});
 function empresaDe(id){var c=CLIS.filter(function(x){return x.id===id})[0];return c?c.empresa:'Sin cliente'}
 function plantaDe(id){var c=CLIS.filter(function(x){return x.id===id})[0];return c&&c.planta?c.planta:'General'}
 var CAT=[['c','Cotizaciones'],['oc','Órdenes de compra'],['t','OT (trabajos e ISO)'],['p','Planos'],['otro','Otros documentos']];
 function catDe(i){if(i.k==='c')return'c';if(i.k==='t')return't';if(i.k==='p')return'p';var t=i.x.tipo;return t==='oc'?'oc':t==='cotizacion'||t==='registro'?'c':t==='plano'?'p':'otro'}
 function nivel(){var n=DNAV.length,base=dir?0:1;return n+base} // 0 ingeniero,1 empresa,2 planta,3 categoría,4 lista
 function filtra(){return I.filter(function(i){var ok=true,nav=DNAV.slice(),j=0;
   if(dir){if(nav[j]!=null&&i.o!==nav[j])return false;j++}
   if(nav[j]!=null&&empresaDe(i.cli)!==nav[j])return false;j++;if(nav[j]!=null&&plantaDe(i.cli)!==nav[j])return false;j++;if(nav[j]!=null&&catDe(i)!==nav[j])return false;return ok})}
 function grupos(L,fk){var g={};L.forEach(function(i){var k=fk(i);(g[k]=g[k]||[]).push(i)});return Object.keys(g).sort(function(a,b){return a.localeCompare(b,'es')}).map(function(k){return{k:k,L:g[k]}})}
 function crumbs(){var t=[];var nav=DNAV.slice(),j=0;if(dir){t.push(nav[0]!=null?quien(nav[0]):null)}t=t.concat(nav.slice(dir?1:0).map(function(v,ix){var lv=ix+(dir?1:0);return lv===(dir?3:2)?(CAT.filter(function(c){return c[0]===v})[0]||[0,v])[1]:v}));
  return'<div class="crumbs" style="margin:0 0 12px;font-size:.95rem"><a data-n="-1" style="cursor:pointer;color:var(--or)">📁 '+(dir?'Ingenieros':'Mis empresas')+'</a>'+DNAV.map(function(v,ix){var lb=dir&&ix===0?quien(v):(ix===(dir?3:2)?(CAT.filter(function(c){return c[0]===v})[0]||[0,v])[1]:v);return' › <a data-n="'+ix+'" style="cursor:pointer">'+esc(lb)+'</a>'}).join('')+'</div>'}
 var L=filtra(),lv=DNAV.length+(dir?0:1),html='';
 var tool='<div class="tool"><button class="chip on">📁 Por empresa</button><button class="chip" id="dvM">Mis archivos sueltos</button><span style="flex:1"></span><input class="inp" id="dQ" placeholder="Buscar en estas carpetas (folio, OT, plano, archivo)" style="min-width:260px"></div>';
 function carpeta(nombre,sub,n,val){return'<div class="card ck" data-v="'+esc(val)+'" style="cursor:pointer"><div style="font-size:1.6rem">📁</div><h3 style="margin:6px 0 2px">'+esc(nombre)+'</h3><p>'+esc(sub)+'</p></div>'}
 function cuenta(L){var c={c:0,oc:0,t:0,p:0,otro:0};L.forEach(function(i){c[catDe(i)]++});return[c.c?c.c+' cotiz.':'',c.oc?c.oc+' OC':'',c.t?c.t+' OT':'',c.p?c.p+' planos':'',c.otro?c.otro+' otros':''].filter(Boolean).join(' · ')||'vacía'}
 if(lv===0){var g=grupos(L,function(i){return i.o||''});html='<div class="grid">'+g.filter(function(x){return x.k}).map(function(x){return carpeta(quien(x.k),cuenta(x.L),0,x.k)}).join('')+'</div>'}
 else if(lv===1){var g1=grupos(L,function(i){return empresaDe(i.cli)});html='<div class="grid">'+g1.map(function(x){return carpeta(x.k,cuenta(x.L),0,x.k)}).join('')+'</div>'}
 else if(lv===2){var g2=grupos(L,function(i){return plantaDe(i.cli)});if(g2.length===1){DNAV.push(g2[0].k);return carpetasCli()}html='<div class="grid">'+g2.map(function(x){return carpeta(x.k,cuenta(x.L),0,x.k)}).join('')+'</div>'}
 else if(lv===3){html='<div class="grid">'+CAT.filter(function(c){return L.some(function(i){return catDe(i)===c[0]})}).map(function(c){var n=L.filter(function(i){return catDe(i)===c[0]});return carpeta(c[1],n.length+' elemento'+(n.length===1?'':'s'),0,c[0])}).join('')+'</div>'}
 else{html=lista(L)}
 b.innerHTML=tool+crumbs()+'<div id="dBody">'+html+'</div>';
 $('dvM').onclick=function(){DOCV='mios';render(A)};
 b.querySelector('.crumbs').onclick=function(e){var a=e.target.closest('[data-n]');if(!a)return;DNAV=DNAV.slice(0,+a.dataset.n+1);if(+a.dataset.n<0)DNAV=[];carpetasCli()};
 $('dBody').onclick=function(e){var c=e.target.closest('[data-v]');if(c){DNAV.push(c.dataset.v);return carpetasCli()}
  var f=e.target.closest('[data-ar]');if(f)return abrirArchivo(f.dataset.ar);var vc=e.target.closest('[data-vc]');if(vc){MIS=C;return verCot(+vc.dataset.vc)}
  var vt=e.target.closest('[data-vt]');if(vt){TRAB=T;var by={};T.forEach(function(t){by[t.id]=t});return verTrab(+vt.dataset.vt,by)}};
 $('dQ').oninput=function(){var q=normTxt(this.value);if(!q){$('dBody').innerHTML=html;return}
  var M=I.filter(function(i){var x=i.x;return normTxt([x.folio,x.ot,x.numero,x.nombre,x.titulo,x.descripcion].join(' ')).indexOf(q)>=0});
  $('dBody').innerHTML='<p class="dim">'+M.length+' resultado(s) en todas las carpetas</p>'+lista(M,true)};
 function lista(L,conRuta){if(!L.length)return'<div class="empty">Esta carpeta está vacía.</div>';
  return'<div class="tbl"><table><tr><th>Nombre</th><th>Tipo</th>'+(conRuta?'<th>Carpeta</th>':'')+'<th>Fecha</th><th></th></tr>'+L.map(function(i){var x=i.x,ruta=conRuta?'<td class="dim">'+esc((dir?quien(i.o)+' › ':'')+empresaDe(i.cli)+' › '+plantaDe(i.cli))+'</td>':'';
   if(i.k==='c')return'<tr><td><b>'+esc(x.folio)+'</b> '+esc((x.descripcion||'').slice(0,70))+'</td><td>Cotización · <span class="st '+(x.estatus==='abierta'?'ab':x.estatus==='aceptada'?'ac':'re')+'">'+x.estatus+'</span></td>'+ruta+'<td>'+fd(x.fecha)+'</td><td style="white-space:nowrap"><button class="btn ghost sm" data-vc="'+x.id+'">Abrir</button>'+(x.archivo?' <button class="btn ghost sm" data-ar="'+esc(x.archivo)+'">Archivo</button>':'')+'</td></tr>';
   if(i.k==='t')return'<tr><td><b>OT '+esc(x.ot)+'</b> '+esc((x.descripcion||'').slice(0,70))+'</td><td>OT · '+esc(x.estatus)+'</td>'+ruta+'<td>'+fd(x.fecha_entrega)+'</td><td style="white-space:nowrap"><button class="btn ghost sm" data-vt="'+x.id+'">Abrir (ISO, planos)</button>'+(x.oc_archivo?' <button class="btn ghost sm" data-ar="'+esc(x.oc_archivo)+'">OC</button>':'')+'</td></tr>';
   if(i.k==='p')return'<tr><td><b>'+esc(x.numero)+'</b> '+esc(x.titulo||'')+(x.revision?' · Rev '+esc(x.revision):'')+' <span class="dim">v'+x.version+(x.ot?' · OT '+esc(x.ot):'')+'</span></td><td>Plano</td>'+ruta+'<td>'+fd(x.creado_en)+'</td><td><button class="btn ghost sm" data-ar="'+esc(x.archivo)+'">Ver</button></td></tr>';
   var cf=x.cotizacion_id?(C.filter(function(c){return c.id===x.cotizacion_id})[0]||{}).folio:null;
   return'<tr><td>'+esc(x.nombre)+(cf?' <span class="dim">· cotización '+esc(cf)+'</span>':'')+'</td><td>'+({oc:'Orden de compra',cotizacion:'Versión de cotización',registro:'Registro',plano:'Plano',iso:'ISO',otro:'Documento'}[x.tipo]||x.tipo)+'</td>'+ruta+'<td>'+fd(x.creado)+'</td><td><button class="btn ghost sm" data-ar="'+esc(x.archivo)+'">Ver</button></td></tr>'}).join('')+'</table></div>'}
}
var HQ='';
async function historial(){
 var r=await todo(function(){return sb.from('intra_historial_ot').select('*').order('fecha_ingreso',{ascending:false,nullsFirst:false}).order('id')});
 if(r.error)return $('ibody').innerHTML='<div class="empty">'+esc(r.error.message)+'</div>';
 var H=(r.data||[]).filter(function(x){return deIng(x)&&enAnio(x.fecha_ingreso||x.fecha_autorizacion||x.fecha_entrega)});
 $('ibody').innerHTML='<div class="tool"><input class="inp" id="hq" placeholder="Buscar OT, cliente o descripción" style="flex:1;min-width:200px" value="'+esc(HQ)+'"><span class="dim">'+(A.esDir()?H.length+' OT'+(ANIO==='todos'?'':' en '+ANIO)+' · ':'')+'solo consulta · el historial abarca 2019 – abril 2025</span></div><div class="tbl" id="ht"></div>';
 $('hq').oninput=function(){HQ=this.value;pinta()};pinta();
 function pinta(){var q=HQ.toLowerCase();
  var L=H.filter(function(x){return!q||(x.ot+' '+cliN(x.cliente_id)+' '+(x.descripcion||'')).toLowerCase().indexOf(q)>=0}).slice(0,600);
  var mk='',grp={};L.forEach(function(x){var k=mesKey(x.fecha_ingreso||x.fecha_autorizacion||x.fecha_entrega);grp[k]=(grp[k]||0)+1});
  if(!L.length){$('ht').innerHTML='<div class="empty">'+(H.length?'Sin resultados.':'No hay historial con estos filtros (año / ingeniero).')+'</div>';return}
  $('ht').innerHTML='<table><tr><th>OT</th><th>Cliente</th><th>Descripción</th><th>Ingreso</th><th>Autorización</th><th>Terminó</th><th>Estatus</th>'+(A.esDir()?'<th>Ingeniero</th>':'')+'</tr>'+L.map(function(x){var k=mesKey(x.fecha_ingreso||x.fecha_autorizacion||x.fecha_entrega),hd='';if(k!==mk){mk=k;hd=filaMes(k,A.esDir()?8:7,A.esDir()?grp[k]+' OT':'')}
   return hd+'<tr><td><b>'+esc(x.ot)+'</b></td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+esc(x.descripcion||'')+'</td><td>'+fd(x.fecha_ingreso)+'</td><td>'+fd(x.fecha_autorizacion)+'</td><td>'+fd(x.fecha_termino||x.fecha_entrega)+'</td><td>'+esc((x.estatus||'').replace(/_/g,' '))+'</td>'+(A.esDir()?'<td>'+esc(quien(x.owner))+'</td>':'')+'</tr>'}).join('')+'</table>'+(L.length===600?'<div class="dim" style="padding:8px">Mostrando 600; use el buscador para encontrar más.</div>':'');
 }
}
function adjCot(t){
 var o=modal('<div class="mono">OT '+esc(t.ot)+'</div><h3>Adjuntar cotización</h3>'+
  '<label>Archivo de la cotización</label><input class="inp" type="file" id="aF" accept=".xlsx,.xls,.pdf,application/pdf"><div class="dim" id="aL" style="margin-top:6px"></div>'+
  '<div class="two"><div><label>No. de cotización</label><input class="inp" id="aFo"></div><div><label>Fecha de la cotización</label><input class="inp" type="date" id="aFe" value="'+(t.fecha_inicio||hoy())+'"></div></div>'+
  '<div class="two"><div><label>Monto (antes de IVA)</label><input class="inp" id="aMo" inputmode="decimal"></div><div><label>Moneda</label><select class="inp" id="aMn"><option>MXN</option><option>USD</option><option>EUR</option></select></div></div>'+
  '<div class="acts"><button class="btn ghost" id="aX">Cancelar</button><button class="btn" id="aOk">Guardar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};q('aX').onclick=function(){o.remove()};
 var AD=null;q('aFo').value=t.ot;
 q('aF').onchange=async function(){var f=this.files[0];if(!f)return;q('aL').textContent='Leyendo el archivo…';
  var g=/\.xlsx?$/i.test(f.name)?await leerExcel(f):(/\.pdf$/i.test(f.name)?adivinarPdf(await leerPdf(f)):null);
  if(!g){q('aL').textContent='Capture los datos abajo.';return}AD=g;
  if(g.folio)q('aFo').value=g.folio;if(g.subtotal!=null)q('aMo').value=g.subtotal;if(g.moneda)q('aMn').value=g.moneda;if(g.fecha)q('aFe').value=g.fecha;
  q('aL').textContent='✓ Llené lo que pude leer'+(g.partidas&&g.partidas.length?' ('+g.partidas.length+' partidas)':'')+'. Revíselo.'};
 q('aOk').onclick=async function(){var f=q('aF').files[0],fo=q('aFo').value.trim();if(!f)return alert('Adjunte el archivo.');if(!fo)return alert('Escriba el número de cotización.');
  this.disabled=true;var path='ingenieria/'+t.owner+'/cotizaciones/'+limpio(fo)+'__'+Date.now()+'__'+limpio(f.name);
  var u=await sb.storage.from('intranet').upload(path,f,{contentType:f.type||undefined});if(u.error){this.disabled=false;return err(u.error)}
  var mo=parseFloat(String(q('aMo').value).replace(/[^\d.]/g,''));
  var r=await sb.from('intra_cotizaciones').insert({folio:fo,cliente_id:t.cliente_id,descripcion:t.descripcion,monto:isNaN(mo)?null:mo,moneda:q('aMn').value,fecha:q('aFe').value||hoy(),archivo:path,estatus:'aceptada',fecha_respuesta:t.fecha_inicio,compartida:t.compartida,owner:t.owner,tiempo_entrega:AD&&AD.entrega||null,condiciones_pago:AD&&AD.pago||null,total_con_iva:AD&&AD.total||null,elaboro:AD&&AD.elaboro||null}).select().single();
  if(r.error){await sb.storage.from('intranet').remove([path]);this.disabled=false;return alert(/duplicate/i.test(r.error.message)?'Ya existe una cotización con el folio '+fo+'.':r.error.message)}
  await sb.from('intra_trabajos').update({cotizacion_id:r.data.id}).eq('id',t.id);
  if(AD&&AD.partidas&&AD.partidas.length)await sb.from('intra_cot_partidas').insert(AD.partidas.map(function(p,i){return{cotizacion_id:r.data.id,orden:i+1,cantidad:p.cant,descripcion:p.desc.slice(0,500),importe:p.imp}}));
  if(AD&&AD.materiales&&AD.materiales.length)await sb.from('intra_cot_materiales').insert(AD.materiales.map(function(m,i){return{cotizacion_id:r.data.id,orden:i+1,cantidad:m.cant,unidad:m.unidad,en_stock:m.stock,descripcion:m.desc.slice(0,500),precio:m.precio}}));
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
// ---------- tablero de Dirección ----------
async function datos(){
 var a=await Promise.all([
  todo(function(){return sb.from('intra_cotizaciones').select('id,folio,cliente_id,descripcion,monto,moneda,fecha,estatus,motivo_rechazo,detalle_rechazo,owner').order('id')}),
  todo(function(){return sb.from('intra_trabajos').select('*').order('id')}),
  todo(function(){return sb.from('intra_historial_ot').select('id,ot,estatus,fecha_ingreso,fecha_autorizacion,fecha_entrega,fecha_termino,owner').order('id')})]);
 return{C:a[0].data||[],T:a[1].data||[],H:a[2].data||[]};
}
function pct(a,b){return b?Math.round(a/b*100)+'%':'—'}
function kpis(L){return'<div class="kpis">'+L.map(function(k){return'<div class="kpi"><p>'+k[0]+'</p><h3>'+k[1]+'</h3><small>'+(k[2]||'&nbsp;')+'</small></div>'}).join('')+'</div>'}
function cotPorPeriodo(C,anio){ // columnas por mes (año) o por año (todos)
 var keys=[],lab={};
 if(anio==='todos'){var ys={};C.forEach(function(x){if(x.fecha)ys[anioDe(x.fecha)]=1});keys=Object.keys(ys).sort();keys.forEach(function(k){lab[k]=k})}
 else for(var m=1;m<=12;m++){var k=anio+'-'+(m<10?'0':'')+m;keys.push(k);lab[k]=MES3[m-1]}
 return keys.map(function(k){var s={aceptada:0,abierta:0,rechazada:0};
  C.forEach(function(x){if((anio==='todos'?anioDe(x.fecha):mesKey(x.fecha))===k)s[x.estatus]+=mn(x)});
  return{lab:lab[k],full:anio==='todos'?k:mesN(k),segs:[{v:s.aceptada,c:ST.aceptada,n:'Autorizado'},{v:s.abierta,c:ST.abierta,n:'Sin respuesta'},{v:s.rechazada,c:ST.rechazada,n:'No autorizado'}]}});
}
async function indicadores(){
 $('ibody').innerHTML='<div class="empty">Calculando…</div>';
 var D=await datos();
 var C=D.C.filter(function(x){return deIng(x)&&enAnio(x.fecha)});
 var Tall=D.T.filter(deIng),Hall=D.H.filter(deIng);
 var sum=function(L){return L.reduce(function(s,x){return s+mn(x)},0)};
 var ac=C.filter(function(x){return x.estatus==='aceptada'}),re=C.filter(function(x){return x.estatus==='rechazada'}),ab=C.filter(function(x){return x.estatus==='abierta'});
 var ter=Tall.filter(function(t){return t.estatus==='terminado'&&enAnio(t.terminado_en||t.fecha_entrega)});
 var conA=ter.filter(function(t){return t.a_tiempo!=null}),aT=conA.filter(function(t){return t.a_tiempo});
 var hTer=Hall.filter(function(h){return h.estatus==='terminado'&&enAnio(h.fecha_termino||h.fecha_entrega||h.fecha_ingreso)});
 var act=Tall.filter(function(t){return t.estatus!=='terminado'}),atr=act.filter(function(t){return t.fecha_entrega<hoy()});
 var per=ANIO==='todos'?'todos los años':ANIO, quienTxt=ING==='todos'?'':' · '+quien(ING);
 var h='<p class="dim" style="margin:-4px 0 14px">Periodo: <b style="color:var(--tx2)">'+per+'</b>'+esc(quienTxt)+'. Montos sin IVA. Pase el cursor sobre las barras para ver el detalle. <button class="btn sm" id="bPres" style="margin-left:8px">Generar presentación</button></p>'+
  kpis([['Cotizado',mxc(sum(C)),C.length+' cotizaciones'],['Autorizado',mxc(sum(ac)),ac.length+' cotizaciones'],['Tasa de autorización',pct(ac.length,ac.length+re.length),'de las ya contestadas'],
   ['Sin respuesta del cliente',mxc(sum(ab)),ab.length+' abiertas'],['OT terminadas',ter.length+hTer.length,conA.length?pct(aT.length,conA.length)+' a tiempo':''],['OT activas hoy',act.length,atr.length+' atrasadas']])+
  '<div class="charts">'+
   '<div class="ch"><h4>Monto cotizado por '+(ANIO==='todos'?'año':'mes')+'</h4><p class="dim">Según lo que contestó el cliente</p>'+chartV(cotPorPeriodo(C,ANIO),{fmt:mxc,tot:true,aria:'Monto cotizado'})+leyenda([['Autorizado',ST.aceptada],['Sin respuesta',ST.abierta],['No autorizado',ST.rechazada]])+'</div>'+
   '<div class="ch"><h4>OT por año, 2019 – hoy</h4><p class="dim">Trabajos con OT registrada (historial + actuales)</p>'+chartV(otPorAnio(Tall,Hall),{tot:true,aria:'OT por año'})+'</div>'+
   '<div class="ch"><h4>Entregas a tiempo vs. tarde</h4><p class="dim">OT terminadas '+(ANIO==='todos'?'por año':'por mes de '+ANIO)+'</p>'+chartV(entregas(ter),{tot:true,aria:'Entregas'})+leyenda([['A tiempo','#0aac23'],['Tarde','#dc3c3d']])+'</div>'+
   '<div class="ch"><h4>Motivos de no autorización</h4><p class="dim">'+re.length+' cotizaci'+(re.length===1?'ón':'ones')+' no autorizada'+(re.length===1?'':'s')+' en el periodo</p>'+chartH(cuenta(re,function(x){return x.motivo_rechazo||'Sin motivo'}),null,'#338ced')+'</div>'+
   '<div class="ch"><h4>Principales clientes</h4><p class="dim">Top 10 por monto autorizado</p>'+chartH(topCli(ac),mxc,'#338ced')+'</div>'+
   (A.esDir()&&ING==='todos'?'<div class="ch"><h4>Monto autorizado por ingeniero</h4><p class="dim">Cotizaciones autorizadas en el periodo</p>'+chartH(INGS.map(function(i){return{l:i.nombre,v:sum(ac.filter(function(x){return x.owner===i.user_id})),c:colorIng(i.user_id)}}).filter(function(r){return r.v>0}).sort(function(a,b){return b.v-a.v}),mxc)+'</div>':'')+
  '</div>';
 var Cprev=ANIO==='todos'?null:D.C.filter(function(x){return deIng(x)&&anioDe(x.fecha)===String(+ANIO-1)});
 var HH=hallazgos(C,Cprev,ter,act,D.C.filter(deIng));
 h=h.replace('<div class="charts">','<div class="sec"><h4>Lo que dice el análisis</h4><div class="hall">'+(HH.length?'<ul>'+HH.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul>':'<p class="dim">Sin datos suficientes.</p>')+'</div></div><div class="charts">');
 h+=seccionClientes(C,Cprev);
 if(A.esDir()&&ING==='todos')h+='<div class="sec"><h4>Comparativo por ingeniero</h4><div class="tbl"><table><tr><th>Ingeniero</th><th class="num">Cotizado</th><th class="num">Autorizado</th><th class="num">% autoriz.</th><th class="num">Sin respuesta</th><th class="num">OT terminadas</th><th class="num">% a tiempo</th><th class="num">OT activas</th><th class="num">Atrasadas</th></tr>'+
  INGS.filter(function(i){return D.C.some(function(x){return x.owner===i.user_id})||D.T.some(function(x){return x.owner===i.user_id})}).map(function(i){var u=i.user_id,f=function(x){return x.owner===u};var c=C.filter(f),a=c.filter(function(x){return x.estatus==='aceptada'}),r=c.filter(function(x){return x.estatus==='rechazada'}),o=c.filter(function(x){return x.estatus==='abierta'});
   var t=ter.filter(f),tc=t.filter(function(x){return x.a_tiempo!=null}),tv=act.filter(f);
   return'<tr class="ck" data-ing="'+u+'"><td><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:'+colorIng(u)+';margin-right:7px"></i><b>'+esc(i.nombre)+'</b></td><td class="num">'+mx(sum(c))+'</td><td class="num">'+mx(sum(a))+'</td><td class="num">'+pct(a.length,a.length+r.length)+'</td><td class="num">'+o.length+' · '+mxc(sum(o))+'</td><td class="num">'+(t.length+hTer.filter(f).length)+'</td><td class="num">'+pct(tc.filter(function(x){return x.a_tiempo}).length,tc.length)+'</td><td class="num">'+tv.length+'</td><td class="num">'+tv.filter(function(x){return x.fecha_entrega<hoy()}).length+'</td></tr>'}).join('')+
  '</table></div><p class="dim" style="margin-top:6px">Clic en un ingeniero para ver solo lo suyo.</p></div>';
 // ¿por qué se atrasan?
 h+='<div class="sec"><h4>Trabajos atrasados y por qué</h4><div class="tbl" id="tAtr"><div class="empty">Cargando…</div></div></div>';
 var viejas=D.C.filter(function(x){return deIng(x)&&x.estatus==='abierta'&&dias(x.fecha)>15}).sort(function(a,b){return(+b.monto||0)-(+a.monto||0)});
 h+='<div class="sec"><h4>Pedir respuesta al cliente · abiertas con más de 15 días</h4><p class="dim" style="margin:-6px 0 10px">'+viejas.length+' cotizaciones por '+mx(sum(viejas))+', ordenadas por monto. Todos los años.</p><div class="tbl"><table><tr><th>Folio</th><th>Cliente</th><th>Descripción</th><th class="num">Monto</th><th>Días</th><th>Ingeniero</th></tr>'+
  (viejas.slice(0,40).map(function(x){var d=dias(x.fecha);return'<tr class="ck" data-cot="'+x.id+'"><td><b>'+esc(x.folio)+'</b></td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+esc(x.descripcion)+'</td><td class="num">'+mx(x.monto,x.moneda)+'</td><td><span class="sem '+(d>30?'r':'a')+'"><i></i>'+d+'</span></td><td>'+esc(quien(x.owner))+'</td></tr>'}).join('')||'<tr><td colspan="6" class="dim">Ninguna.</td></tr>')+'</table></div>'+(viejas.length>40?'<p class="dim">Mostrando las 40 de mayor monto.</p>':'')+'</div>';
 h+='<div class="sec"><h4>Cotizaciones no autorizadas y su motivo</h4><div class="tbl"><table><tr><th>Folio</th><th>Cliente</th><th class="num">Monto</th><th>Motivo</th><th>Detalle</th><th>Ingeniero</th></tr>'+
  (re.slice().sort(function(a,b){return a.fecha<b.fecha?1:-1}).slice(0,40).map(function(x){return'<tr class="ck" data-cot="'+x.id+'"><td><b>'+esc(x.folio)+'</b></td><td>'+esc(cliN(x.cliente_id))+'</td><td class="num">'+mx(x.monto,x.moneda)+'</td><td>'+esc(x.motivo_rechazo||'—')+'</td><td class="dim">'+esc(x.detalle_rechazo||'')+'</td><td>'+esc(quien(x.owner))+'</td></tr>'}).join('')||'<tr><td colspan="6" class="dim">Ninguna en el periodo.</td></tr>')+'</table></div></div>';
 // por cliente
 var agr={};C.forEach(function(x){var k=cliN(x.cliente_id);var a=agr[k]=agr[k]||{n:0,ab:0,ac:0,re:0,mc:0,mg:0};a.n++;a.mc+=mn(x);if(x.estatus==='abierta')a.ab++;if(x.estatus==='aceptada'){a.ac++;a.mg+=mn(x)}if(x.estatus==='rechazada')a.re++});
 var ks=Object.keys(agr).sort(function(a,b){return agr[b].mc-agr[a].mc});
 h+='<div class="sec"><h4>Por cliente / planta</h4><div class="tbl"><table><tr><th>Cliente</th><th class="num">Cotizadas</th><th class="num">Abiertas</th><th class="num">Autorizadas</th><th class="num">No autorizadas</th><th class="num">% autoriz.</th><th class="num">Monto cotizado</th><th class="num">Monto autorizado</th></tr>'+
  (ks.slice(0,30).map(function(k){var a=agr[k];return'<tr><td>'+esc(k)+'</td><td class="num">'+a.n+'</td><td class="num">'+a.ab+'</td><td class="num">'+a.ac+'</td><td class="num">'+a.re+'</td><td class="num">'+pct(a.ac,a.ac+a.re)+'</td><td class="num">'+mx(a.mc)+'</td><td class="num">'+mx(a.mg)+'</td></tr>'}).join('')||'<tr><td colspan="8" class="dim">Sin datos.</td></tr>')+'</table></div>'+(ks.length>30?'<p class="dim">Mostrando los 30 clientes con más monto de '+ks.length+'.</p>':'')+'</div>';
 $('ibody').innerHTML=h;
 if($('bPres'))$('bPres').onclick=presentacion;
 $('ibody').onclick=function(e){var r=e.target.closest('[data-cot],[data-trab],[data-ing]');if(!r)return;
  if(r.dataset.ing){ING=r.dataset.ing;render(A);return}
  abrir(r.dataset.cot?'cot':'trab',+(r.dataset.cot||r.dataset.trab))};
 // motivos de atraso: pausa, último comentario o nota
 var ids=atr.map(function(t){return t.id}),ult={};
 if(ids.length){var cm=await sb.from('intra_comentarios').select('ref_id,texto,clase,creado').eq('tipo','trabajo').in('ref_id',ids).order('creado');(cm.data||[]).forEach(function(c){ult[c.ref_id]=c})}
 atr.sort(function(a,b){return a.fecha_entrega<b.fecha_entrega?-1:1});
 $('tAtr').innerHTML='<table><tr><th>OT</th><th>Cliente</th><th>Debía entregarse</th><th class="num">Días de atraso</th><th>¿Por qué?</th><th>Ingeniero</th></tr>'+
  (atr.map(function(t){var u=ult[t.id],pq=t.estatus==='pausado'?'En pausa: '+(t.motivo_pausa||''):u?u.texto:(t.notas||'');
   return'<tr class="ck" data-trab="'+t.id+'"><td><b>'+esc(t.ot)+'</b></td><td>'+esc(cliN(t.cliente_id))+'</td><td>'+fd(t.fecha_entrega)+'</td><td class="num"><span class="sem r"><i></i>'+dias(t.fecha_entrega)+'</span></td><td>'+(pq?esc(pq):'<span class="dim">Sin explicación registrada — pedirla al ingeniero</span>')+'</td><td>'+esc(quien(t.owner))+'</td></tr>'}).join('')||'<tr><td colspan="6" class="dim">Ningún trabajo atrasado.</td></tr>')+'</table>';
}
function otPorAnio(T,H){var y=new Date().getFullYear(),c={};for(var i=2019;i<=y;i++)c[i]=0;
 H.forEach(function(h){var k=+anioDe(h.fecha_ingreso||h.fecha_autorizacion||h.fecha_entrega);if(c[k]!=null)c[k]++});
 T.forEach(function(t){var k=+anioDe(t.fecha_ingreso||t.fecha_inicio);if(c[k]!=null)c[k]++});
 return Object.keys(c).map(function(k){return{lab:k,full:'Año '+k,segs:[{v:c[k],c:'#e76624',n:'OT'}]}});
}
function entregas(ter){var keys=[],lab={};
 if(ANIO==='todos'){var ys={};ter.forEach(function(t){ys[anioDe(t.terminado_en||t.fecha_entrega)]=1});keys=Object.keys(ys).sort();keys.forEach(function(k){lab[k]=k})}
 else for(var m=1;m<=12;m++){var k=ANIO+'-'+(m<10?'0':'')+m;keys.push(k);lab[k]=MES3[m-1]}
 return keys.map(function(k){var a=0,t=0;ter.forEach(function(x){var kk=ANIO==='todos'?anioDe(x.terminado_en||x.fecha_entrega):mesKey(x.terminado_en||x.fecha_entrega);if(kk===k&&x.a_tiempo!=null){if(x.a_tiempo)a++;else t++}});
  return{lab:lab[k],full:ANIO==='todos'?k:mesN(k),segs:[{v:a,c:'#0aac23',n:'A tiempo'},{v:t,c:'#dc3c3d',n:'Tarde'}]}});
}
function cuenta(L,fk){var c={};L.forEach(function(x){var k=fk(x);c[k]=(c[k]||0)+1});return Object.keys(c).map(function(k){return{l:k,v:c[k]}}).sort(function(a,b){return b.v-a.v})}
function topCli(L){var c={};L.forEach(function(x){var k=cliN(x.cliente_id);c[k]=(c[k]||0)+mn(x)});return Object.keys(c).map(function(k){return{l:k,v:c[k]}}).sort(function(a,b){return b.v-a.v}).slice(0,10)}

// ---------- análisis automático: clientes, hallazgos y presentaciones ----------
function statsClientes(C){
 var m={};C.forEach(function(x){var k=x.cliente_id;var a=m[k]=m[k]||{id:k,n:0,ac:0,re:0,ab:0,mc:0,ma:0,mr:0,dr:[],mot:{}};
  a.n++;a.mc+=mn(x);
  if(x.estatus==='aceptada'){a.ac++;a.ma+=mn(x)}
  if(x.estatus==='rechazada'){a.re++;a.mr+=mn(x);var mo=x.motivo_rechazo||'Sin motivo';a.mot[mo]=(a.mot[mo]||0)+1}
  if(x.estatus==='abierta')a.ab++;
  if(x.fecha_respuesta&&x.fecha&&x.fecha_respuesta>=x.fecha)a.dr.push(dias(x.fecha,x.fecha_respuesta))});
 return Object.keys(m).map(function(k){var a=m[k];a.nom=cliN(a.id);a.cont=a.ac+a.re;a.tasa=a.cont?a.ac/a.cont:null;
  a.resp=a.dr.length?Math.round(a.dr.reduce(function(s,v){return s+v},0)/a.dr.length):null;
  a.motP=Object.keys(a.mot).sort(function(x,y){return a.mot[y]-a.mot[x]})[0]||'';return a});
}
function segmentos(S,Cprev){
 var poco=S.filter(function(a){return(a.n>=4&&a.cont>=3&&a.tasa<=0.3)||(a.n>=5&&a.ac===0)}).sort(function(a,b){return b.n-a.n});
 var buenos=S.filter(function(a){return a.cont>=4}).sort(function(a,b){return b.tasa-a.tasa||b.n-a.n}).slice(0,8);
 var mas=S.slice().sort(function(a,b){return b.n-a.n}).slice(0,10);
 var dejaron=[];
 if(Cprev){var P=statsClientes(Cprev),act={};S.forEach(function(a){act[a.id]=1});dejaron=P.filter(function(a){return a.n>=3&&!act[a.id]}).sort(function(a,b){return b.ma-a.ma}).slice(0,8)}
 return{poco:poco,buenos:buenos,mas:mas,dejaron:dejaron};
}
function tablaCli(L,cols){
 if(!L.length)return'<div class="dim" style="padding:12px">Ninguno con los criterios.</div>';
 var def={n:['Cotizaciones',function(a){return a.n},1],tasa:['% autoriz.',function(a){return a.tasa==null?'—':Math.round(a.tasa*100)+'%'},1],ma:['Autorizado',function(a){return mxc(a.ma)},1],
  mc:['Cotizado',function(a){return mxc(a.mc)},1],cont:['Contestadas',function(a){return a.cont},1],ab:['Sin respuesta',function(a){return a.ab},1],motP:['Motivo principal',function(a){return esc(a.motP)},0],resp:['Días en responder',function(a){return a.resp==null?'—':a.resp},1]};
 return'<table><tr><th>Cliente</th>'+cols.map(function(c){return'<th'+(def[c][2]?' class="num"':'')+'>'+def[c][0]+'</th>'}).join('')+'</tr>'+
  L.map(function(a){return'<tr><td>'+esc(a.nom)+'</td>'+cols.map(function(c){return'<td'+(def[c][2]?' class="num"':'')+'>'+def[c][1](a)+'</td>'}).join('')+'</tr>'}).join('')+'</table>';
}
function pctN(a,b){return b?Math.round(a/b*100):null}
// Hallazgos en texto, calculados de los datos
function hallazgos(C,Cprev,Tter,Tact,Ctodas){
 var H=[],sum=function(L){return L.reduce(function(s,x){return s+mn(x)},0)};
 var ac=C.filter(function(x){return x.estatus==='aceptada'}),re=C.filter(function(x){return x.estatus==='rechazada'});
 var t=pctN(ac.length,ac.length+re.length);
 if(t!=null){var s='Se autorizó el <b>'+t+'%</b> de las cotizaciones ya contestadas ('+ac.length+' de '+(ac.length+re.length)+')';
  if(Cprev&&Cprev.length){var a2=Cprev.filter(function(x){return x.estatus==='aceptada'}).length,r2=Cprev.filter(function(x){return x.estatus==='rechazada'}).length,t2=pctN(a2,a2+r2);
   if(t2!=null)s+=', contra <b>'+t2+'%</b> del periodo anterior'}H.push(s+'.')}
 var S=statsClientes(ac),tot=sum(ac);
 if(tot&&S.length>=3){S.sort(function(a,b){return b.ma-a.ma});var top=S.slice(0,3),p=pctN(top.reduce(function(s,a){return s+a.ma},0),tot);
  H.push('Los 3 principales clientes (<b>'+top.map(function(a){return esc(a.nom)}).join(', ')+'</b>) concentran el <b>'+p+'%</b> del monto autorizado.'+(p>=60?' Conviene diversificar la cartera.':''))}
 var ab=(Ctodas||C).filter(function(x){return x.estatus==='abierta'}),ab30=ab.filter(function(x){return dias(x.fecha)>30});
 if(ab.length)H.push('Hay <b>'+mx(sum(ab))+'</b> en '+ab.length+' cotizaciones sin respuesta del cliente; <b>'+ab30.length+'</b> llevan más de 30 días ('+mx(sum(ab30))+').');
 if(re.length){var M={};re.forEach(function(x){var k=x.motivo_rechazo||'Sin motivo';M[k]=(M[k]||0)+1});var k=Object.keys(M).sort(function(a,b){return M[b]-M[a]})[0];
  H.push('Motivo principal de no autorización: <b>'+esc(k)+'</b> ('+pctN(M[k],re.length)+'% de los casos).'+(k==='Por definir'?' Falta registrar el motivo real en varias.':''))}
 var mA=ac.filter(function(x){return x.monto>0}),mR=re.filter(function(x){return x.monto>0});
 if(mA.length>=5&&mR.length>=5){var med=function(L){var v=L.map(function(x){return mn(x)}).sort(function(a,b){return a-b});return v[Math.floor(v.length/2)]};
  var d=Math.round((med(mR)/med(mA)-1)*100);if(Math.abs(d)>=15)H.push('Las cotizaciones no autorizadas son en mediana <b>'+Math.abs(d)+'% '+(d>0?'más altas':'más bajas')+'</b> que las autorizadas ('+mx(med(mR))+' vs '+mx(med(mA))+').')}
 var seg=segmentos(statsClientes(C),Cprev);
 if(seg.poco.length)H.push('Clientes que cotizan seguido y autorizan poco: <b>'+seg.poco.slice(0,3).map(function(a){return esc(a.nom)+' ('+a.n+' cotizaciones, '+(a.tasa==null?'0':Math.round(a.tasa*100))+'%)'}).join('; ')+'</b>. Revisar precio o si solo comparan.');
 if(seg.dejaron.length)H.push('Clientes que cotizaban y en este periodo no han pedido: <b>'+seg.dejaron.slice(0,3).map(function(a){return esc(a.nom)}).join(', ')+'</b>. Vale la pena visitarlos.');
 if(Tter){var c=Tter.filter(function(x){return x.a_tiempo!=null}),a=c.filter(function(x){return x.a_tiempo}).length;if(c.length)H.push('Se entregó a tiempo el <b>'+pctN(a,c.length)+'%</b> de las OT terminadas ('+a+' de '+c.length+').')}
 if(Tact){var at=Tact.filter(function(x){return x.fecha_entrega<hoy()}).sort(function(a,b){return a.fecha_entrega<b.fecha_entrega?-1:1});
  if(at.length)H.push('<b>'+at.length+'</b> OT activas están atrasadas; la más antigua es la OT '+esc(at[0].ot)+' con <b>'+dias(at[0].fecha_entrega)+' días</b> de atraso.')}
 return H;
}
function seccionClientes(C,Cprev){
 var S=statsClientes(C),g=segmentos(S,Cprev);
 return'<div class="sec"><h4>Análisis de clientes</h4><div class="charts">'+
  '<div class="ch"><h4>Clientes con más cotizaciones</h4><p class="dim">Y qué porcentaje autorizan</p><div class="tbl" style="border:0">'+tablaCli(g.mas,['n','tasa','ma'])+'</div></div>'+
  '<div class="ch"><h4>Cotizan seguido y autorizan poco</h4><p class="dim">4+ cotizaciones y 30% o menos autorizado, o 5+ sin ninguna autorizada</p><div class="tbl" style="border:0">'+tablaCli(g.poco,['n','cont','tasa','motP'])+'</div></div>'+
  '<div class="ch"><h4>Mayor tasa de autorización</h4><p class="dim">Con al menos 4 cotizaciones contestadas</p><div class="tbl" style="border:0">'+tablaCli(g.buenos,['cont','tasa','ma'])+'</div></div>'+
  (Cprev?'<div class="ch"><h4>Dejaron de cotizar</h4><p class="dim">Cotizaron 3+ veces el periodo anterior y ninguna en este</p><div class="tbl" style="border:0">'+tablaCli(g.dejaron,['n','ma'])+'</div></div>':'')+
 '</div></div>';
}
// ---------- presentaciones ----------
function rangoDe(k){var h=hoy(),y=h.slice(0,4),d=new Date(h+'T12:00:00');
 if(k==='ytd')return{d:y+'-01-01',h:h,t:'Año '+y+' al '+fd(h)};
 if(k==='mes')return{d:h.slice(0,8)+'01',h:h,t:MESES[+h.slice(5,7)-1]+' '+y+' al '+fd(h)};
 if(k==='sem'){var w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return{d:d.toISOString().slice(0,10),h:h,t:'Semana del '+fd(d.toISOString().slice(0,10))+' al '+fd(h)}}
 if(k==='u30'){d.setDate(d.getDate()-29);return{d:d.toISOString().slice(0,10),h:h,t:'Últimos 30 días al '+fd(h)}}
 if(k==='todo')return{d:'1900-01-01',h:h,t:'Todo el historial al '+fd(h)};
 return{d:k+'-01-01',h:k+'-12-31',t:'Año '+k};
}
function rangoPrevio(r){var a=new Date(r.d+'T12:00:00'),b=new Date(r.h+'T12:00:00'),n=Math.round((b-a)/864e5)+1;if(n>3000)return null;
 var pb=new Date(a);pb.setDate(pb.getDate()-1);var pa=new Date(pb);pa.setDate(pa.getDate()-n+1);
 if(n>=360){pa=new Date(a);pa.setFullYear(pa.getFullYear()-1);pb=new Date(b);pb.setFullYear(pb.getFullYear()-1)}
 return{d:pa.toISOString().slice(0,10),h:pb.toISOString().slice(0,10)}}
function enR(f,r){return!!f&&f>=r.d&&f<=r.h}
function cubetas(r,L,fk,segf){
 var n=Math.round((new Date(r.h)-new Date(r.d))/864e5)+1,keys=[],lab={},kf;
 if(n<=31){kf=function(f){return f};for(var d=new Date(r.d+'T12:00:00');d.toISOString().slice(0,10)<=r.h;d.setDate(d.getDate()+1)){var k=d.toISOString().slice(0,10);keys.push(k);lab[k]=k.slice(8)}}
 else if(n<=400){kf=mesKey;var d2=new Date(r.d.slice(0,7)+'-01T12:00:00');while(d2.toISOString().slice(0,7)<=r.h.slice(0,7)){var k2=d2.toISOString().slice(0,7);keys.push(k2);lab[k2]=MES3[+k2.slice(5)-1];d2.setMonth(d2.getMonth()+1)}}
 else{kf=anioDe;var ys={};L.forEach(function(x){var f=fk(x);if(f)ys[anioDe(f)]=1});keys=Object.keys(ys).sort();keys.forEach(function(k){lab[k]=k})}
 return keys.map(function(k){return{lab:lab[k],full:k.length===7?mesN(k):k,segs:segf(L.filter(function(x){return kf(fk(x)||'')===k}))}});
}
async function presentacion(){
 var y=new Date().getFullYear();
 var o=modal('<div class="mono">Dirección</div><h3>Generar presentación</h3>'+
  '<label>¿De qué?</label><select class="inp" id="pA"><option value="ing">Ingeniería · todo el departamento</option><option value="cada">Ingeniería · una sección por cada ingeniero</option>'+INGS.map(function(i){return'<option value="'+i.user_id+'">Ingeniería · '+esc(i.nombre)+'</option>'}).join('')+'</select>'+
  '<label>Periodo</label><select class="inp" id="pP"><option value="ytd">Año en curso, al día de hoy</option><option value="mes">Este mes</option><option value="sem">Esta semana</option><option value="u30">Últimos 30 días</option><option value="'+(y-1)+'">Año '+(y-1)+' completo</option><option value="todo">Todo el historial</option></select>'+
  '<p class="dim" style="margin-top:10px">Se arma con los datos de este momento. Después puede imprimirla o guardarla como PDF. Cuando estén los demás departamentos aparecerán aquí.</p>'+
  '<div class="acts"><button class="btn ghost" id="pX">Cancelar</button><button class="btn" id="pOk">Generar</button></div>');
 var q=function(i){return o.querySelector('#'+i)};q('pX').onclick=function(){o.remove()};
 q('pOk').onclick=async function(){this.disabled=true;this.textContent='Armando…';var al=q('pA').value,r=rangoDe(q('pP').value);o.remove();await armarPres(al,r)};
}
async function armarPres(al,r){
 var D=await datos(),rp=rangoPrevio(r),now=new Date();
 var cm=await todo(function(){return sb.from('intra_comentarios').select('ref_id,texto,clase,creado').eq('tipo','trabajo').order('creado')});var ult={};(cm.data||[]).forEach(function(c){ult[c.ref_id]=c});
 var personas=al==='ing'?[null]:al==='cada'?[null].concat(INGS.map(function(i){return i.user_id})):[al];
 var html='';
 personas=personas.filter(function(u){return!u||D.C.some(function(x){return x.owner===u})||D.T.some(function(x){return x.owner===u})});
 personas.forEach(function(u,ix){
  var f=function(x){return!u||x.owner===u},nom=u?quien(u):'Ingeniería · todo el departamento';
  var C=D.C.filter(function(x){return f(x)&&enR(x.fecha,r)}),Cp=rp?D.C.filter(function(x){return f(x)&&enR(x.fecha,rp)}):null,Ct=D.C.filter(f);
  var Tt=D.T.filter(function(t){return f(t)&&t.estatus==='terminado'&&enR(t.terminado_en||t.fecha_entrega,r)}),Ta=D.T.filter(function(t){return f(t)&&t.estatus!=='terminado'});
  var sum=function(L){return L.reduce(function(s,x){return s+mn(x)},0)};
  var ac=C.filter(function(x){return x.estatus==='aceptada'}),re=C.filter(function(x){return x.estatus==='rechazada'}),ab=Ct.filter(function(x){return x.estatus==='abierta'});
  var atr=Ta.filter(function(t){return t.fecha_entrega<hoy()}).sort(function(a,b){return a.fecha_entrega<b.fecha_entrega?-1:1});
  var cA=Tt.filter(function(x){return x.a_tiempo!=null});
  var H=hallazgos(C,Cp,Tt,Ta,Ct),S=statsClientes(C),g=segmentos(S,Cp);
  var sl=function(t,b,n){return'<section class="slide"><div class="sh"><span>'+esc(t)+'</span><small>'+esc(nom)+' · '+esc(r.t)+'</small></div><div class="sb">'+b+'</div><div class="sf">Capricornio · Oleohidráulica Especializada de Irapuato · Confidencial · '+n+'</div></section>'};
  var n=0,nx=function(){return++n};
  html+='<section class="slide portada"><div><div class="mono">Reporte de Dirección</div><h1>'+esc(nom)+'</h1><p>'+esc(r.t)+'</p><p class="dim">Generado el '+now.toLocaleString('es-MX',{dateStyle:'long',timeStyle:'short'})+'</p></div><div class="sf">Capricornio · Oleohidráulica Especializada de Irapuato · Confidencial</div></section>';
  html+=sl('Resumen ejecutivo',kpis([['Cotizado',mxc(sum(C)),C.length+' cotizaciones'],['Autorizado',mxc(sum(ac)),ac.length+' cotizaciones'],['Tasa de autorización',pct(ac.length,ac.length+re.length),'de las contestadas'],
   ['Sin respuesta (hoy)',mxc(sum(ab)),ab.length+' cotizaciones'],['OT terminadas',Tt.length,cA.length?pct(cA.filter(function(x){return x.a_tiempo}).length,cA.length)+' a tiempo':''],['OT activas (hoy)',Ta.length,atr.length+' atrasadas']])+
   '<div class="hall">'+(H.length?'<ul>'+H.map(function(h){return'<li>'+h+'</li>'}).join('')+'</ul>':'<p class="dim">Sin datos suficientes en el periodo.</p>')+'</div>',nx());
  html+=sl('Cotizaciones',
   '<div class="two2"><div class="ch"><h4>Monto cotizado y respuesta del cliente</h4>'+chartV(cubetas(r,C,function(x){return x.fecha},function(L){var s={a:0,b:0,c:0};L.forEach(function(x){s[x.estatus==='aceptada'?'a':x.estatus==='abierta'?'b':'c']+=mn(x)});return[{v:s.a,c:ST.aceptada,n:'Autorizado'},{v:s.b,c:ST.abierta,n:'Sin respuesta'},{v:s.c,c:ST.rechazada,n:'No autorizado'}]}),{fmt:mxc,tot:true,H:360})+leyenda([['Autorizado',ST.aceptada],['Sin respuesta',ST.abierta],['No autorizado',ST.rechazada]])+'</div>'+
   '<div class="ch"><h4>Motivos de no autorización</h4>'+chartH(cuenta(re,function(x){return x.motivo_rechazo||'Sin motivo'}),null,'#257de0')+'</div></div>',nx());
  html+=sl('Clientes',
   '<div class="two2"><div class="ch"><h4>Principales clientes por monto autorizado</h4>'+chartH(topCli(ac),mxc,'#257de0')+'</div>'+
   '<div class="ch"><h4>Cotizan seguido y autorizan poco</h4><div class="tbl" style="border:0">'+tablaCli(g.poco.slice(0,8),['n','tasa','motP'])+'</div></div></div>',nx());
  html+=sl('Clientes · comportamiento',
   '<div class="two2"><div class="ch"><h4>Clientes con más cotizaciones</h4><div class="tbl" style="border:0">'+tablaCli(g.mas.slice(0,8),['n','tasa','ma'])+'</div></div>'+
   '<div class="ch"><h4>'+(g.dejaron.length?'Dejaron de cotizar vs. periodo anterior':'Mayor tasa de autorización')+'</h4><div class="tbl" style="border:0">'+(g.dejaron.length?tablaCli(g.dejaron,['n','ma']):tablaCli(g.buenos,['cont','tasa','ma']))+'</div></div></div>',nx());
  if(!u){var I=INGS.map(function(i){var w=function(x){return x.owner===i.user_id};var c=C.filter(w),a=c.filter(function(x){return x.estatus==='aceptada'}),rr=c.filter(function(x){return x.estatus==='rechazada'}),t=Tt.filter(w),tc=t.filter(function(x){return x.a_tiempo!=null}),ta=Ta.filter(w);
    return{i:i,c:c,a:a,rr:rr,t:t,tc:tc,ta:ta}}).filter(function(z){return z.c.length||z.ta.length||z.t.length});
   html+=sl('Desempeño por ingeniero','<div class="two2"><div class="ch"><h4>Monto autorizado</h4>'+chartH(I.map(function(z){return{l:z.i.nombre,v:sum(z.a),c:colorIng(z.i.user_id)}}).sort(function(a,b){return b.v-a.v}),mxc)+'</div>'+
    '<div class="ch"><h4>Comparativo</h4><div class="tbl" style="border:0"><table><tr><th>Ingeniero</th><th class="num">Cotiz.</th><th class="num">% autoriz.</th><th class="num">OT term.</th><th class="num">% a tiempo</th><th class="num">Atrasadas</th></tr>'+
    I.map(function(z){return'<tr><td>'+esc(z.i.nombre)+'</td><td class="num">'+z.c.length+'</td><td class="num">'+pct(z.a.length,z.a.length+z.rr.length)+'</td><td class="num">'+z.t.length+'</td><td class="num">'+pct(z.tc.filter(function(x){return x.a_tiempo}).length,z.tc.length)+'</td><td class="num">'+z.ta.filter(function(x){return x.fecha_entrega<hoy()}).length+'</td></tr>'}).join('')+'</table></div></div></div>',nx())}
  html+=sl('Entregas',
   '<div class="two2"><div class="ch"><h4>OT terminadas: a tiempo vs. tarde</h4>'+chartV(cubetas(r,Tt,function(t){return t.terminado_en||t.fecha_entrega},function(L){var a=0,b=0;L.forEach(function(x){if(x.a_tiempo===true)a++;else if(x.a_tiempo===false)b++});return[{v:a,c:'#0aac23',n:'A tiempo'},{v:b,c:'#dc3c3d',n:'Tarde'}]}),{tot:true,H:360})+leyenda([['A tiempo','#0aac23'],['Tarde','#dc3c3d']])+'</div>'+
   '<div class="ch"><h4>OT atrasadas hoy y por qué</h4><div class="tbl" style="border:0"><table><tr><th>OT</th><th>Cliente</th><th class="num">Días</th><th>¿Por qué?</th></tr>'+
   (atr.slice(0,9).map(function(t){var w=ult[t.id],pq=t.estatus==='pausado'?'En pausa: '+(t.motivo_pausa||''):w?w.texto:(t.notas||'');return'<tr><td>'+esc(t.ot)+'</td><td>'+esc(cliN(t.cliente_id))+'</td><td class="num">'+dias(t.fecha_entrega)+'</td><td>'+(pq?esc(pq.slice(0,90)):'<span class="dim">Sin explicación</span>')+'</td></tr>'}).join('')||'<tr><td colspan="4" class="dim">Ninguna.</td></tr>')+'</table></div>'+(atr.length>9?'<p class="dim">y '+(atr.length-9)+' más</p>':'')+'</div></div>',nx());
  var seg=ab.slice().sort(function(a,b){return(+b.monto||0)-(+a.monto||0)}).slice(0,10);
  html+=sl('Seguimiento: cotizaciones sin respuesta','<div class="tbl"><table><tr><th>Folio</th><th>Cliente</th><th>Descripción</th><th class="num">Monto</th><th class="num">Días</th>'+(u?'':'<th>Ingeniero</th>')+'</tr>'+
   (seg.map(function(x){return'<tr><td>'+esc(x.folio)+'</td><td>'+esc(cliN(x.cliente_id))+'</td><td>'+esc((x.descripcion||'').slice(0,60))+'</td><td class="num">'+mx(x.monto,x.moneda)+'</td><td class="num">'+dias(x.fecha)+'</td>'+(u?'':'<td>'+esc(quien(x.owner))+'</td>')+'</tr>'}).join('')||'<tr><td colspan="6" class="dim">Ninguna.</td></tr>')+'</table></div><p class="dim" style="margin-top:8px">Las 10 de mayor monto. Total sin respuesta: '+mx(sum(ab))+' en '+ab.length+' cotizaciones.</p>',nx());
 });
 var w=document.createElement('div');w.id='pres';
 w.innerHTML='<div class="pbar"><b>Presentación</b><span style="flex:1"></span><button class="btn sm" id="prP">Imprimir / guardar PDF</button><button class="btn ghost sm" id="prX">Cerrar</button></div><div class="pdeck">'+html+'</div>';
 document.body.appendChild(w);document.body.classList.add('con-pres');
 w.querySelector('#prX').onclick=function(){w.remove();document.body.classList.remove('con-pres')};
 w.querySelector('#prP').onclick=function(){window.print()};
 A.log('presentacion',al+' · '+r.t);
}

// Resumen para la portada de Dirección
async function mini(api,el){
 A=api;sb=api.sb;$=api.$;esc=api.esc;
 el.innerHTML='<div class="empty">Cargando resumen de Ingeniería…</div>';
 await cargaClientes();await cargaTC();
 if(!INGS.length){var cr=await sb.rpc('intra_companeros');INGS=(cr.data||[]).filter(function(x){return x.departamento==='ingenieria'&&x.user_id}).sort(function(a,b){return a.nombre<b.nombre?-1:1})}
 var D=await datos(),y=String(new Date().getFullYear());
 var C=D.C.filter(function(x){return anioDe(x.fecha)===y}),sum=function(L){return L.reduce(function(s,x){return s+mn(x)},0)};
 var ac=C.filter(function(x){return x.estatus==='aceptada'}),re=C.filter(function(x){return x.estatus==='rechazada'}),ab=D.C.filter(function(x){return x.estatus==='abierta'});
 var act=D.T.filter(function(t){return t.estatus!=='terminado'}),atr=act.filter(function(t){return t.fecha_entrega<hoy()});
 var cols=[];for(var m=1;m<=12;m++){var k=y+'-'+(m<10?'0':'')+m,s=0,g=0;C.forEach(function(x){if(mesKey(x.fecha)===k){s+=mn(x);if(x.estatus==='aceptada')g+=mn(x)}});
  cols.push({lab:MES3[m-1],full:mesN(k),segs:[{v:g,c:ST.aceptada,n:'Autorizado'},{v:s-g,c:'#3A3F47',n:'Cotizado sin autorizar'}]})}
 el.innerHTML=kpis([['Cotizado '+y,mxc(sum(C)),C.length+' cotizaciones'],['Autorizado '+y,mxc(sum(ac)),'Tasa de autorización '+pct(ac.length,ac.length+re.length)],['Sin respuesta del cliente',mxc(sum(ab)),ab.length+' abiertas (todos los años)'],['OT activas',act.length,atr.length+' atrasadas']])+
  '<div class="charts"><div class="ch"><h4>Ingeniería · cotizado y autorizado por mes, '+y+'</h4><p class="dim">Pase el cursor para ver montos</p>'+chartV(cols,{fmt:mxc,tot:true,aria:'Cotizado y autorizado'})+leyenda([['Autorizado',ST.aceptada],['Cotizado sin autorizar','#3A3F47']])+'</div>'+
  '<div class="ch"><h4>Monto autorizado por ingeniero, '+y+'</h4><p class="dim">Cotizaciones autorizadas</p>'+chartH(INGS.map(function(i){return{l:i.nombre,v:sum(ac.filter(function(x){return x.owner===i.user_id})),c:colorIng(i.user_id)}}).filter(function(r){return r.v>0}).sort(function(a,b){return b.v-a.v}),mxc)+'</div></div>'+
  '<button class="btn ghost sm" id="mVer">Ver indicadores completos de Ingeniería →</button> <button class="btn sm" id="mPres">Generar presentación</button>';
 el.querySelector('#mPres').onclick=presentacion;
 el.querySelector('#mVer').onclick=function(){TAB='ind';ANIO=y;ING='todos';var n=document.querySelector('.nav[data-a="ingenieria"]');if(n)n.click()};
}

var _pendPrev=0;if(window.OFF)OFF.escucha(function(e){if(_pendPrev>0&&e.pendientes===0&&!e.enviando&&A&&document.getElementById('ibody'))render(A);_pendPrev=e.pendientes});
async function prepara(api){A=api;sb=api.sb;$=api.$;esc=api.esc;await cargaClientes();await cargaTC();if(!INGS.length){var cr=await sb.rpc('intra_companeros');INGS=(cr.data||[]).filter(function(x){return x.departamento==='ingenieria'&&x.user_id}).sort(function(a,b){return a.nombre<b.nombre?-1:1})}}
window.INGE={render:render,mini:mini,irA:function(t){TAB=t},presentar:async function(api){await prepara(api);presentacion()}};
})();
