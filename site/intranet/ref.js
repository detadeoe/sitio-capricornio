/* Portal interno · Refacciones: inventario, ventas, movimientos, cotizaciones a Oleohidráulica y control de márgenes */
(function(){
'use strict';
var css=document.createElement('style');css.textContent=
'.rf-pos{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:16px}@media(max-width:900px){.rf-pos{grid-template-columns:1fr}}'+
'.rf-box{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px;min-width:0}'+
'.rf-box h4{margin:0 0 10px;font-size:.95rem}'+
'.rf-res{max-height:420px;overflow:auto;margin-top:10px}'+
'.rf-it{display:flex;gap:10px;align-items:center;padding:9px 6px;border-bottom:1px solid var(--line);cursor:pointer}.rf-it:hover{background:rgba(255,255,255,.03)}'+
'.rf-it .c{font-weight:700;min-width:84px;font-size:.84rem}.rf-it .d{flex:1;font-size:.86rem;color:var(--tx2)}.rf-it .e{font-size:.78rem;color:var(--tx3);white-space:nowrap}'+
'.rf-cart td .inp{padding:6px 8px;width:86px;text-align:right}'+
'.rf-tot{display:flex;justify-content:space-between;align-items:baseline;margin-top:12px;font-size:1.05rem}.rf-tot b{font-size:1.6rem;font-variant-numeric:tabular-nums}'+
'.rf-pp td{padding:6px 6px}.rf-pp .inp{padding:6px 8px;width:100%}.rf-pp td.n .inp{text-align:right}'+
'.mdl.wide{max-width:1100px}'+
'.rf-al{font-size:.84rem;color:var(--tx2);border-top:1px solid var(--line);padding:8px 0}.rf-al b{color:var(--tx)}'+
'.rf-neg{color:#FCA5A5}.rf-pos2{color:#86EFAC}'+
'.rf-semx{display:inline-flex;gap:4px}.rf-semx span{font-size:.72rem;padding:2px 7px;border-radius:999px;font-weight:700}'+
'.rf-dona{display:flex;gap:16px;align-items:center;flex-wrap:wrap}.rf-dona svg{flex:0 0 160px}.rf-dona .t1{fill:var(--tx);font:800 18px Inter Tight,sans-serif}.rf-dona .t2{fill:var(--tx3);font:600 11px Inter Tight,sans-serif}'+
'.rf-dona .lg{flex:1;min-width:200px;font-size:.82rem}.rf-dona .lg div{display:flex;gap:8px;align-items:center;padding:4px 0;border-bottom:1px solid var(--line)}.rf-dona .lg i{width:10px;height:10px;border-radius:3px;flex:0 0 10px}.rf-dona .lg span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--tx2)}.rf-dona .lg small{color:var(--tx3);width:34px;text-align:right}'+
'.rf-bar{display:flex;align-items:flex-end;gap:3px;height:190px;overflow-x:auto;padding-top:18px}.rf-bar .b{flex:1 0 22px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;min-width:22px}.rf-bar .b i{display:block;width:70%;max-width:34px;background:#F97316;border-radius:4px 4px 0 0}.rf-bar .b span{font-size:.62rem;color:var(--tx3);white-space:nowrap;margin-bottom:2px}.rf-bar .b small{font-size:.62rem;color:var(--tx3);margin-top:4px;white-space:nowrap}'+
'.rf-mini{height:5px;background:rgba(255,255,255,.06);border-radius:3px;margin-top:5px}.rf-mini i{display:block;height:100%;background:#F97316;border-radius:3px}'+
'.rf-vv{background:var(--card);border:1px solid var(--line);border-radius:12px;margin-bottom:8px}.rf-vv .h{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;padding:11px 14px;cursor:pointer;font-size:.86rem}.rf-vv .h .cl{flex:1;min-width:140px;color:var(--tx2)}.rf-vv .d{padding:0 8px 8px}.rf-vv.nuevo{border-color:rgba(249,115,22,.6);box-shadow:0 0 0 1px rgba(249,115,22,.3)}.rf-vv.canc{opacity:.6}.hide{display:none!important}'+
'.charts{grid-template-columns:repeat(auto-fit,minmax(min(340px,100%),1fr))!important}'+
'@media(max-width:640px){.two{grid-template-columns:1fr!important}.ov{padding:10px 6px!important}.mdl{padding:18px 14px!important;border-radius:16px!important}.tabs{flex-wrap:nowrap!important;overflow-x:auto;-webkit-overflow-scrolling:touch}.tabs .tab{white-space:nowrap}.kpis{grid-template-columns:1fr 1fr!important}.kpi h3{font-size:1.25rem}.fbar{gap:6px}.rf-dona svg{margin:0 auto}.acts{flex-wrap:wrap}.acts .btn{flex:1}.top h2{font-size:1.9rem}}'+
'.iva{display:block;font-size:.72em;line-height:1.25;color:var(--tx3);font-weight:500;white-space:nowrap}.kpi .iva{font-size:.5em;margin-top:2px}.rf-tot .iva{font-size:.55em;text-align:right}.sem .iva,.st .iva,.rf-semx .iva{display:inline;margin-left:4px}'+
'.rf-per{gap:10px}.rf-modos{display:flex;gap:6px}.rf-nav{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.rf-lab{position:relative;cursor:pointer;font-weight:700;padding:7px 12px;border:1px solid var(--line2);border-radius:10px;min-width:190px;text-align:center}.rf-lab input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer}'+
'.rf-sub{display:flex;gap:6px;flex-wrap:wrap;margin:-8px 0 16px}.rf-sub span{padding:7px 14px;border-radius:999px;border:1px solid var(--line);cursor:pointer;font-size:.85rem;color:var(--tx2);font-weight:600}.rf-sub span.on{background:var(--or);color:#fff;border-color:transparent}'+
'.rf-kc a.kpi{text-decoration:none;color:inherit;cursor:pointer}.rf-kc .rf-kr h3{color:#F87171}.rf-sec{margin-bottom:14px;scroll-margin-top:16px}'+
'.rf-hrs{display:flex;align-items:flex-end;gap:2px;height:28px}.rf-hrs i{display:block;width:6px;background:var(--or);border-radius:2px 2px 0 0}.rf-hrs2{display:flex;justify-content:space-between;font-size:.6rem;color:var(--tx3);width:136px}'+
'.in-h{font-family:Archivo,sans-serif;font-weight:800;text-transform:uppercase;letter-spacing:.02em;font-size:.95rem;margin:22px 0 10px}.in-h .dim{text-transform:none;font-family:inherit;font-weight:500;letter-spacing:0}.in-h:first-child{margin-top:4px}'+'.in-at{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:10px}'+'.in-a,.in-kp{font:inherit;color:inherit;text-align:left;background:var(--card);border:1px solid var(--line);border-radius:14px;cursor:pointer;transition:border-color .15s,transform .15s;min-width:0}.in-a:hover,.in-kp:hover{border-color:var(--or);transform:translateY(-1px)}'+'.in-a{display:flex;gap:14px;align-items:center;padding:14px 16px;border-left:4px solid #64748B}.in-a b{font-size:1.7rem;font-weight:800;font-variant-numeric:tabular-nums;min-width:48px;text-align:center}.in-a span{flex:1;min-width:0}.in-a strong{display:block;font-size:.9rem;line-height:1.25}.in-a small{display:block;color:var(--tx3);font-size:.76rem;margin-top:3px;line-height:1.35}.in-a em{font-style:normal;color:var(--or);font-size:.8rem;font-weight:700;white-space:nowrap}'+'.in-a.r{border-left-color:#EF4444}.in-a.r b{color:#F87171}.in-a.a{border-left-color:#EAB308}.in-a.a b{color:#EAB308}'+'.in-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:12px;margin-bottom:14px}.in-kp{padding:16px 18px}.in-kp p{margin:0;font-size:.72rem;text-transform:uppercase;letter-spacing:.06em;color:var(--tx3);font-weight:700}.in-kp h3{margin:6px 0 2px;font-size:clamp(1.45rem,2.4vw,1.95rem);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.in-kp small{display:block;color:var(--tx3);font-size:.78rem}.in-cmp{display:block;margin-top:8px;font-size:.78rem;color:var(--tx2)}.in-cmp.up{color:#4ADE80}.in-cmp.dn{color:#F87171}'+'.in-c{margin-bottom:14px}.in-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}@media(max-width:900px){.in-2{grid-template-columns:minmax(0,1fr)}}'+'.in-mas{text-align:right;margin-top:8px}.in-mas a{color:var(--or);cursor:pointer;font-size:.84rem;font-weight:700}.ck{cursor:pointer}tr.ck:hover td{background:rgba(127,127,127,.07)}'+'.ig{position:relative;padding-left:60px;margin-top:26px}.ig-y{position:absolute;left:0;right:0;top:0;height:200px;pointer-events:none}.ig-l{position:absolute;left:60px;right:0;border-top:1px dashed var(--line)}.ig-l span{position:absolute;left:-60px;top:-8px;width:54px;text-align:right;font-size:.66rem;color:var(--tx3);font-variant-numeric:tabular-nums}'+'.ig-s{overflow-x:auto;-webkit-overflow-scrolling:touch}.ig-b{display:flex;gap:3px;height:238px}.ig-c{flex:1 0 14px;display:flex;flex-direction:column;cursor:pointer;border-radius:6px}.ig-c:hover{background:rgba(127,127,127,.07)}.ig-st{height:200px;display:flex;flex-direction:column-reverse}.ig-st i{display:block;width:70%;max-width:36px;margin:0 auto;box-shadow:0 -1px 0 var(--card)}.ig-st i:last-child{border-radius:4px 4px 0 0}'+'.ig-c small{font-size:.62rem;text-align:center;color:var(--tx3);margin-top:6px;line-height:1.15;white-space:nowrap}.ig-c small em{display:block;font-style:normal;opacity:.75}'+'.ig-tt{position:absolute;top:-4px;display:none;width:200px;background:var(--card2);border:1px solid var(--line2);border-radius:10px;padding:9px 11px;font-size:.78rem;pointer-events:none;z-index:5;box-shadow:0 10px 30px rgba(0,0,0,.35)}.ig-tt b{display:block;margin-bottom:4px}.ig-tt div{display:flex;gap:6px;align-items:center;padding:1px 0}.ig-tt i{width:8px;height:8px;border-radius:2px;flex:none}.ig-tt span{margin-left:auto;font-variant-numeric:tabular-nums}.ig-tt .tt-t{border-top:1px solid var(--line);margin-top:4px;padding-top:4px;font-weight:700}'+'.ig-lg{display:flex;flex-wrap:wrap;gap:8px 16px;font-size:.78rem;color:var(--tx2);margin-top:10px;align-items:center}.ig-lg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px;vertical-align:-1px}'+'.ig-dn{display:flex;gap:18px;align-items:center;flex-wrap:wrap}.ig-dn svg{flex:0 0 150px;margin:0 auto}.ig-dn .t1{fill:var(--tx);font:800 17px Inter Tight,sans-serif}.ig-dn .t2{fill:var(--tx3);font:600 11px Inter Tight,sans-serif}.ig-dn path:hover{opacity:.85}.ig-dl{flex:1;min-width:min(240px,100%)}.ig-dl div{display:flex;gap:10px;align-items:center;padding:10px 6px;border-bottom:1px solid var(--line);border-radius:8px}.ig-dl div:hover{background:rgba(127,127,127,.08)}.ig-dl i{width:12px;height:12px;border-radius:3px;flex:none}.ig-dl span{flex:1;min-width:0;font-size:.86rem}.ig-dl span small,.ig-dl b small{display:block;color:var(--tx3);font-weight:500;font-size:.74rem}.ig-dl b{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}'+'@media(max-width:640px){.mdl .tbl td,.mdl .tbl th{padding:8px;font-size:.8rem}.in-k{grid-template-columns:1fr 1fr;gap:8px}.in-kp{padding:12px}.in-kp h3{font-size:1.2rem}.in-kp small,.in-cmp{font-size:.7rem}.in-a b{font-size:1.4rem;min-width:38px}.in-a em{display:none}.ig{padding-left:46px}.ig-l{left:46px}.ig-l span{left:-46px;width:42px}}'+'.rf-semx .r{background:rgba(239,68,68,.15);color:#FCA5A5}.rf-semx .a{background:rgba(234,179,8,.15);color:#FDE047}.rf-semx .v{background:rgba(34,197,94,.15);color:#86EFAC}';
document.head.appendChild(css);

var A,sb,$,esc,TAB='inicio',P=null,RG=null,PV=null,OTS=null,FI='todos',FC='',DIA=null,CF='todas',MV={d:7,t:'todos'};
function money0(n){return'$'+Number(n||0).toLocaleString('es-MX',{minimumFractionDigits:2,maximumFractionDigits:2})}
// Todos los importes del sistema son sin IVA; se muestran también con IVA (16 %)
function money(n){return money0(n)+'<small class="iva">'+money0(Number(n||0)*1.16)+' con IVA</small>'}
function num(n){var x=Number(n||0);return x.toLocaleString('es-MX',{maximumFractionDigits:3})}
function pct(n){return n==null?'—':(Math.round(n*10)/10).toLocaleString('es-MX')+' %'}
function hoyStr(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function fh(s){var d=new Date(s);return d.toLocaleDateString('es-MX',{day:'2-digit',month:'short'})+' '+d.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'})}
function ff(s){if(!s)return'';var p=String(s).slice(0,10).split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function aviso(t,k){if(window.OFF&&OFF.aviso)OFF.aviso(t,k);else alert(t)}
function err(r){if(r&&r.error){aviso(r.error.message||'No se pudo guardar','err');return true}return false}
function nom(u){return(A.nombres&&A.nombres[u])||''}
async function todo(fn){var out=[],i=0;for(;;){var r=await fn(i,i+999);if(r.error){aviso(r.error.message,'err');break}out=out.concat(r.data||[]);if(!r.data||r.data.length<1000)break;i+=1000}return out}
var COLP='id,id_externo,codigo,descripcion,categoria,marca,medida,unidad,ubicacion,costo,precio,existencia,minimo,activo,notas,ultimo_proveedor,fecha_costo,factor_compra,costo_dudoso,costo_nota';
async function base(force){
 if(!P||force)P=esDirR()?await todo(function(a,b){return sb.rpc('ref_productos_dir').range(a,b)}):await todo(function(a,b){return sb.from('ref_productos').select(COLP).order('codigo').range(a,b)});
 if(esDirR()&&(!RG||force)){var r=await sb.from('ref_rangos').select('*').order('desde');RG=r.data||[]}else if(!RG)RG=[];
 if(!PV||force){var v=await sb.from('ref_proveedores').select('*').order('nombre');PV=v.data||[]}
}
async function ots(){if(!OTS){var r=await sb.rpc('ref_ots');OTS=r.data||[]}return OTS}
function prod(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i];return null}
// Margen permitido según el costo (y lo que Dirección ya autorizó para la pieza)
function rango(costo){var r=null;RG.forEach(function(x){if(costo>=Number(x.desde)&&(x.hasta==null||costo<Number(x.hasta)))r=x});return r}
function evalua(costo,precio,margenAut){
 costo=Number(costo||0);precio=Number(precio||0);if(!(costo>0)||!(precio>0))return{s:'g',m:null,max:null};
 var r=rango(costo),mx=Math.max(r?Number(r.margen_max):35,Number(margenAut||0)),tol=r?Number(r.tolerancia):10,m=(precio/costo-1)*100;
 return{s:m<=mx?'v':m<=mx+tol?'a':'r',m:m,max:mx,sug:costo*(1+mx/100)};
}
function sem(s,t){var c={v:'v',a:'a',r:'r',g:'g'}[s]||'g';var tx={v:'Dentro de rango',a:'Un poco arriba',r:'Muy arriba',g:'Sin costo'}[s];return'<span class="sem '+c+'"><i></i>'+(t||tx)+'</span>'}
function modal(html,wide){var o=document.createElement('div');o.className='ov';o.innerHTML='<div class="mdl'+(wide?' wide':'')+'">'+html+'</div>';document.body.appendChild(o);o.addEventListener('mousedown',function(e){if(e.target===o)o.remove()});return o}
function buscaP(q,lim){q=String(q||'').trim().toLowerCase();if(!q)return[];var ws=q.split(/\s+/);
 var ex=P.filter(function(p){return p.activo&&p.codigo.toLowerCase()===q});
 var r=P.filter(function(p){if(!p.activo)return false;var h=(p.codigo+' '+p.descripcion).toLowerCase();return ws.every(function(w){return h.indexOf(w)>=0})});
 r.sort(function(a,b){var ac=a.codigo.toLowerCase().indexOf(q)===0?0:1,bc=b.codigo.toLowerCase().indexOf(q)===0?0:1;return ac-bc||a.codigo.localeCompare(b.codigo,'es',{numeric:true})});
 return ex.concat(r.filter(function(x){return ex.indexOf(x)<0})).slice(0,lim||40)}
function esDirR(){return A.esDir()}
function esCotizador(){var m=A.me()||{};return m.rol==='cotizador'}
var ATIENDE=['Yessy','Karla Xime','Isaura','Jessy Garibay'];

// ================= render =================
async function render(api){
 A=api;sb=api.sb;$=api.$;esc=api.esc;
 var tabs=esDirR()?[['ini','Inicio'],['det','Ventas a detalle'],['oxc','Cobranza Oleo'],['vivo','Ventas en vivo'],['precios','Aumentos de costo'],['ctrl','Control'],['cli','Clientes'],['compras','Compras'],['cot','Cotizaciones a Oleo'],['aut','Autorización cotización Oleo'],['req','Requisiciones de Ingeniería'],['inv','Inventario']]
  :[['tab','Tablero'],['vivo','Ventas del día'],['precios','Aumentos de costo'],['req','Requisiciones de Ingeniería'],['cot','Cotizaciones a Oleo'],['aut','Autorización cotización Oleo'],['ped','Pedidos a proveedores'],['inv','Inventario'],['prov','Proveedores']];
 if(esCotizador())tabs=[['req','Requisiciones de Ingeniería'],['cot','Cotizaciones a Oleo'],['aut','Autorización cotización Oleo']];
 if(!tabs.some(function(t){return t[0]===TAB}))TAB=tabs[0][0];
 $('view').innerHTML='<div class="top"><div><div class="mono">Área</div><h2>Refacciones</h2></div></div>'+
  '<div class="tabs" id="rtabs">'+tabs.map(function(t){return'<div class="tab'+(t[0]===TAB?' on':'')+'" data-t="'+t[0]+'">'+t[1]+'</div>'}).join('')+'</div><div id="rsub"></div><div id="rbody"><div class="empty">Cargando…</div></div>';
 $('rtabs').onclick=function(e){var t=e.target.closest('.tab');if(t){TAB=t.dataset.t;render(A)}};
 await base();
 if(window.REFA_ABRIR){var dd=window.REFA_ABRIR;window.REFA_ABRIR=null;if(esDirR())setTimeout(function(){verDoc(dd)},300)}
 ({precios:cambiosPrecio,oxc:cobranzaOleo,ini:inicioDir,det:tablero,res:tablero,ctrl:control,cli:clientes,compras:compras,inv:esDirR()?invDir:inventario,tab:tablero,vivo:vivo,inicio:inicio,alertas:alertas,ana:analisis,compra:compraMes,cot:cotizaciones,aut:autorizaOleo,ped:pedidos,inv:inventario,mov:movimientos,prov:proveedores,rangos:rangos,req:function(){if(window.REQ)return REQ.paraRef($('rbody'),A);$('rbody').innerHTML='<div class="empty">No disponible.</div>'}}[TAB]||cotizaciones)();
 if(!esCotizador())sb.rpc('ref_precio_avisos_lista').then(function(x){var n=(x.data||[]).filter(function(a){return a.estado==='pendiente'&&(a.tipo==='nueva'?!(a.lista>0):a.sugerido>a.lista+0.005)}).length;var t=document.querySelector('#rtabs [data-t="precios"]');if(t&&n)t.innerHTML='Aumentos de costo <span class="st ab">'+n+'</span>'});
 if(window.REQ)REQ.pendRef(A).then(function(n){var t=document.querySelector('#rtabs [data-t="req"]');if(t&&n)t.innerHTML='Requisiciones de Ingeniería <span class="st ab">'+n+'</span>'}).catch(function(){});
}

// ================= Aumentos de costo: aumentos de costo en compras y piezas nuevas =================
var CPF='ajuste';
async function cambiosPrecio(){var r=await sb.rpc('ref_precio_avisos_lista');if(err(r))return;var L=r.data||[],dir=esDirR();
 var nec=function(a){return a.tipo==='aumento'&&a.sugerido>a.lista+0.005},sinp=function(a){return a.tipo==='nueva'&&!(a.lista>0)};
 var pend=L.filter(function(a){return a.estado==='pendiente'});
 var c={ajuste:pend.filter(nec).length,aum:pend.filter(function(a){return a.tipo==='aumento'}).length,nueva:pend.filter(function(a){return a.tipo==='nueva'}).length,sinp:pend.filter(sinp).length,hechos:L.filter(function(a){return a.estado!=='pendiente'}).length,todos:L.length};
 var V=L.filter(function(a){return CPF==='ajuste'?a.estado==='pendiente'&&nec(a):CPF==='aum'?a.estado==='pendiente'&&a.tipo==='aumento':CPF==='nueva'?a.estado==='pendiente'&&a.tipo==='nueva':CPF==='hechos'?a.estado!=='pendiente':true});
 V.sort(function(a,b){return(nec(b)-nec(a))||((b.pct||0)-(a.pct||0))});
 var iva=function(x){return x==null?'—':money(x)};
 $('rbody').innerHTML='<p class="dim" style="margin:-4px 0 12px">Cada vez que llega una compra de CONTPAQi, el sistema compara el costo con la compra anterior de esa pieza. Si subió más de 3 %, aparece aquí con el precio que se recomienda (costo + 40 %, o + 25 % si cuesta más de $10,000; dólar a $23 + 4.6 %) y el de Oleo (10 % menos, sin bajar de costo + 30 %). También salen las piezas nuevas que se dan de alta. Precios sin IVA.</p>'+
  '<div class="tool">'+[['ajuste','Hay que subir precio',c.ajuste],['aum','Todos los aumentos',c.aum],['nueva','Piezas nuevas',c.nueva],['hechos','Ya atendidos',c.hechos],['todos','Todo',c.todos]].map(function(f){return'<button class="chip'+(CPF===f[0]?' on':'')+'" data-pf="'+f[0]+'">'+f[1]+'<b>'+f[2]+'</b></button>'}).join('')+'</div>'+
  (c.sinp?'<div class="reco" style="border-color:rgba(239,68,68,.5);background:rgba(239,68,68,.07)"><b>'+c.sinp+' pieza'+(c.sinp>1?'s':'')+' nueva'+(c.sinp>1?'s':'')+' sin precio.</b> Póngales precio en CONTPAQi; aquí se actualiza solo.</div>':'')+
  (V.length?'<div class="tbl"><table><thead><tr><th>Pieza</th><th>Compra</th><th class="num">Aumento</th>'+(dir?'<th class="num">Costo antes → ahora</th><th class="num">Utilidad hoy</th>':'')+'<th class="num">Precio actual</th><th class="num">Recomendado mostrador</th><th class="num">Recomendado Oleo</th><th></th></tr></thead><tbody>'+
   V.map(function(a){var hay=nec(a);
    if(a.tipo==='nueva')return'<tr><td><b>'+esc(a.codigo||'')+'</b> <span class="st ab">Nueva</span><div class="dim">'+esc(a.descripcion||'')+'</div></td><td>'+ff(a.fecha)+'</td><td class="num">—</td>'+(dir?'<td></td><td></td>':'')+'<td class="num">'+(a.lista>0?iva(a.lista)+'<div class="dim">guardado</div>':'<span class="rf-neg"><b>SIN PRECIO</b></span>')+'</td><td></td><td></td><td>'+btns(a)+'</td></tr>';
    return'<tr><td><b>'+esc(a.codigo||'')+'</b>'+(a.raro?' <span class="st pa" title="El costo cambió demasiado: puede ser error de captura en la compra (pesos como dólares, por caja o por rollo)">Revisar captura</span>':'')+'<div class="dim">'+esc(a.descripcion||'')+(a.existencia!=null?' · existencia '+num(a.existencia):'')+'</div></td>'+
     '<td>'+esc(a.folio||'')+'<div class="dim">'+esc(a.proveedor||'')+' · '+ff(a.fecha)+(a.moneda==='USD'?' · USD':'')+'</div></td><td class="num"><b class="'+(a.pct>=10?'rf-neg':'')+'">+'+a.pct+' %</b></td>'+
     (dir?'<td class="num">'+money0(a.costo_ant)+' → <b>'+money0(a.costo_nuevo)+'</b></td><td class="num">'+(a.margen==null?'—':'<b class="'+(a.margen<0?'rf-neg':'')+'">'+pct(a.margen)+'</b>')+'</td>':'')+
     '<td class="num">'+iva(a.lista)+'</td><td class="num">'+(hay?'<b>'+iva(a.sugerido)+'</b>':'<span class="dim">Se queda igual</span>')+'</td><td class="num">'+iva(a.oleo_sugerido)+'</td><td>'+btns(a)+'</td></tr>'}).join('')+'</tbody></table></div>':'<div class="empty">'+(CPF==='ajuste'?'Ninguna pieza necesita subir de precio por ahora.':'No hay nada con ese filtro.')+'</div>');
 function btns(a){if(a.estado!=='pendiente')return'<span class="dim">'+(a.estado==='corregido'?'✓ Corregido':'Sin cambio')+(a.atendido_en?' · '+ff(String(a.atendido_en).slice(0,10)):'')+'</span><br><button class="btn ghost" data-pa="'+a.id+'" data-e="pendiente" style="padding:3px 9px;font-size:.75rem">Regresar</button>';
  return'<button class="btn" data-pa="'+a.id+'" data-e="corregido" style="padding:4px 10px;font-size:.78rem">'+(a.tipo==='nueva'?'Visto':'Ya lo corregí')+'</button>'+(a.tipo==='aumento'?' <button class="btn ghost" data-pa="'+a.id+'" data-e="sin_cambio" style="padding:4px 10px;font-size:.78rem">No cambia</button>':'')}
 $('rbody').querySelectorAll('[data-pf]').forEach(function(b){b.onclick=function(){CPF=b.dataset.pf;cambiosPrecio()}});
 $('rbody').querySelectorAll('[data-pa]').forEach(function(b){b.onclick=async function(){var x=await sb.rpc('ref_precio_aviso_marcar',{aid:+b.dataset.pa,est:b.dataset.e});if(err(x))return;cambiosPrecio()}});
}

// ================= Resumen del día (con lo que llega de CONTPAQi) =================
function hace(t){if(!t)return'nunca';var m=Math.round((Date.now()-new Date(t))/6e4);return m<1?'hace menos de un minuto':m<60?'hace '+m+' min':m<1440?'hace '+Math.round(m/60)+' h':'hace '+Math.round(m/1440)+' días'}
async function estadoSync(){var r=await sb.rpc('ref_sync_estado');var e=r.data||{},ok=e.ultimo&&(Date.now()-new Date(e.ultimo))<20*6e4;
 return'<div class="reco" style="margin:0 0 16px;'+(ok?'border-color:rgba(34,197,94,.4);background:rgba(34,197,94,.06)':'border-color:rgba(239,68,68,.5);background:rgba(239,68,68,.08)')+'"><b>'+(ok?'● En línea con CONTPAQi':'● Fuera de línea: CONTPAQi no se está actualizando')+'</b> · última actualización '+hace(e.ultimo)+(ok||!e.ultimo?'':'<br>Revise que la computadora de Refacciones esté prendida y que la ventana negra "Sincronizacion CONTPAQi" no se haya cerrado. Si se cerró, ábrala desde C:\\SincronizacionCONTPAQi.')+
  (e.ultimo_error&&(!e.ultimo||new Date(e.ultimo_error.fecha)>new Date(e.ultimo))?'<br>Último error: '+esc(JSON.stringify(e.ultimo_error.detalle).slice(0,240)):'')+
  (!e.ultimo?'<br>Falta instalar el programa de sincronización en la computadora de CONTPAQi. Mientras tanto se muestra el inventario al 19 de noviembre.':'')+'</div>'}
async function inicio(){
 var d=DIA||hoyStr();var r=await sb.rpc('ref_dia',{dia:d});var R=r.data||{ventas:[],otros:[],top:[],movs:0};
 var ok=R.ventas.filter(function(v){return!v.cancelado}),tot=0,cst=0,oleo=0,sinc=0,sinp=0;ok.forEach(function(v){tot+=Number(v.neto);cst+=Number(v.costo);sinc+=Number(v.neto_sin_costo||0);if(!Number(v.partidas))sinp++;if(/oleo|óleo|capricornio/i.test(v.cliente))oleo+=Number(v.neto)});
 var bajo=P.filter(function(p){return p.activo&&Number(p.minimo)>0&&Number(p.existencia)<=Number(p.minimo)});
 var sinCosto=P.filter(function(p){return p.activo&&!(Number(p.costo)>0)}).length;
 var cp=await sb.from('ref_cotizaciones').select('id,numero').eq('revision','pendiente');var cpend=cp.data||[];
 var valor=0,valorP=0;P.forEach(function(p){if(p.activo&&Number(p.existencia)>0){valor+=Number(p.existencia)*Number(p.costo);valorP+=Number(p.existencia)*Number(p.precio)}});
 $('rbody').innerHTML=(await estadoSync())+
  '<div class="fbar"><label>Día</label><input type="date" class="inp" id="rDia" value="'+d+'"><span class="dim">Ventas y movimientos tal como están en CONTPAQi (importes sin IVA).</span></div>'+
  '<div class="kpis">'+
   '<div class="kpi"><p>Vendido</p><h3>'+money(tot)+'</h3><small>'+ok.length+' documento(s)'+(R.ventas.length>ok.length?' · '+(R.ventas.length-ok.length)+' cancelado(s)':'')+'</small></div>'+
   '<div class="kpi"><p>Ganancia</p><h3>'+(cst>0?money(tot-sinc-cst):'—')+'</h3><small>'+(cst>0&&tot-sinc>0?pct((tot-sinc-cst)/(tot-sinc)*100)+' sobre lo vendido con último precio de compra':'falta el último precio de compra')+(sinc>0?'<br>'+money(sinc)+' vendidos sin compra registrada en CONTPAQi (no entran)':'')+(sinp?'<br><span class="rf-neg">'+sinp+' venta(s) aún sin productos: CONTPAQi no los ha enviado</span>':'')+'</small></div>'+
   '<div class="kpi"><p>Vendido a Oleohidráulica</p><h3>'+money(oleo)+'</h3><small>'+money(tot-oleo)+' a otros clientes</small></div>'+
   '<div class="kpi"><p>Movimientos de inventario</p><h3>'+R.movs+'</h3><small>'+(R.otros.map(function(o){return o.n+' '+o.clase}).join(' · ')||'—')+'</small></div>'+
  '</div><div class="charts">'+
   '<div class="ch"><h4>Ventas del día</h4>'+(R.ventas.length?'<div class="tbl" style="border:0"><table><thead><tr><th>Documento</th><th>Cliente</th><th class="num">Importe</th></tr></thead><tbody>'+R.ventas.map(function(v){
     return'<tr><td>'+esc(v.concepto)+' '+esc(v.serie)+esc(v.folio)+'</td><td>'+esc(v.cliente)+(v.cancelado?' <span class="st re">Cancelado</span>':'')+'</td><td class="num">'+money(v.neto)+'</td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">No hay ventas registradas en CONTPAQi este día.</p>')+'</div>'+
   '<div class="ch"><h4>Lo más vendido del día</h4>'+(R.top.length?R.top.map(function(t){return'<div class="rf-al"><b>'+num(t.u)+'</b> · '+esc(t.codigo||'')+' '+esc(t.descripcion||'')+'</div>'}).join(''):'<p class="dim">Sin ventas.</p>')+'</div>'+
  '</div><div class="charts">'+
   '<div class="ch"><h4>Alertas</h4>'+
    (cpend.length?'<div class="rf-al"><b>'+cpend.length+' cotización(es)</b> con precios muy arriba esperan autorización de Dirección: '+cpend.map(function(c){return esc(c.numero)}).join(', ')+'</div>':'')+
    '<div class="rf-al"><b>'+bajo.length+'</b> pieza(s) en o debajo del mínimo'+(bajo.length?': '+bajo.slice(0,8).map(function(p){return esc(p.codigo)}).join(', ')+(bajo.length>8?'…':''):'')+'</div>'+
    '<div class="rf-al"><b>'+sinCosto.toLocaleString('es-MX')+'</b> pieza(s) sin costo (no se puede revisar su margen)</div></div>'+
   '<div class="ch"><h4>Inventario</h4><div class="rf-al"><b>'+P.filter(function(p){return p.activo}).length.toLocaleString('es-MX')+'</b> piezas en catálogo</div><div class="rf-al">Valor a costo: <b>'+money(valor)+'</b></div><div class="rf-al">Valor a precio de venta: <b>'+money(valorP)+'</b></div></div>'+
  '</div>';
 $('rDia').onchange=function(){DIA=this.value;inicio()};
}

// ================= Control y alertas (Dirección) =================
var AL={d:30};
async function alertas(){
 var de=new Date(Date.now()-AL.d*864e5),f=de.getFullYear()+'-'+String(de.getMonth()+1).padStart(2,'0')+'-'+String(de.getDate()).padStart(2,'0');
 var r=await sb.rpc('ref_alertas',{desde:f});var X=r.data||{};
 var C=X.cambios||[],ult=X.sync&&X.sync.ultimo,h=new Date(),lab=h.getDay()>=1&&h.getDay()<=6&&h.getHours()>=9&&h.getHours()<19,parado=ult&&lab&&(Date.now()-new Date(ult))>45*6e4;
 function t(tit,sub,L,cols){return'<div class="ch" style="margin-bottom:14px"><h4>'+tit+' <span class="dim">('+(L||[]).length+')</span></h4><p class="dim">'+sub+'</p>'+((L||[]).length?'<div class="tbl" style="border:0;max-height:380px"><table><thead><tr>'+cols.map(function(c){return'<th'+(c[2]?' class="num"':'')+'>'+c[0]+'</th>'}).join('')+'</tr></thead><tbody>'+
  L.map(function(x){return'<tr>'+cols.map(function(c){return'<td'+(c[2]?' class="num"':'')+'>'+c[1](x)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Nada en el periodo.</p>')+'</div>'}
 var grave=C.filter(function(c){return/borrad|cambiad|atrasada|reactivado|modificado/.test(c.tipo)});
 $('rbody').innerHTML=(parado?'<div class="reco" style="border-color:rgba(239,68,68,.5);background:rgba(239,68,68,.08)"><b>La sincronización con CONTPAQi se detuvo</b> · último envío '+hace(ult)+'. Revise que la computadora esté prendida y el programa abierto.</div>':'')+
  (!ult?'<div class="reco"><b>Todavía no se conecta CONTPAQi.</b> Desde que se conecte, todo cambio queda registrado aquí.</div>':'')+
  '<div class="fbar"><label>Periodo</label><select class="inp" id="alD">'+[[7,'7 días'],[30,'30 días'],[90,'3 meses'],[365,'Un año']].map(function(x){return'<option value="'+x[0]+'"'+(AL.d===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select><span class="dim">Todo lo que se cambia, se borra o se cancela en CONTPAQi después de registrarse queda guardado aquí, aunque lo regresen como estaba.</span></div>'+
  '<div class="kpis"><div class="kpi"><p>Cambios y borrados</p><h3>'+grave.length+'</h3><small>documentos, precios, cantidades</small></div><div class="kpi"><p>Ventas debajo del costo</p><h3>'+(X.debajo_costo||[]).length+'</h3></div><div class="kpi"><p>Descuentos de más de 20 %</p><h3>'+(X.descuentos||[]).length+'</h3><small>contra el precio de lista</small></div><div class="kpi"><p>Cancelaciones</p><h3>'+(X.cancelados||[]).length+'</h3></div><div class="kpi"><p>Folios faltantes</p><h3>'+(X.folios_faltantes||[]).length+'</h3><small>huecos en la numeración</small></div></div>'+
  t('Cambios detectados','Documentos modificados, borrados, cancelados o capturados con fecha atrasada; precios, cantidades y piezas cambiadas después de registrar.',C,[['Detectado',function(x){return fh(x.detectado)}],['Qué pasó',function(x){return'<b>'+esc(x.tipo)+'</b>'}],['Documento / pieza',function(x){return esc(x.documento)+(x.detalle?'<br><span class="dim">'+esc(x.detalle)+'</span>':'')}],['Antes',function(x){return esc(x.antes==null?'':x.antes)}],['Después',function(x){return esc(x.despues==null?'':x.despues)}]])+
  t('Vendido debajo del costo','Precio de venta menor a lo que costó la pieza.',X.debajo_costo,[['Fecha',function(x){return ff(x.fecha)}],['Documento',function(x){return esc(x.documento)+'<br><span class="dim">'+esc(x.cliente)+'</span>'}],['Pieza',function(x){return'<b>'+esc(x.codigo)+'</b> '+esc(x.descripcion)}],['Cant.',function(x){return num(x.unidades)},1],['Vendido a',function(x){return money(x.precio)},1],['Costo',function(x){return money(x.costo)},1]])+
  t('Descuentos grandes','Vendido más de 20 % abajo del precio de lista.',X.descuentos,[['Fecha',function(x){return ff(x.fecha)}],['Documento',function(x){return esc(x.documento)+'<br><span class="dim">'+esc(x.cliente)+'</span>'}],['Pieza',function(x){return'<b>'+esc(x.codigo)+'</b> '+esc(x.descripcion)}],['Cant.',function(x){return num(x.unidades)},1],['Vendido a',function(x){return money(x.precio)},1],['Lista',function(x){return money(x.lista)},1]])+
  t('Ventas canceladas','',X.cancelados,[['Fecha',function(x){return ff(x.fecha)}],['Documento',function(x){return esc(x.documento)}],['Cliente',function(x){return esc(x.cliente)}],['Importe',function(x){return money(x.total)},1]])+
  t('Ajustes y salidas de inventario','Piezas que salieron sin venta (ajustes, mermas, salidas de almacén).',X.ajustes,[['Fecha',function(x){return ff(x.fecha)}],['Documento',function(x){return esc(x.documento)}],['Pieza',function(x){return'<b>'+esc(x.codigo||'')+'</b> '+esc(x.descripcion||'')}],['Cant.',function(x){return(x.afecta===2?'−':x.afecta===1?'+':'')+num(x.unidades)},1],['Valor',function(x){return x.costo?money(x.unidades*x.costo):'—'},1]])+
  t('Folios faltantes','Saltos en la numeración de ventas: pueden ser documentos borrados.',X.folios_faltantes,[['Documento',function(x){return esc(x.concepto)+' '+esc(x.serie)}],['Faltan del folio',function(x){return num(x.desde_folio)},1],['al',function(x){return num(x.hasta_folio)},1]]);
 $('alD').onchange=function(){AL.d=+this.value;alertas()};
}

// ================= Análisis automáticos =================
var AN={d:90};
async function analisis(){
 var h=new Date(),de=new Date(Date.now()-AN.d*864e5),f=function(x){return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
 var r=await sb.rpc('ref_analisis',{desde:f(de),hasta:f(h)});var X=r.data||{};
 var t=X.totales||{venta:0,costo:0,unidades:0};
 function tabla(tit,sub,L,cols){return'<div class="ch"><h4>'+tit+'</h4><p class="dim">'+sub+'</p>'+(L&&L.length?'<div class="tbl" style="border:0;max-height:420px"><table><thead><tr>'+cols.map(function(c){return'<th'+(c[2]?' class="num"':'')+'>'+c[0]+'</th>'}).join('')+'</tr></thead><tbody>'+
  L.map(function(x){return'<tr class="ck" data-p="'+x.id+'">'+cols.map(function(c){var v=c[1](x);return'<td'+(c[2]?' class="num"':'')+'>'+v+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Todavía no hay datos de CONTPAQi para este periodo.</p>')+'</div>'}
 var pz=function(x){return'<b>'+esc(x.codigo)+'</b> <span class="dim">'+esc(x.descripcion)+'</span>'};
 var sm=X.valor_sin_movimiento||{piezas:0,valor:0};
 var FM=P.filter(function(p){return p.activo&&Number(p.costo)>0&&Number(p.precio)>0}).map(function(p){var e=evalua(p.costo,p.precio,p.margen_aut);return{id:p.id,codigo:p.codigo,descripcion:p.descripcion,costo:p.costo,precio:p.precio,e:e}}).filter(function(x){return x.e.s==='r'}).sort(function(a,b){return(b.precio-b.e.sug)-(a.precio-a.e.sug)}).slice(0,60);
 $('rbody').innerHTML=(await estadoSync())+'<div class="fbar"><label>Periodo</label><select class="inp" id="aD">'+[[7,'7 días'],[30,'30 días'],[90,'3 meses'],[180,'6 meses'],[365,'Un año'],[1095,'3 años']].map(function(x){return'<option value="'+x[0]+'"'+(AN.d===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select></div>'+
  '<div class="kpis"><div class="kpi"><p>Vendido en el periodo</p><h3>'+money(t.venta)+'</h3><small>'+(X.docs_venta||0)+' documentos · '+num(t.unidades)+' piezas</small></div>'+
   '<div class="kpi"><p>Ganancia</p><h3>'+(t.costo>0?money(t.venta-t.costo):'—')+'</h3><small>'+(t.costo>0&&t.venta>0?pct((t.venta-t.costo)/t.venta*100):'falta el costo de las piezas')+'</small></div>'+
   '<div class="kpi"><p>Dinero parado</p><h3>'+money(sm.valor)+'</h3><small>'+num(sm.piezas)+' piezas con existencia y sin venta en 6 meses</small></div>'+
   '<div class="kpi"><p>Devoluciones</p><h3>'+money(X.devoluciones)+'</h3></div></div>'+
  '<div class="charts">'+
   tabla('Lo más vendido','Por piezas vendidas en el periodo.',X.mas_vendidos,[['Pieza',pz],['Vendidas',function(x){return num(x.u)},1],['Importe',function(x){return money(x.imp)},1],['Hay',function(x){return num(x.existencia)},1]])+
   tabla('Lo que más deja','Por importe vendido.',X.mas_importe,[['Pieza',pz],['Importe',function(x){return money(x.imp)},1],['Ganancia',function(x){return money(x.gan)},1]])+
  '</div><div class="charts">'+
   tabla('Lo más movido','Entradas y salidas de almacén (todas las operaciones).',X.mas_movidos,[['Pieza',pz],['Movimientos',function(x){return num(x.n)},1],['Hay',function(x){return num(x.existencia)},1]])+
   tabla('Se pide mucho y se vende poco','Cotizada o pedida en CONTPAQi, pero menos de la mitad se terminó vendiendo.',X.pedidos_sin_venta,[['Pieza',pz],['Pedida',function(x){return num(x.pedido)+' ('+x.docs+' doc.)'},1],['Vendida',function(x){return num(x.vendido)},1],['Hay',function(x){return num(x.existencia)},1]])+
  '</div><div class="charts">'+
   tabla('Sugerencia de compra','Se vende más de lo que hay: cubre mes y medio de venta (promedio de los últimos 3 meses).',X.sugerencia_compra,[['Pieza',pz],['Hay',function(x){return num(x.existencia)},1],['Venta al mes',function(x){return num(x.mensual)},1],['Comprar',function(x){return'<b>'+num(x.comprar)+'</b>'},1]])+
   tabla('No se mueve','Con existencia y sin venta en 6 meses o más, de mayor a menor valor.',X.sin_movimiento,[['Pieza',pz],['Hay',function(x){return num(x.existencia)},1],['Valor',function(x){return money(x.valor)},1],['Última venta',function(x){return x.ultima?ff(x.ultima):'Nunca'},0]])+
  '</div><div class="charts">'+
   tabla('Mejores clientes','Por importe vendido.',(X.clientes||[]).map(function(c){return{id:'',cliente:c.cliente,t:c.t,n:c.n}}),[['Cliente',function(x){return esc(x.cliente)}],['Documentos',function(x){return num(x.n)},1],['Importe',function(x){return money(x.t)},1]])+
   tabla('Precio de lista muy arriba del costo','Según los márgenes de Dirección; ordenado por lo que se pasa.',FM,[['Pieza',pz],['Costo',function(x){return money(x.costo)},1],['Precio',function(x){return money(x.precio)},1],['Margen',function(x){return sem('r',pct(x.e.m)+' · máx '+pct(x.e.max))}],['Máximo sugerido',function(x){return money(x.e.sug)},1]])+
  '</div>';
 $('aD').onchange=function(){AN.d=+this.value;analisis()};
 $('rbody').querySelectorAll('[data-p]').forEach(function(tr){if(tr.dataset.p)tr.onclick=function(){var p=prod(+tr.dataset.p);if(p)editarP(p)}});
}


// ================= Autorización de cotizaciones a Oleo =================
// Se sube la cotización (o se escribe su número); se lee de CONTPAQi y se revisa partida por partida contra el costo real.
var AUTO={num:null,costos:{},r:null,archivo:null};
var AEST={ok:['v','Bien'],debajo:['r','Debajo del costo'],bajo_piso:['r','Gana menos del mínimo'],desc_mayor:['a','Descuento mayor a 10 %'],lista_baja:['a','Precio abajo del de mostrador'],paga_de_mas:['r','Oleo paga de más'],sin_costo:['g','Sin costo registrado']};
async function autorizaOleo(){
 $('rbody').innerHTML='<p class="dim" style="margin:-4px 0 12px">Suba aquí la cotización que se le va a mandar a <b>Oleohidráulica</b>. El sistema la lee de CONTPAQi y revisa cada partida contra su <b>costo real</b> (última compra registrada, sin contar compras a Oleo; dólar a $23 + 4.6 %). La regla: <b>10 % de descuento</b> en piezas de <b>$100 o más con IVA</b> (abajo de $100 va a precio de mostrador, sin descuento), pero ninguna pieza puede quedar con menos de <b>30 % de ganancia</b> sobre su costo; si la pieza gana poco, el descuento se reduce (y nunca paga más que mostrador). Las <b>piezas especiales de MRO</b> (las que sólo compra Oleo o no tienen precio de mostrador) van a <b>precio de compra + 10 %</b>: el sistema toma solo la compra registrada en CONTPAQi (MRO ya trae su descuento aplicado). Si la pieza todavía no se compra, escriba en Costo el precio de MRO sin IVA. Todo sin IVA, salvo donde dice "con IVA".</p>'+
  '<div class="reco"><div class="two"><div><label>Archivo de la cotización (PDF o Excel)</label><input class="inp" type="file" id="auF" accept=".pdf,.xlsx,.xls,.csv"></div><div><label>…o escriba el número de cotización</label><div style="display:flex;gap:8px"><input class="inp" id="auN" placeholder="Ej. 3977"><button class="btn" id="auB">Revisar</button></div></div></div><div id="auM" class="dim" style="margin-top:8px"></div></div>'+
  '<div id="auR"></div><h3 style="margin:26px 0 8px">Revisiones anteriores</h3><div id="auH"><div class="dim">Cargando…</div></div>';
 $('auB').onclick=function(){var n=$('auN').value.trim();if(!n)return;AUTO={num:n,costos:{},r:null,archivo:null};autoCorre()};
 $('auF').onchange=async function(){var f=this.files[0];if(!f)return;$('auM').textContent='Leyendo archivo…';
  try{await ots();detectaCot.C=null;var x=await detectaCot(f);if(!x.num)throw new Error('No encontré el número de cotización en el archivo. Escríbalo a mano.');
   var d=new Date(),ruta='ref/autoriza/'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'/'+Date.now()+'_'+f.name.replace(/[^\w.\-]+/g,'_');
   var up=await sb.storage.from('intranet').upload(ruta,f,{contentType:f.type||'application/octet-stream'});
   AUTO={num:x.num,costos:{},r:null,archivo:up.error?null:ruta};$('auN').value=x.num;autoCorre()}catch(e){$('auM').textContent=e.message||e}};
 autoHist();
}
async function autoCorre(){$('auM').textContent='Revisando la cotización '+AUTO.num+' contra CONTPAQi…';
 var r=await sb.rpc('ref_oleo_analiza',{num:AUTO.num,costos:AUTO.costos});if(r.error){$('auM').textContent=r.error.message;return}
 var c=r.data;if(!c||c.no_encontrada){$('auM').textContent='La cotización '+AUTO.num+' todavía no llega de CONTPAQi'+(c&&c.ultima?' (la última que llegó es la '+c.ultima.folio+')':'')+'. Espere un par de minutos y vuelva a intentar.';return}
 AUTO.r=c;$('auM').textContent='';autoPinta($('auR'),c,true)}
function autoPinta(box,c,vivo){var P=c.partidas||[],mal=P.filter(function(p){return['debajo','bajo_piso','desc_mayor','sin_costo'].indexOf(p.estado)>=0}),deb=P.filter(function(p){return p.estado==='debajo'||p.estado==='bajo_piso'});
 var util=c.tot_costo>0?((c.tot_cot/c.tot_costo-1)*100).toFixed(1):'—',utilOk=c.tot_costo>0?((c.tot_correcto/c.tot_costo-1)*100).toFixed(1):'—';
 var falta=P.filter(function(p){return p.existencia!=null&&Number(p.existencia)<Number(p.cantidad)});
 box.innerHTML='<div class="reco" style="border-color:'+(mal.length?'rgba(239,68,68,.55);background:rgba(239,68,68,.07)':'rgba(22,163,74,.55);background:rgba(22,163,74,.07)')+'"><h3 style="margin:0 0 4px">'+(mal.length?'⚠️ Cotización '+esc(c.folio)+': hay que corregir '+mal.length+' partida'+(mal.length>1?'s':''):'✅ Cotización '+esc(c.folio)+': está bien')+'</h3>'+
  '<div class="dim">'+esc(c.cliente||'')+' · fecha en CONTPAQi '+ff(c.fecha)+'</div>'+(function(){var cu=function(k){return P.filter(function(p){return p.estado===k}).length},L=[];
   if(cu('debajo'))L.push('<b style="color:#DC2626">'+cu('debajo')+' debajo del costo</b>');if(cu('bajo_piso'))L.push('<b style="color:#DC2626">'+cu('bajo_piso')+' abajo de la ganancia mínima (30 %, o 10 % en especiales de MRO)</b>');
   if(cu('desc_mayor'))L.push('<b style="color:#EA580C">'+cu('desc_mayor')+' con descuento mayor a 10 %</b>');if(cu('sin_costo'))L.push(cu('sin_costo')+' sin costo registrado');if(cu('paga_de_mas'))L.push('<b style="color:#DC2626">'+cu('paga_de_mas')+' pieza'+(cu('paga_de_mas')>1?'s':'')+' especial'+(cu('paga_de_mas')>1?'es':'')+' donde Oleo paga de más (debe ser costo real + 10 %)</b>');if(cu('lista_baja'))L.push(cu('lista_baja')+' con precio abajo del de mostrador (aviso)');
   return L.length?'<div style="margin-top:6px">'+L.join(' · ')+'</div>':''})()+
  '<div class="kpis" style="margin-top:10px"><div class="kpi"><p>Así como está</p><h3>'+money0(c.tot_cot)+'</h3><small>'+money0(c.tot_cot*1.16)+' con IVA · gana '+util+' %</small></div><div class="kpi"><p>Como debe quedar</p><h3>'+money0(c.tot_correcto)+'</h3><small>'+money0(c.tot_correcto*1.16)+' con IVA · gana '+utilOk+' %</small></div><div class="kpi"><p>Costo de las piezas</p><h3>'+money0(c.tot_costo)+'</h3><small>sin IVA</small></div></div>'+
  (function(){if(!mal.length)return'';var lim=P.filter(function(p){return p.desc_max!=null&&p.desc_max<10}),sc=P.filter(function(p){return p.estado==='sin_costo'||p.estado==='debajo'&&p.desc_max===0});
  return'<div style="margin-top:10px"><b>Cómo corregirla:</b> ponga el descuento <b>en cada partida</b>: 10 % en las de catálogo'+(lim.length?' excepto '+lim.map(function(p){return'<b>'+esc(p.codigo)+'</b> máx. '+p.desc_max+' %'}).join(', '):'')+'.'+(function(){var e=P.filter(function(p){return p.costo_manual});return e.length?' Piezas especiales, precio final a Oleo: '+e.map(function(p){return'<b>'+esc(p.codigo)+'</b> '+money0(p.correcto)}).join(', ')+'.':''})()+(function(){var b=P.filter(function(p){return!p.costo_manual&&p.lista_hoy&&p.precio_cot<p.lista_hoy-0.01});return b.length?' Ponga el precio de mostrador de hoy en: '+b.map(function(p){return'<b>'+esc(p.codigo)+'</b> ('+money0(p.lista_hoy)+')'}).join(', ')+'.':''})()+'</div>'})()+
  (falta.length?'<div class="dim" style="margin-top:8px">📦 Sin existencia suficiente en CONTPAQi: '+falta.map(function(p){return esc(p.codigo)+' (hay '+Number(p.existencia)+', se piden '+Number(p.cantidad)+')'}).join(', ')+'</div>':'')+'</div>'+
  '<div class="tbl"><table><tr><th>Pieza</th><th class="num">Cant.</th><th class="num">Precio cotizado</th><th class="num">Desc.</th><th class="num">Precio final</th><th class="num">Costo</th><th class="num">Ganancia</th><th class="num">Debe quedar en</th><th>Revisión</th></tr>'+
  P.map(function(p){var e=AEST[p.estado]||['g',p.estado];
   return'<tr><td><b>'+esc(p.codigo||'—')+'</b><div class="dim">'+esc(p.descripcion||'')+'</div>'+(p.existencia!=null&&Number(p.existencia)<Number(p.cantidad)?'<div class="dim" style="color:#CA8A04">Existencia: '+Number(p.existencia)+'</div>':'')+'</td><td class="num">'+Number(p.cantidad)+'</td>'+
    '<td class="num">'+money0(p.precio_cot)+(p.lista_hoy&&Math.abs(p.lista_hoy-p.precio_cot)>0.01?'<div class="dim">mostrador hoy '+money0(p.lista_hoy)+'</div>':'')+'</td><td class="num">'+(p.descuento!=null?p.descuento+' %':'—')+'</td><td class="num"><b>'+money0(p.precio_final)+'</b></td>'+
    '<td class="num">'+(vivo?'<input class="inp" style="width:96px;text-align:right" data-cc="'+esc(p.codigo)+'" value="'+(p.costo!=null?p.costo:'')+'">':money0(p.costo))+'<div class="dim">'+(p.costo_manual?'escrito a mano':p.costo_fecha?esc((p.proveedor||'').slice(0,18))+' · '+ff(p.costo_fecha)+(p.moneda==='USD'?' · USD':''):'')+'</div>'+(p.costo_dudoso?'<div class="dim" style="color:#CA8A04">costo dudoso</div>':'')+(!p.costo_manual&&p.costo_fecha&&(Date.now()-new Date(p.costo_fecha))/864e5>183?'<div class="dim" style="color:#CA8A04">compra de hace más de 6 meses: confirme el costo</div>':'')+'</td>'+
    '<td class="num"><b style="color:'+(p.util_final==null?'inherit':p.util_final<0?'#DC2626':p.util_final<(p.piso||25)?'#EA580C':'inherit')+'">'+(p.util_final!=null?p.util_final+' %':'—')+'</b><div class="dim">mínimo '+(p.piso||25)+' %</div>'+(p.util_mostrador!=null&&p.util_mostrador<40?'<div class="dim">mostrador gana '+p.util_mostrador+' %</div>':'')+'</td>'+
    '<td class="num">'+money0(p.correcto)+(p.desc_max!=null&&p.desc_max<10?'<div class="dim">descuento máx. '+p.desc_max+' %</div>':'')+'</td><td><span class="sem '+e[0]+'"><i></i>'+e[1]+'</span></td></tr>'}).join('')+'</table></div>'+
  (vivo?'<p class="dim">Si una pieza se va a comprar nueva (por ejemplo sellos especiales), escriba en <b>Costo</b> lo que de verdad paga Refacciones, sin IVA y con flete (de MRO: su cotización menos 50 %, por ejemplo <b>328.56-50%</b>), y toque Recalcular.</p><label>Nota para Dirección (opcional)</label><textarea class="inp" id="auNo" placeholder="Ej. los K-35 se compran a MRO, cotización 6631"></textarea><div class="acts"><button class="btn ghost" id="auRe">Recalcular</button><button class="btn" id="auG">Guardar revisión y avisar a Dirección</button></div>':'');
 if(!vivo)return;
 box.querySelector('#auRe').onclick=function(){var k={};box.querySelectorAll('[data-cc]').forEach(function(i){var p=P.filter(function(x){return x.codigo===i.dataset.cc})[0];var t=String(i.value).replace(/[$,\s]/g,''),mm=t.match(/^([\d.]+)-([\d.]+)%$/),v=mm?Math.round(parseFloat(mm[1])*(1-parseFloat(mm[2])/100)*100)/100:parseFloat(t);if(!isNaN(v)&&p&&(p.costo_manual||Math.abs(v-(p.costo||0))>0.005))k[i.dataset.cc]=v});AUTO.costos=k;autoCorre()};
 box.querySelector('#auG').onclick=async function(){this.disabled=true;var r=await sb.rpc('ref_oleo_guardar',{num:AUTO.num,archivo:AUTO.archivo,costos:AUTO.costos,nota:box.querySelector('#auNo').value.trim()||null});
  if(r.error){this.disabled=false;return alert(r.error.message)}this.textContent='✓ Guardada · Dirección ya fue avisada';autoHist()};
}
async function autoHist(){var r=await sb.from('ref_oleo_autoriza').select('id,folio,veredicto,creado,subido_por,nota,archivo,resultado').order('creado',{ascending:false}).limit(40);var h=$('auH');if(!h)return;
 if(r.error){h.innerHTML='<div class="dim">'+esc(r.error.message)+'</div>';return}var L=r.data||[];
 if(!L.length){h.innerHTML='<div class="dim">Todavía no se ha revisado ninguna.</div>';return}
 h.innerHTML='<div class="tbl"><table><tr><th>Fecha</th><th>Cotización</th><th>Resultado</th><th class="num">Así como está</th><th class="num">Como debe quedar</th><th>Nota</th></tr>'+L.map(function(x){var c=x.resultado||{};return'<tr class="ck" data-h="'+x.id+'"><td>'+new Date(x.creado).toLocaleString('es-MX',{dateStyle:'short',timeStyle:'short'})+'</td><td><b>'+esc(x.folio)+'</b></td><td><span class="sem '+(x.veredicto==='ok'?'v':'r')+'"><i></i>'+(x.veredicto==='ok'?'Bien':(c.n_mal||'')+' por corregir')+'</span></td><td class="num">'+money0(c.tot_cot)+'</td><td class="num">'+money0(c.tot_correcto)+'</td><td class="dim">'+esc(x.nota||'')+'</td></tr>'}).join('')+'</table></div>';
 h.querySelectorAll('[data-h]').forEach(function(tr){tr.onclick=function(){var x=L.filter(function(y){return y.id==tr.dataset.h})[0];var o=modal('<span class="tag">Revisión guardada</span><div id="auV"></div><div class="acts">'+(x.archivo?'<button class="btn ghost" id="auA">Ver archivo</button>':'')+'<button class="btn" id="auX">Cerrar</button></div>',true);autoPinta(o.querySelector('#auV'),x.resultado||{},false);o.querySelector('#auX').onclick=function(){o.remove()};
  if(x.archivo)o.querySelector('#auA').onclick=async function(){var s=await sb.storage.from('intranet').createSignedUrl(x.archivo,300);if(s.data)window.open(s.data.signedUrl,'_blank')}}})}

// ================= Cotizaciones a Oleohidráulica =================
// Lee un PDF o Excel de cotización y encuentra su número (del nombre o del contenido) y la OT
async function detectaCot(f){var txt='';
 try{var ext=(f.name.split('.').pop()||'').toLowerCase();
  if(ext==='pdf'&&window.pdfjsLib){pdfjsLib.GlobalWorkerOptions.workerSrc='/pdfjs/pdf.worker.min.js';var doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise;for(var pg=1;pg<=Math.min(doc.numPages,4);pg++){var tc=await(await doc.getPage(pg)).getTextContent();txt+=tc.items.map(function(i){return i.str}).join(' ')+' '}}
  else if((ext==='xlsx'||ext==='xls'||ext==='csv')&&window.XLSX){var wb=XLSX.read(await f.arrayBuffer(),{type:'array'});wb.SheetNames.forEach(function(n){txt+=XLSX.utils.sheet_to_csv(wb.Sheets[n])+' '})}
 }catch(e){}
 txt=txt.replace(/\s+/g,' ');var nom=f.name.replace(/\.[^.]+$/,'');
 if(!detectaCot.C){var rc=await sb.rpc('ref_cots_recientes');detectaCot.C=rc.data||[]}var C=detectaCot.C;
 var existe=function(n){return C.filter(function(c){return String(c.folio)===String(n)})[0]};
 var cand=[],add=function(n){n=String(+n);if(n!=='NaN'&&cand.indexOf(n)<0)cand.push(n)},mm,re;
 re=/(\d{3,6})/g;while((mm=re.exec(nom)))add(mm[1]);
 re=/(?:cotizaci[oó]n|folio|cot)[^0-9]{0,20}(\d{3,6})/ig;while((mm=re.exec(txt)))add(mm[1]);
 var num=cand.filter(existe)[0];
 if(!num&&txt){var dinero=function(v){var a=Number(v).toFixed(2);return[a,Number(a).toLocaleString('en-US',{minimumFractionDigits:2})]};
  num=(C.filter(function(c){return new RegExp('\\b'+c.folio+'\\b').test(txt)&&dinero(c.total).concat(dinero(c.neto)).some(function(x){return txt.indexOf(x)>=0})})[0]||{}).folio}
 if(!num&&cand.length)num=cand[0];
 var otm=(nom+' '+txt).match(/\bO\.?\s?T\.?[\s\/\-_#:.]*(\d{3,5})\b/i),ot=null;
 if(otm){var ox=OTS.filter(function(x){return String(x.ot).replace(/\D/g,'')===otm[1]})[0];if(ox)ot=ox.ot}
 return{num:num||null,ot:ot,otNum:otm?otm[1]:null}}
// Subir una o muchas cotizaciones: se leen solas y se llenan con CONTPAQi
async function subirVarias(){await ots();detectaCot.C=null;
 var o=modal('<span class="tag">Refacciones</span><h3>Subir cotizaciones</h3><p class="dim">Escoja una o varias cotizaciones (PDF o Excel). El sistema lee el número de cada una y la llena sola con CONTPAQi: partidas, cantidades y precios. Si ya se había subido ese número, se guarda como <b>versión nueva</b> y la anterior queda guardada.</p>'+
  '<label>Comentarios para Paulin (opcional: si falta alguna pieza o hay otra opción que les pueda servir)</label><textarea class="inp" id="svC" placeholder="Ej. La pieza 3 no la tenemos; podemos ofrecer la misma en Viton"></textarea>'+
  '<div class="two"><div><label>¿Quién atiende? (opcional)</label><select class="inp" id="svA"><option value="">—</option>'+ATIENDE.map(function(n){return'<option>'+n+'</option>'}).join('')+'</select></div><div><label>Archivos</label><input class="inp" type="file" id="svF" multiple accept=".pdf,.xlsx,.xls,.csv"></div></div>'+
  '<div id="svR" style="margin-top:10px"></div><div class="acts"><button class="btn" id="svX">Cerrar</button></div>',true);
 o.querySelector('#svX').onclick=function(){o.remove();if(TAB==='cot')cotizaciones()};
 o.querySelector('#svF').onchange=async function(){var fs=[].slice.call(this.files),box=o.querySelector('#svR'),out=[];this.disabled=true;
  for(var i=0;i<fs.length;i++){var f=fs[i],res={archivo:f.name};box.innerHTML='<div class="dim">Leyendo '+(i+1)+' de '+fs.length+'…</div>'+tabla(out);
   try{var x=await detectaCot(f);if(!x.num)throw new Error('No encontré el número de cotización en el archivo ni en su nombre');res.num=x.num;
    var r=await sb.rpc('ref_cot_desde_cq',{num:x.num});var c=r.data;if(r.error)throw r.error;
    if(!c||c.no_encontrada)throw new Error('La cotización '+x.num+' todavía no llega de CONTPAQi'+(c&&c.ultima?' (la última es la '+c.ultima.folio+')':''));
    var d=new Date(),ruta='ref/cotizaciones/'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'/'+Date.now()+'_'+f.name.replace(/[^\w.\-]+/g,'_');
    var up=await sb.storage.from('intranet').upload(ruta,f);if(up.error)throw up.error;
    var s2=await sb.rpc('ref_cot_subir',{d:{numero:x.num,ot:x.ot||'',fecha:c.fecha?String(c.fecha).slice(0,10):null,cq_doc:c.id_doc,archivo:ruta,notas:o.querySelector('#svC').value.trim(),atiende:o.querySelector('#svA').value,
     partidas:(c.partidas||[]).map(function(p){return{producto_id:p.producto_id,codigo:p.codigo||'',descripcion:p.descripcion||'',cantidad:Number(p.cantidad)||1,precio:Math.round(Number(p.precio)*100)/100}})}});
    if(s2.error)throw s2.error;res.ok=s2.data;res.partidas=(c.partidas||[]).length;res.cancelada=c.cancelado}
   catch(e){res.error=e.message||String(e)}out.push(res)}
  box.innerHTML=tabla(out);this.disabled=false;this.value=''};
 function tabla(L){if(!L.length)return'';return'<div class="tbl"><table><thead><tr><th>Archivo</th><th>Cotización</th><th>OT</th><th class="num">Partidas</th><th class="num">Total sin IVA</th><th>Resultado</th></tr></thead><tbody>'+L.map(function(r){
  return'<tr><td>'+esc(r.archivo)+'</td><td>'+esc(r.num||'—')+'</td><td>'+(r.ok?(r.ok.ot?esc(r.ok.ot):'<span class="rf-neg">falta OT</span>'):'')+'</td><td class="num">'+(r.partidas!=null?r.partidas:'')+'</td><td class="num">'+(r.ok?money(r.ok.total):'')+'</td><td>'+(r.error?'<span class="rf-neg">'+esc(r.error)+'</span>':(r.ok.nueva?'✓ Nueva · enviada a Paulin':'✓ Versión '+r.ok.version+' · enviada a Paulin')+(r.cancelada?' · <b class="rf-neg">cancelada en CONTPAQi</b>':''))+'</td></tr>'}).join('')+'</tbody></table></div>'+
  (L.some(function(r){return r.ok&&!r.ok.ot})?'<p class="dim">Las que dicen "falta OT": ábralas en la lista y toque Editar para escribir la OT.</p>':'')}}
async function cotizaciones(){
 var r=await todo(function(a,b){return sb.from('ref_cotizaciones').select('*').order('fecha',{ascending:false}).order('id',{ascending:false}).range(a,b)});
 var D={};if(esDirR()){var x=await sb.rpc('ref_cots_dir');(x.data||[]).forEach(function(k){D[k.id]=k})}
 var c={todas:r.length,enviada:0,autorizada:0,rechazada:0,surtida:0,pendiente:0};r.forEach(function(q){c[q.estatus]++;if(q.revision==='pendiente')c.pendiente++});
 var L=r.filter(function(q){return CF==='todas'||(CF==='pendiente'?q.revision==='pendiente':q.estatus===CF)});
 var dir=esDirR();
 $('rbody').innerHTML='<div class="tool">'+[['todas','Todas'],dir?['pendiente','Precios por revisar']:null,['enviada','Enviadas'],['autorizada','Autorizadas por Oleo'],['rechazada','No autorizadas'],['surtida','Surtidas']].filter(Boolean).map(function(f){
   return'<button class="chip'+(CF===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+'<b>'+c[f[0]]+'</b></button>'}).join('')+'<span style="flex:1"></span><button class="btn ghost" id="cN">Capturar a mano</button><button class="btn" id="cV">Subir cotizaciones</button></div>'+
  '<p class="dim" style="margin:-4px 0 12px">Al guardarla le llega a Paulin en Ingeniería → Refacciones'+(dir?'. Dirección ve el costo de cada pieza y cuánto se le está cobrando de más a Oleo.':'.')+'</p>'+
  '<div class="tbl"><table><thead><tr><th>Fecha</th><th>Cotización</th><th>OT</th><th>Pidió</th><th class="num">Total</th>'+(dir?'<th class="num">Costo</th><th class="num">Diferencia</th><th>Precios</th>':'<th>Ingeniería</th>')+'<th>Estatus</th></tr></thead><tbody>'+
  (L.map(function(q){var d=D[q.id]||{},dif=Number(q.total)-Number(d.costo_total||0);
   return'<tr class="ck" data-c="'+q.id+'"><td>'+ff(q.fecha)+'</td><td><b>'+esc(q.numero)+'</b>'+(q.nota_dir?' <span class="st pa">Nota de Dirección</span>':'')+'</td><td>'+esc(q.ot||'—')+'</td><td>'+esc(q.solicitante)+'</td><td class="num">'+money(q.total)+'</td>'+
    (dir?'<td class="num">'+(d.costo_total>0?money(d.costo_total):'—')+'</td><td class="num">'+(d.costo_total>0?money(dif)+'<br><span class="dim">'+pct(dif/d.costo_total*100)+'</span>':'<span class="dim">sin costo</span>')+'</td><td><span class="rf-semx">'+(d.rojos?'<span class="r">'+d.rojos+' muy arriba</span>':'')+(d.amarillos?'<span class="a">'+d.amarillos+' arriba</span>':'')+(!d.rojos&&!d.amarillos&&d.costo_total>0?'<span class="v">bien</span>':'')+'</span></td>'
     :'<td>'+(q.visto_ing?'<span class="dim">Vista</span>':'<span class="st ab">Nueva</span>')+'</td>')+
    '<td>'+estCot(q.estatus)+'</td></tr>'}).join('')||'<tr><td colspan="9" class="dim">No hay cotizaciones.</td></tr>')+
  '</tbody></table></div>';
 $('rbody').querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){CF=b.dataset.f;cotizaciones()}});
 $('cN').onclick=function(){editarCot(null)};$('cV').onclick=subirVarias;
 $('rbody').querySelectorAll('[data-c]').forEach(function(tr){tr.onclick=function(){verCot(+tr.dataset.c)}});
}
function estCot(s){return{enviada:'<span class="st ab">Enviada</span>',autorizada:'<span class="st ac">Autorizada</span>',rechazada:'<span class="st re">No autorizada</span>',surtida:'<span class="st te">Surtida</span>'}[s]||s}
async function verCot(id){
 var dir=esDirR(),q,pp;
 if(dir){var r=await sb.rpc('ref_cot_detalle',{cid:id});q=r.data.cot;pp=r.data.partidas}
 else{q=(await sb.from('ref_cotizaciones').select('*').eq('id',id).single()).data;pp=(await sb.from('ref_cot_partidas').select('id,codigo,descripcion,cantidad,precio,producto_id').eq('cot_id',id).order('id')).data||[]}
 var exc=0,cst=0;pp.forEach(function(p){cst+=Number(p.cantidad)*Number(p.costo||0);if(p.semaforo==='r'&&p.costo>0&&!p.autorizado_por)exc+=p.cantidad*(p.precio-p.costo*(1+p.margen_max/100))});
 var o=modal('<span class="tag">Cotización a Oleohidráulica</span><h3>'+esc(q.numero)+'</h3><p class="dim">'+ff(q.fecha)+' · OT '+esc(q.ot||'—')+' · pidió '+esc(q.solicitante)+(nom(q.usuario)?' · subió '+esc(nom(q.usuario)):'')+(q.factura?' · factura CONTPAQi '+esc(q.factura):'')+(q.atiende?' · atiende <b>'+esc(q.atiende)+'</b>':'')+'</p>'+
  '<p>'+estCot(q.estatus)+(q.motivo_rechazo?' · '+esc(q.motivo_rechazo):'')+(q.visto_ing?' · <span class="dim">Ingeniería ya la vio</span>':' · <span class="dim">Ingeniería aún no la abre</span>')+'</p>'+
  (q.nota_dir&&!dir?'<div class="reco"><b>Nota de Dirección:</b> '+esc(q.nota_dir)+'</div>':'')+
  '<div class="tbl"><table><thead><tr><th>Clave</th><th>Pieza</th><th class="num">Cant.</th>'+(dir?'<th class="num">Costo</th>':'')+'<th class="num">Precio</th>'+(dir?'<th class="num">Diferencia</th><th>Margen</th>':'')+'</tr></thead><tbody>'+
  pp.map(function(p){return'<tr><td>'+esc(p.codigo)+'</td><td>'+esc(p.descripcion)+'</td><td class="num">'+num(p.cantidad)+'</td>'+(dir?'<td class="num">'+(p.costo?money(p.costo):'—')+'</td>':'')+'<td class="num">'+money(p.precio)+'</td>'+
   (dir?'<td class="num">'+(p.costo?money(p.cantidad*(p.precio-p.costo)):'—')+'</td><td>'+(p.autorizado_por?sem('v','Autorizó '+esc(p.autorizado_por)):p.semaforo==='g'?'<span class="dim">sin costo</span>':sem(p.semaforo,pct(p.margen)+' · máx '+pct(p.margen_max)))+(p.semaforo==='r'&&!p.autorizado_por?' <button class="btn ghost" data-au="'+p.id+'" style="padding:3px 9px;font-size:.75rem">Autorizar</button>':'')+'</td>':'')+'</tr>'}).join('')+
  '</tbody></table></div><div class="rf-tot"><span>Total (sin IVA)</span><b>'+money(q.total)+'</b></div>'+
  (dir&&cst>0?'<div class="rf-tot" style="font-size:.95rem"><span>Costo '+money(cst)+' · diferencia</span><b style="font-size:1.2rem">'+money(q.total-cst)+' ('+pct((q.total-cst)/cst*100)+')</b></div>':'')+
  (dir&&exc>0?'<div class="reco">Esta cotización trae <b>'+money(exc)+'</b> por arriba del margen permitido.</div>':'')+
  (dir?'<label class="dim" style="display:block;margin-top:12px">Nota para Refacciones (la ven al abrir la cotización)</label><textarea class="inp" id="qND" style="width:100%">'+esc(q.nota_dir||'')+'</textarea>':'')+
  (q.notas?'<div class="reco"><b>Comentarios de Refacciones:</b> '+esc(q.notas)+'</div>':'')+(q.version>1?'<div class="dim" style="margin-top:8px">Versión '+q.version+' · <a href="#" id="qVer">ver versiones anteriores</a></div><div id="qVL"></div>':'')+
  '<div class="acts">'+(q.archivo?'<button class="btn ghost" id="qA">Ver archivo</button>':'')+(dir?'<button class="btn ghost" id="qNG">Guardar nota</button>':'')+
   (q.estatus!=='surtida'?'<button class="btn ghost" id="qE">Editar</button><button class="btn ghost" id="qS">Marcar surtida</button>':'')+'<button class="btn" id="qX">Cerrar</button></div>',true);
 o.querySelector('#qX').onclick=function(){o.remove()};
 if(o.querySelector('#qA'))o.querySelector('#qA').onclick=async function(){var s2=await sb.storage.from('intranet').createSignedUrl(q.archivo,600);if(s2.data)window.open(s2.data.signedUrl,'_blank');else aviso('No se pudo abrir el archivo','err')};
 if(o.querySelector('#qE'))o.querySelector('#qE').onclick=function(){o.remove();editarCot(q,pp)};
 if(o.querySelector('#qVer'))o.querySelector('#qVer').onclick=async function(e){e.preventDefault();var v=await sb.from('ref_cot_versiones').select('*').eq('cot_id',id).order('version',{ascending:false});var L=v.data||[];
  o.querySelector('#qVL').innerHTML='<div class="tbl"><table><thead><tr><th>Versión</th><th>Subida</th><th class="num">Total sin IVA</th><th class="num">Partidas</th><th>Comentarios</th><th></th></tr></thead><tbody>'+L.map(function(x){return'<tr><td>'+x.version+'</td><td>'+fh(x.creado)+'</td><td class="num">'+money(x.total)+'</td><td class="num">'+((x.partidas||[]).length)+'</td><td>'+esc(x.notas||'')+'</td><td>'+(x.archivo?'<button class="btn ghost" data-va="'+esc(x.archivo)+'" style="padding:3px 9px">Archivo</button>':'')+'</td></tr>'}).join('')+'</tbody></table></div>';
  o.querySelectorAll('[data-va]').forEach(function(b){b.onclick=async function(){var s3=await sb.storage.from('intranet').createSignedUrl(b.dataset.va,600);if(s3.data)window.open(s3.data.signedUrl,'_blank')}})};
 if(o.querySelector('#qNG'))o.querySelector('#qNG').onclick=async function(){var r=await sb.rpc('ref_cot_nota',{cid:id,nota:o.querySelector('#qND').value});if(err(r))return;aviso('Nota guardada','ok');o.remove();cotizaciones()};
 if(o.querySelector('#qS'))o.querySelector('#qS').onclick=async function(){var f=prompt('Folio de la factura o remisión en CONTPAQi:');if(!f)return;
  var r=await sb.rpc('ref_surtir_cot',{cid:id,factura:f});if(err(r))return;aviso('Marcada como surtida','ok');o.remove();cotizaciones()};
 o.querySelectorAll('[data-au]').forEach(function(b){b.onclick=async function(){var rec=confirm('¿Recordar este margen para esta pieza en el futuro?\n\nAceptar = sí, la próxima vez no se marcará.\nCancelar = autorizar solo esta vez.');
  var r=await sb.rpc('ref_autorizar_partida',{pid:+b.dataset.au,recordar:rec});if(err(r))return;if(rec)await base(true);o.remove();verCot(id)}});
}
async function editarCot(q,pp0){
 await ots();var dir=esDirR();
 var rows=(pp0||[]).map(function(p){return{pid:p.producto_id,codigo:p.codigo,descripcion:p.descripcion,cantidad:Number(p.cantidad),precio:Number(p.precio)}});
 if(!rows.length)rows.push({pid:null,codigo:'',descripcion:'',cantidad:1,precio:''});
 var o=modal('<span class="tag">'+(q?'Editar':'Subir')+' cotización</span><h3>Cotización a Oleohidráulica</h3>'+
  '<div class="two"><div><label>Número de cotización (el de CONTPAQi)</label><div style="display:flex;gap:8px"><input class="inp" id="qN" value="'+esc(q?q.numero:'')+'" inputmode="numeric"><button class="btn ghost" id="qCQ" type="button" style="white-space:nowrap">Traer de CONTPAQi</button></div><small class="dim" id="qCQm"></small></div><div><label>OT a la que pertenece</label><input class="inp" id="qO" list="qotl" value="'+esc(q?q.ot:'')+'" placeholder="Número de OT"></div></div>'+
  '<div class="two"><div><label>Pidió</label><input class="inp" id="qP" value="'+esc(q?q.solicitante:'Paulin')+'"></div><div><label>Fecha en que se presenta</label><input class="inp" type="date" id="qF" value="'+(q?q.fecha:hoyStr())+'"></div></div>'+
  '<div class="two"><div><label>Fecha de entrega</label><input class="inp" type="date" id="qE" value="'+(q&&q.fecha_entrega?q.fecha_entrega:'')+'"></div><div><label>¿Quién atiende?</label><select class="inp" id="qAt"><option value="">— Elija —</option>'+ATIENDE.map(function(n){return'<option'+(q&&q.atiende===n?' selected':'')+'>'+n+'</option>'}).join('')+'</select></div></div>'+
  '<label>Archivo de la cotización (PDF o Excel)'+(q&&q.archivo?' · ya tiene uno; suba otro solo para reemplazarlo':'')+'</label><input class="inp" type="file" id="qArc" accept=".pdf,.xlsx,.xls,.jpg,.jpeg,.png">'+
  '<label>Partidas (precios sin IVA)</label><div class="tbl"><table class="rf-pp"><thead><tr><th style="width:130px">Clave</th><th>Descripción</th><th style="width:90px">Cant.</th><th style="width:120px">Precio unitario</th>'+(dir?'<th style="width:170px">Revisión (solo Dirección)</th>':'')+'<th></th></tr></thead><tbody id="qR"></tbody></table></div>'+
  '<div class="tool" style="margin-top:8px"><button class="btn ghost" id="qAdd">Agregar partida</button><span class="dim">Escriba la clave de CONTPAQi para traer la descripción.</span></div>'+
  '<div class="rf-tot"><span>Total</span><b id="qT">$0.00</b></div>'+
  '<label>Notas</label><textarea class="inp" id="qNo">'+esc(q?q.notas:'')+'</textarea>'+
  '<div class="acts"><button class="btn ghost" id="qC">Cancelar</button><button class="btn" id="qG">Guardar y enviar a Paulin y Dirección</button></div>'+
  '<datalist id="qotl">'+OTS.map(function(x){return'<option value="'+esc(x.ot)+'">'+esc((x.cliente||'')+(x.responsable?' · '+x.responsable:''))+'</option>'}).join('')+'</datalist><datalist id="qpl"></datalist>',true);
 o.querySelector('#qC').onclick=function(){o.remove()};
 var tb=o.querySelector('#qR');
 function pinta(){var t=0;tb.innerHTML=rows.map(function(r,i){var p=r.pid?prod(r.pid):null;t+=Number(r.cantidad||0)*Number(r.precio||0);var ev=dir&&p?evalua(p.costo,r.precio,p.margen_aut):null;
  return'<tr><td><input class="inp" list="qpl" data-k="codigo" data-i="'+i+'" value="'+esc(r.codigo)+'"></td><td><input class="inp" data-k="descripcion" data-i="'+i+'" value="'+esc(r.descripcion)+'"></td>'+
   '<td class="n"><input class="inp" type="number" step="any" data-k="cantidad" data-i="'+i+'" value="'+r.cantidad+'"></td><td class="n"><input class="inp" type="number" step="any" data-k="precio" data-i="'+i+'" value="'+r.precio+'"></td>'+
   (dir?'<td>'+(!ev||ev.s==='g'?'<span class="dim">sin costo</span>':sem(ev.s,'Costo '+money(p.costo)+' · '+pct(ev.m)))+'</td>':'')+'<td><button class="btn ghost" data-x="'+i+'" style="padding:4px 9px">×</button></td></tr>'}).join('');
  o.querySelector('#qT').innerHTML=money(t)}
 tb.addEventListener('input',function(e){var x=e.target;if(!x.dataset.k)return;var r=rows[+x.dataset.i];r[x.dataset.k]=x.value;
  if(x.dataset.k==='codigo')o.querySelector('#qpl').innerHTML=buscaP(x.value,15).map(function(p){return'<option value="'+esc(p.codigo)+'">'+esc(p.descripcion)+'</option>'}).join('')});
 tb.addEventListener('change',function(e){var x=e.target;if(!x.dataset.k)return;var r=rows[+x.dataset.i];
  if(x.dataset.k==='codigo'){var p=P.filter(function(p){return p.codigo.toLowerCase()===x.value.trim().toLowerCase()})[0];
   if(p){r.pid=p.id;r.codigo=p.codigo;r.descripcion=p.descripcion;if(!(Number(r.precio)>0)&&Number(p.precio)>0)r.precio=Number(p.precio)}else r.pid=null}
  setTimeout(pinta,0)});
 tb.addEventListener('click',function(e){var x=e.target.closest('[data-x]');if(x){rows.splice(+x.dataset.x,1);if(!rows.length)rows.push({pid:null,codigo:'',descripcion:'',cantidad:1,precio:''});pinta()}});
 var CQ=q&&q.cq_doc||null;
 async function traer(auto){var nu=o.querySelector('#qN').value.trim(),m=o.querySelector('#qCQm');if(!nu){if(!auto)aviso('Escriba el número de cotización','err');return}
  m.textContent='Buscando en CONTPAQi…';var r=await sb.rpc('ref_cot_desde_cq',{num:nu});var c=r.data;
  if(r.error||!c||c.no_encontrada){m.textContent=auto?'':'La cotización '+nu+' todavía no aparece en CONTPAQi'+(c&&c.ultima?' (la última que llegó es la '+c.ultima.folio+' del '+ff(c.ultima.fecha)+'; se copian cada minuto)':'')+'. Puede capturar las partidas a mano o intentar en un momento.';return}
  CQ=c.id_doc;rows=(c.partidas||[]).map(function(p){return{pid:p.producto_id,codigo:p.codigo||'',descripcion:p.descripcion||'',cantidad:Number(p.cantidad)||1,precio:Math.round(Number(p.precio)*100)/100}});
  if(!rows.length)rows.push({pid:null,codigo:'',descripcion:'',cantidad:1,precio:''});
  if(c.fecha)o.querySelector('#qF').value=String(c.fecha).slice(0,10);
  m.innerHTML='✓ Se llenó con la cotización de CONTPAQi: '+esc(c.cliente||'')+' · '+(c.partidas||[]).length+' partida(s) · '+money(c.neto)+' sin IVA'+(c.cancelado?' · <b class="rf-neg">cancelada en CONTPAQi</b>':'');pinta()}
 o.querySelector('#qCQ').onclick=function(){traer(false)};
 // Al elegir el archivo: lee el PDF o Excel, encuentra el número de cotización y la OT, y llena todo desde CONTPAQi
 async function leerArchivo(f){var m=o.querySelector('#qCQm');m.textContent='Leyendo el archivo…';var x=await detectaCot(f);
  if(x.ot&&!o.querySelector('#qO').value)o.querySelector('#qO').value=x.ot;
  if(!x.num){m.textContent='No encontré el número de cotización en el archivo. Escríbalo y toque "Traer de CONTPAQi".';return}
  o.querySelector('#qN').value=x.num;await traer(false);
  if(x.otNum&&!x.ot)m.innerHTML+=' · <span class="rf-neg">La OT '+esc(x.otNum)+' no está en el portal</span>';else if(!o.querySelector('#qO').value)m.innerHTML+=' · Falta escribir la OT.'}
 o.querySelector('#qArc').addEventListener('change',function(){var f=this.files[0];if(f)leerArchivo(f)});
 o.querySelector('#qN').addEventListener('change',function(){if(!rows.some(function(r){return r.codigo||r.descripcion}))traer(true)});
 o.querySelector('#qAdd').onclick=function(){rows.push({pid:null,codigo:'',descripcion:'',cantidad:1,precio:''});pinta()};
 o.querySelector('#qG').onclick=async function(){
  var nu=o.querySelector('#qN').value.trim(),ot=o.querySelector('#qO').value.trim();
  if(!nu)return aviso('Escriba el número de cotización','err');if(!ot)return aviso('Escriba la OT a la que pertenece','err');
  var R=rows.filter(function(r){return(r.descripcion||r.codigo)&&Number(r.precio)>0});if(!R.length)return aviso('Capture al menos una partida con precio','err');
  var otr=OTS.filter(function(x){return x.ot===ot})[0];
  var b=o.querySelector('#qG');b.disabled=true;
  var arch=q?q.archivo:'',f=o.querySelector('#qArc').files[0];
  if(f){var d=new Date(),ruta='ref/cotizaciones/'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'/'+Date.now()+'_'+f.name.replace(/[^\w.\-]+/g,'_');
   var up=await sb.storage.from('intranet').upload(ruta,f);if(up.error){b.disabled=false;return aviso('No se pudo subir el archivo: '+up.error.message,'err')}arch=ruta}
  var row={numero:nu,ot:ot,ot_id:otr?otr.id:null,solicitante:o.querySelector('#qP').value.trim()||'Paulin',fecha:o.querySelector('#qF').value||hoyStr(),fecha_entrega:o.querySelector('#qE').value||null,cq_doc:CQ,archivo:arch,notas:o.querySelector('#qNo').value,atiende:o.querySelector('#qAt').value||null};
  var cid;
  if(q){var u=await sb.from('ref_cotizaciones').update(row).eq('id',q.id);if(err(u)){b.disabled=false;return}cid=q.id;var dl=await sb.from('ref_cot_partidas').delete().eq('cot_id',cid);if(err(dl)){b.disabled=false;return}}
  else{var ins=await sb.from('ref_cotizaciones').insert(row).select('id').single();if(err(ins)){b.disabled=false;return}cid=ins.data.id}
  var ip=await sb.from('ref_cot_partidas').insert(R.map(function(r){return{cot_id:cid,producto_id:r.pid,codigo:r.codigo||'',descripcion:r.descripcion||r.codigo,cantidad:Number(r.cantidad)||1,precio:Number(r.precio)}}));
  if(err(ip)){b.disabled=false;return}
  var en=await sb.rpc('ref_cot_enviar',{cid:cid});b.disabled=false;if(err(en))return;
  aviso('Cotización guardada y enviada. Les llegó aviso a Paulin y a Dirección.','ok');o.remove();if(TAB==='cot')cotizaciones()};
 pinta();
}

// ================= Tablero (Refacciones ve piezas y número de ventas; Dirección además ve pesos) =================
var TB={p:'hoy',de:null,a:null},COL=['#F97316','#3B82F6','#22C55E','#EAB308','#A855F7','#06B6D4','#EC4899','#94A3B8'];
function rangoTB(){if(!esDirR()){var dd=TB.de||hoyStr();return[dd,dd]}var h=new Date(),f=function(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},a=f(h),d=new Date(h);
 if(TB.p==='hoy')return[a,a];if(TB.p==='sem'){d.setDate(d.getDate()-6);return[f(d),a]}if(TB.p==='mes')return[a.slice(0,8)+'01',a];
 if(TB.p==='30'){d.setDate(d.getDate()-29);return[f(d),a]}if(TB.p==='anio'){d.setFullYear(d.getFullYear()-1);d.setDate(d.getDate()+1);return[f(d),a]}return[TB.de||a,TB.a||a]}
function dona(L,campo,etq,fmt){L=(L||[]).filter(function(x){return Number(x[campo])>0});if(!L.length)return'<p class="dim">Sin datos en este periodo.</p>';
 var top=L.slice(0,7),resto=L.slice(7).reduce(function(s,x){return s+Number(x[campo])},0);if(resto>0){var o={};o[campo]=resto;o._n='Otros';top.push(o)}
 var tot=top.reduce(function(s,x){return s+Number(x[campo])},0),a=-Math.PI/2,R=70,r=44,cx=80,cy=80,path='';
 top.forEach(function(x,i){var v=Number(x[campo])/tot,a2=a+v*Math.PI*2-(top.length>1?0.012:0),lg=v>0.5?1:0,c=x._n?COL[7]:COL[i%7];
  if(top.length===1){path+='<circle cx="'+cx+'" cy="'+cy+'" r="'+((R+r)/2)+'" fill="none" stroke="'+c+'" stroke-width="'+(R-r)+'"/>'}
  else path+='<path fill="'+c+'" d="M'+(cx+R*Math.cos(a))+' '+(cy+R*Math.sin(a))+' A'+R+' '+R+' 0 '+lg+' 1 '+(cx+R*Math.cos(a2))+' '+(cy+R*Math.sin(a2))+' L'+(cx+r*Math.cos(a2))+' '+(cy+r*Math.sin(a2))+' A'+r+' '+r+' 0 '+lg+' 0 '+(cx+r*Math.cos(a))+' '+(cy+r*Math.sin(a))+'Z"><title>'+esc(x._n||etq(x))+': '+fmt(x[campo])+'</title></path>';
  a+=v*Math.PI*2});
 return'<div class="rf-dona"><svg viewBox="0 0 160 160" width="160" height="160" role="img">'+path+'<text x="80" y="76" text-anchor="middle" class="t1">'+fmt(tot)+'</text><text x="80" y="94" text-anchor="middle" class="t2">total</text></svg><div class="lg">'+
  top.map(function(x,i){return'<div><i style="background:'+(x._n?COL[7]:COL[i%7])+'"></i><span>'+esc(x._n||etq(x))+'</span><b>'+fmt(x[campo])+'</b><small>'+Math.round(Number(x[campo])/tot*100)+'%</small></div>'}).join('')+'</div></div>'}
function barras(L,campo,fmt){if(!L||!L.length)return'';var G=L;
 if(L.length>45){var m={};L.forEach(function(x){var k=String(x.dia).slice(0,7);m[k]=m[k]||{dia:k,ventas:0,piezas:0,neto:0};m[k].ventas+=Number(x.ventas);m[k].piezas+=Number(x.piezas);m[k].neto+=Number(x.neto||0)});G=Object.keys(m).sort().map(function(k){return m[k]})}
 var mx=Math.max.apply(null,G.map(function(x){return Number(x[campo])||0}))||1,MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
 function et(d){d=String(d);return d.length===7?MES[+d.slice(5,7)-1]+' '+d.slice(2,4):d.slice(8,10)+'/'+d.slice(5,7)}
 return'<div class="rf-bar">'+G.map(function(x){var v=Number(x[campo])||0;return'<div class="b" title="'+et(x.dia)+': '+fmt(v)+'"><span>'+(v?fmt(v):'')+'</span><i style="height:'+Math.max(v?3:0,v/mx*100)+'%"></i><small>'+et(x.dia)+'</small></div>'}).join('')+'</div>'}
async function tablero(){
 var dir=esDirR(),PP=dir?PER:TB.P||(TB.P={modo:'dia',ref:null}),rg=perRango(PP),myT=TAB;
 $('rbody').innerHTML=(dir?'':await estadoSync())+perNav(PP,'tbN',!dir,dir?'<button class="btn sm" id="tbRep" style="margin-left:auto">Generar reporte</button>':'')+'<div id="tbB"><div class="empty">Calculando…</div></div>';
 perBind(PP,'tbN',tablero);if($('tbRep'))$('tbRep').onclick=function(){generarReporte(rg)};
 var ant=null;if(dir){var dn=(pd(rg[1])-pd(rg[0]))/864e5+1,a0=pd(rg[0]);a0.setDate(a0.getDate()-dn);var a1=pd(rg[0]);a1.setDate(a1.getDate()-1);sb.rpc('ref_tablero',{desde:f2(a0),hasta:f2(a1)}).then(function(x){ant=x.data&&x.data.resumen;var e=document.getElementById('tbCmp');if(e&&ant)e.innerHTML='Periodo anterior: '+money0(ant.neto)+' '+pctCambio(e.dataset.v,ant.neto)})}
 var r=await sb.rpc('ref_tablero',{desde:rg[0],hasta:rg[1]});if(TAB!==myT||!$('tbB'))return;var X=r.data;
 if(r.error||!X){$('tbB').innerHTML='<div class="empty">No se pudo calcular: '+esc(r.error?r.error.message:'')+'</div>';return}
 var R=X.resumen,dias=X.por_dia||[],pe=R.neto!=null,ut=R.neto!=null&&R.costo>0?Number(R.neto_con_costo!=null?R.neto_con_costo:R.neto)-R.costo:null,bas=Number(R.neto_con_costo!=null?R.neto_con_costo:R.neto);
 function pz(n){return num(n)}
 $('tbB').innerHTML='<div class="kpis">'+
   '<div class="kpi"><p>Ventas</p><h3>'+num(R.ventas)+'</h3><small>notas / remisiones en CONTPAQi</small></div>'+
   '<div class="kpi"><p>Piezas vendidas</p><h3>'+num(R.piezas)+'</h3><small>'+(R.ventas?num(Math.round(R.piezas/R.ventas*10)/10)+' por venta':'—')+'</small></div>'+
   (pe?'<div class="kpi"><p>Vendido (sin IVA)</p><h3>'+money(R.neto)+'</h3><small>'+(R.ventas?money0(R.neto/R.ventas)+' por venta':'—')+'</small>'+(dir?'<small id="tbCmp" data-v="'+R.neto+'" style="display:block"></small>':'')+'</div><div class="kpi"><p>Utilidad</p><h3>'+(ut==null?'—':money(ut))+'</h3><small>'+(ut!=null&&bas>0?pct(ut/bas*100)+' sobre lo vendido con último precio de compra':'')+(Number(R.neto_sin_costo)>0?'<br>'+money(R.neto_sin_costo)+' vendidos sin compra registrada en CONTPAQi (no entran)':'')+'</small></div>':
    '<div class="kpi"><p>Piezas sin movimiento</p><h3>'+num(X.sin_mov_total)+'</h3><small>con existencia y sin venta en 6 meses</small></div><div class="kpi"><p>En o debajo del mínimo</p><h3>'+num(X.bajo_minimo)+'</h3><small>piezas por resurtir</small></div>')+
  '</div>'+(dias.length>1?'<div class="ch" style="margin-bottom:14px"><h4>'+(pe?'Vendido por '+(dias.length>45?'mes':'día'):'Piezas vendidas por '+(dias.length>45?'mes':'día'))+'</h4>'+barras(dias,pe?'neto':'piezas',pe?function(v){return v>=1000?'$'+Math.round(v/1000)+'k':money0(v)}:pz)+'</div>':'')+
  '<div class="charts">'+
   '<div class="ch"><h4>Lo más vendido (piezas)</h4>'+dona(X.top,'piezas',function(x){return x.codigo+' · '+x.descripcion},pz)+'</div>'+
   '<div class="ch"><h4>Ventas por persona de mostrador</h4>'+dona(X.vendedores,'ventas',function(x){return x.nombre},pz)+'</div>'+
  '</div><div class="charts">'+
   '<div class="ch"><h4>Quién vende más</h4><div class="tbl" style="border:0"><table><thead><tr><th>Persona</th><th class="num">Ventas</th><th class="num">Piezas</th>'+(pe?'<th class="num">Vendido</th>':'')+'</tr></thead><tbody>'+
    ((X.vendedores||[]).map(function(v,i,L){var mx=L[0]?Number(L[0].ventas):1;return'<tr><td>'+esc(v.nombre)+'<div class="rf-mini"><i style="width:'+Math.round(v.ventas/mx*100)+'%"></i></div></td><td class="num">'+num(v.ventas)+'</td><td class="num">'+num(v.piezas)+'</td>'+(pe?'<td class="num">'+money(v.neto)+'</td>':'')+'</tr>'}).join('')||'<tr><td colspan="4" class="dim">Sin ventas.</td></tr>')+'</tbody></table></div></div>'+
   '<div class="ch"><h4>Más movido</h4><div class="tbl" style="border:0"><table><thead><tr><th>Pieza</th><th class="num">Piezas</th><th class="num">Veces</th>'+(pe?'<th class="num">Vendido</th><th class="num">Utilidad</th>':'')+'</tr></thead><tbody>'+
    ((X.top||[]).map(function(t){return'<tr><td><b>'+esc(t.codigo)+'</b> '+esc(t.descripcion)+'</td><td class="num">'+num(t.piezas)+'</td><td class="num">'+num(t.veces)+'</td>'+(pe?'<td class="num">'+money(t.neto)+'</td><td class="num '+(Number(t.utilidad)<0?'rf-neg':'')+'">'+money(t.utilidad)+'</td>':'')+'</tr>'}).join('')||'<tr><td colspan="5" class="dim">Sin ventas.</td></tr>')+'</tbody></table></div></div>'+
  '</div><div class="charts">'+
   '<div class="ch"><h4>Menos movido (se vendió poco)</h4><div class="tbl" style="border:0"><table><thead><tr><th>Pieza</th><th class="num">Piezas</th><th class="num">Veces</th></tr></thead><tbody>'+
    ((X.menos||[]).map(function(t){return'<tr><td><b>'+esc(t.codigo)+'</b> '+esc(t.descripcion)+'</td><td class="num">'+num(t.piezas)+'</td><td class="num">'+num(t.veces)+'</td></tr>'}).join('')||'<tr><td colspan="3" class="dim">Sin ventas.</td></tr>')+'</tbody></table></div></div>'+
   '<div class="ch"><h4>Sin movimiento: hay existencia y no se vende hace 6 meses</h4><p class="dim">'+num(X.sin_mov_total)+' pieza(s) en total'+(pe?'; ordenadas por dinero detenido':'')+'.</p><div class="tbl" style="border:0;max-height:420px"><table><thead><tr><th>Pieza</th><th class="num">Hay</th><th>Última venta</th>'+(pe?'<th class="num">Dinero detenido</th>':'')+'</tr></thead><tbody>'+
    ((X.sin_movimiento||[]).map(function(t){return'<tr><td><b>'+esc(t.codigo)+'</b> '+esc(t.descripcion)+'</td><td class="num">'+num(t.existencia)+'</td><td>'+(t.ultima_venta?ff(t.ultima_venta):'nunca')+'</td>'+(pe?'<td class="num">'+(t.valor!=null?money(t.valor):'—')+'</td>':'')+'</tr>'}).join('')||'<tr><td colspan="4" class="dim">Nada.</td></tr>')+'</tbody></table></div></div>'+
  '</div>';
 var mo=document.createElement('div');mo.id='tbMO';$('tbB').insertBefore(mo,$('tbB').children[1]||null);mostradorOleo(rg,dir);
 if(dir){var gx=document.createElement('div');gx.id='tbG';$('tbB').insertBefore(gx,$('tbB').children[1]||null);gastosCard(rg);var px=document.createElement('div');px.id='tbPR';$('tbB').insertBefore(px,gx.nextSibling);precioReal(rg)}
}

// ================= Inicio de Refacciones (Dirección): lo que necesita atención, ventas y a dónde ir =================
function mI(n){return'$'+Math.round(Number(n)||0).toLocaleString('es-MX')}
function mK(n){n=Number(n)||0;return n>=1e6?'$'+(n/1e6).toLocaleString('es-MX',{maximumFractionDigits:2})+' M':n>=1e4?'$'+Math.round(n/1e3).toLocaleString('es-MX')+' mil':mI(n)}
var GRP=[['publico','Mostrador · público en general','#3B82F6'],['clientes','Mostrador · clientes con nombre','#22C55E'],['oleo','Oleohidráulica','#F97316']];
function irTab(t){TAB=t;render(A);window.scrollTo(0,0)}
function xlsDe(nombre,cols,rows){if(!window.XLSX){alert('No se pudo cargar Excel.');return}var ws=XLSX.utils.aoa_to_sheet([cols.map(function(c){return c[1]})].concat(rows.map(function(r){return cols.map(function(c){var v=r[c[0]];return c[0]==='fecha'||c[0]==='ult'||c[0]==='ultima_venta'?ff(v):v==null?'':v})})));var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Datos');XLSX.writeFile(wb,nombre+'.xlsx')}
// tabla en ventana: cols = [campo, título, 'n' si es número, formato opcional]
function modalTabla(tag,titulo,sub,cols,rows,onRow,xls){
 var o=modal('<span class="tag">'+esc(tag)+'</span><h3>'+esc(titulo)+'</h3>'+(sub?'<p class="dim" style="margin:-4px 0 12px">'+sub+'</p>':'')+
  (rows.length>12?'<input class="inp" id="mtQ" placeholder="Buscar…" style="margin-bottom:10px;max-width:320px">':'')+
  '<div class="tbl" style="max-height:62vh"><table><thead><tr>'+cols.map(function(c){return'<th'+(c[2]==='n'?' class="num"':'')+'>'+esc(c[1])+'</th>'}).join('')+'</tr></thead><tbody id="mtB"></tbody></table></div>'+
  '<div class="acts" style="margin-top:14px">'+(xls?'<button class="btn ghost" id="mtX">Descargar Excel</button>':'')+'<span style="flex:1"></span><button class="btn" id="mtC">Cerrar</button></div>',true);
 function pinta(q){q=String(q||'').toLowerCase();var L=q?rows.filter(function(r){return cols.some(function(c){return String(r[c[0]]==null?'':r[c[0]]).toLowerCase().indexOf(q)>=0})}):rows;
  o.querySelector('#mtB').innerHTML=L.map(function(r,i){return'<tr'+(onRow?' class="ck" data-i="'+rows.indexOf(r)+'"':'')+'>'+cols.map(function(c){var v=c[3]?c[3](r):r[c[0]];return'<td'+(c[2]==='n'?' class="num"':'')+'>'+(c[4]?v:esc(v==null?'':v))+'</td>'}).join('')+'</tr>'}).join('')||'<tr><td colspan="'+cols.length+'" class="dim">Nada.</td></tr>'}
 pinta('');var q=o.querySelector('#mtQ');if(q)q.oninput=function(){pinta(this.value)};
 o.querySelector('#mtC').onclick=function(){o.remove()};if(xls)o.querySelector('#mtX').onclick=function(){xlsDe(xls,cols,rows)};
 if(onRow)o.querySelector('#mtB').onclick=function(e){var tr=e.target.closest('tr[data-i]');if(tr)onRow(rows[+tr.dataset.i])};
 return o}
async function ventasModal(rg,g,titulo){
 var L=[];for(var i=0;i<GRP.length;i++){if(g&&GRP[i][0]!==g)continue;var r=await sb.rpc('ref_ventas_lista',{desde:rg[0],hasta:rg[1],grupo:GRP[i][0]});(r.data||[]).forEach(function(x){x.g=GRP[i][1];L.push(x)})}
 L.sort(function(a,b){return a.fecha<b.fecha?1:a.fecha>b.fecha?-1:b.id-a.id});var t=L.reduce(function(s,x){return s+Number(x.total)},0);
 modalTabla('Ventas',titulo,(rg[0]===rg[1]?ff(rg[0]):ff(rg[0])+' al '+ff(rg[1]))+' · '+num(L.length)+' venta(s) · <b>'+money0(t)+' con IVA</b>. Toque una venta para ver sus piezas.',
  (rg[0]===rg[1]?[]:[['fecha','Fecha','',function(r){return ff(r.fecha)}]]).concat([['folio','Remisión'],['cliente','Cliente']]).concat(g?[]:[['g','Tipo']]).concat([['total','Total con IVA','n',function(r){return money0(r.total)}]]),L,function(r){verDoc(r.id)},'Ventas '+rg[0]+(rg[0]===rg[1]?'':'_'+rg[1]))}
function grafVentas(dias,rg){
 var D={};dias.forEach(function(x){var k=String(x.fecha);(D[k]=D[k]||{})[x.g]=Number(x.neto)*1.16});var F=Object.keys(D).sort(),porMes=false;
 if(F.length>62){porMes=true;var M={};F.forEach(function(f){var k=f.slice(0,7);M[k]=M[k]||{};GRP.forEach(function(g){M[k][g[0]]=(M[k][g[0]]||0)+(D[f][g[0]]||0)})});D=M;F=Object.keys(M).sort()}
 if(!F.length)return'<p class="dim">Sin ventas en este periodo.</p>';
 var tot=F.map(function(f){return GRP.reduce(function(s,g){return s+(D[f][g[0]]||0)},0)}),mx=Math.max.apply(null,tot)||1,paso=Math.pow(10,Math.floor(Math.log10(mx)));
 [1,2,2.5,5,10].some(function(m){if(mx/(paso*m)<=5){paso*=m;return true}});var top=Math.ceil(mx/paso)*paso,MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'],DS=['dom','lun','mar','mié','jue','vie','sáb'];
 var et=function(f){return porMes?MES[+f.slice(5,7)-1]+' '+f.slice(2,4):f.slice(8,10)},sub=function(f){return porMes?'':DS[new Date(f+'T12:00:00').getDay()]};
 var lin='';for(var v=0;v<=top+0.1;v+=paso)lin+='<div class="ig-l" style="bottom:'+(v/top*100)+'%"><span>'+mK(v)+'</span></div>';
 var h='<div class="ig"><div class="ig-y">'+lin+'</div><div class="ig-s"><div class="ig-b" style="min-width:'+(F.length*(porMes?34:18))+'px">'+F.map(function(f,i){
   var seg=GRP.map(function(g){var x=D[f][g[0]]||0;return x?'<i style="height:'+(x/top*100)+'%;background:'+g[2]+'"></i>':''}).join('');
   return'<div class="ig-c" data-f="'+f+'" data-t="'+tot[i]+'"><div class="ig-st">'+seg+'</div><small>'+et(f)+'<em>'+sub(f)+'</em></small></div>'}).join('')+'</div></div><div class="ig-tt" id="igT"></div></div>'+
  '<div class="ig-lg">'+GRP.map(function(g){return'<span><i style="background:'+g[2]+'"></i>'+g[1]+'</span>'}).join('')+'<span class="dim" style="margin-left:auto">Toque una barra para ver las ventas de ese '+(porMes?'mes':'día')+'</span></div>';
 setTimeout(function(){var b=document.querySelector('.ig'),tt=$('igT');if(!b)return;var sc=b.querySelector('.ig-s');if(sc)sc.scrollLeft=sc.scrollWidth;
  b.addEventListener('mousemove',function(e){var c=e.target.closest('.ig-c');if(!c){tt.style.display='none';return}var f=c.dataset.f,x=D[f];
   tt.innerHTML='<b>'+(porMes?MES[+f.slice(5,7)-1]+' '+f.slice(0,4):DS[new Date(f+'T12:00:00').getDay()]+' '+ff(f))+'</b>'+GRP.map(function(g){return'<div><i style="background:'+g[2]+'"></i>'+g[1].replace('Mostrador · ','')+'<span>'+mI(x[g[0]]||0)+'</span></div>'}).join('')+'<div class="tt-t">Total<span>'+mI(c.dataset.t)+'</span></div>';
   tt.style.display='block';var r=b.getBoundingClientRect(),cx=e.clientX-r.left;tt.style.left=Math.min(Math.max(cx-90,0),r.width-190)+'px'});
  b.addEventListener('mouseleave',function(){tt.style.display='none'});
  b.addEventListener('click',function(e){var c=e.target.closest('.ig-c');if(!c)return;var f=c.dataset.f,r2=porMes?[f+'-01',f2(new Date(+f.slice(0,4),+f.slice(5,7),0))]:[f,f];if(r2[1]>rg[1])r2[1]=rg[1];if(r2[0]<rg[0])r2[0]=rg[0];ventasModal(r2,null,'Ventas del '+(porMes?MES[+f.slice(5,7)-1]+' '+f.slice(0,4):ff(f)))})},0);
 return h}
function donaG(G){var tot=GRP.reduce(function(s,g){return s+Number((G[g[0]]||{}).neto||0)},0);if(!tot)return'<p class="dim">Sin ventas.</p>';
 var a=-Math.PI/2,R=70,r=46,c=80,p='';GRP.forEach(function(g){var v=Number((G[g[0]]||{}).neto||0)/tot;if(!v)return;var a2=a+v*Math.PI*2-0.015,lg=v>0.5?1:0;
  p+='<path data-g="'+g[0]+'" class="ck" fill="'+g[2]+'" d="M'+(c+R*Math.cos(a))+' '+(c+R*Math.sin(a))+' A'+R+' '+R+' 0 '+lg+' 1 '+(c+R*Math.cos(a2))+' '+(c+R*Math.sin(a2))+' L'+(c+r*Math.cos(a2))+' '+(c+r*Math.sin(a2))+' A'+r+' '+r+' 0 '+lg+' 0 '+(c+r*Math.cos(a))+' '+(c+r*Math.sin(a))+'Z"></path>';a+=v*Math.PI*2});
 return'<div class="ig-dn"><svg viewBox="0 0 160 160" width="150" height="150">'+p+'<text x="80" y="78" text-anchor="middle" class="t1">'+mK(tot*1.16)+'</text><text x="80" y="96" text-anchor="middle" class="t2">con IVA</text></svg><div class="ig-dl">'+
  GRP.map(function(g){var x=G[g[0]]||{neto:0,ventas:0};return'<div class="ck" data-g="'+g[0]+'"><i style="background:'+g[2]+'"></i><span>'+g[1]+'<small>'+num(x.ventas)+' ventas · ticket '+(x.ventas?mI(x.neto*1.16/x.ventas):'—')+'</small></span><b>'+mI(x.neto*1.16)+'<small>'+Math.round(Number(x.neto)/tot*100)+' %</small></b></div>'}).join('')+'</div></div>'}
async function inicioDir(){
 var PP=PER,rg=perRango(PP),myT=TAB,un=rg[0]===rg[1];
 $('rbody').innerHTML='<div id="inS"></div>'+perNav(PP,'inN',false,'<span style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap"><button class="btn sm" id="inRes">Cómo va la refaccionaria</button><button class="btn sm ghost" id="inRep">Reporte del periodo</button></span>')+'<div id="inB"><div class="empty">Calculando…</div></div>';
 perBind(PP,'inN',inicioDir);$('inRep').onclick=function(){generarReporte(rg)};$('inRes').onclick=resumenDir;
 estadoSync().then(function(h){if($('inS'))$('inS').innerHTML=h});
 var dn=(pd(rg[1])-pd(rg[0]))/864e5+1,a0=pd(rg[0]);a0.setDate(a0.getDate()-dn);var a1=pd(rg[0]);a1.setDate(a1.getDate()-1);
 var Q=await Promise.all([sb.rpc('ref_ventas_grupos',{desde:rg[0],hasta:rg[1]}),sb.rpc('ref_ventas_grupos',{desde:f2(a0),hasta:f2(a1)}),sb.rpc('ref_tablero',{desde:rg[0],hasta:rg[1]}),sb.rpc('ref_inicio'),sb.rpc('ref_clientes',{desde:rg[0],hasta:rg[1]}),sb.rpc('ref_precio_avisos_lista'),window.REQ?REQ.pendRef(A).catch(function(){return 0}):0,sb.rpc('ref_oleo_cxc')]);
 if(TAB!==myT||!$('inB'))return;
 var V=Q[0].data||{},VA=Q[1].data||{},T=Q[2].data||{},I=Q[3].data||{},C=Q[4].data||{},PA=(Q[5].data||[]).filter(function(a){return a.estado==='pendiente'&&(a.tipo==='nueva'?!(a.lista>0):a.sugerido>a.lista+0.005)}).length,RQ=Number(Q[6])||0,CX=((Q[7]||{}).data||{}).res||{};
 var G={},GA={};(V.grupos||[]).forEach(function(g){G[g.g]=g});(VA.grupos||[]).forEach(function(g){GA[g.g]=g});
 var neto=GRP.reduce(function(s,g){return s+Number((G[g[0]]||{}).neto||0)},0),netoA=GRP.reduce(function(s,g){return s+Number((GA[g[0]]||{}).neto||0)},0),nv=GRP.reduce(function(s,g){return s+Number((G[g[0]]||{}).ventas||0)},0);
 var R=T.resumen||{},bas=Number(R.neto_con_costo||0),ut=bas>0&&R.costo>0?bas-Number(R.costo):null;
 var dO=V.ult_oleo?Math.round((new Date(new Date().toDateString())-new Date(V.ult_oleo+'T00:00:00'))/864e5):null;
 // ---- lo que necesita atención
 var AT=[
  ['bc','r',(I.bajo_costo||{}).n,'Precio de mostrador abajo del costo','Se pierde dinero en cada venta. Toque para ver cuáles y cuánto.'],
  ['cxc','r',CX.n_venc,'Facturas de Oleo vencidas','Oleo debe '+mI(CX.vencido)+' con IVA con más de 30 días de crédito. Toque para ver la cobranza y subir comprobantes.'],
  ['cxp','a',CX.n_pronto,'Facturas de Oleo que vencen en 7 días',mI(CX.pronto)+' con IVA.'],
  ['req','a',RQ,'Requisiciones de Ingeniería por contestar','Paulin y los ingenieros esperan cotización.'],
  ['pre','a',PA,'Aumentos de costo por revisar','Compras que subieron de precio y el mostrador no se ha ajustado.'],
  ['cot','a',I.cot_pend,'Cotizaciones a Oleo esperando su autorización','Precios muy arriba que necesitan su visto bueno.'],
  ['ole','a',dO!=null&&dO>=2?dO:0,'Días sin registrar ventas a Oleo','Última venta a Oleo: '+(V.ult_oleo?ff(V.ult_oleo):'—')+'. Si ya se entregaron piezas, hay que capturarlas.'],
  ['bor','a',(I.borradas||{}).n,'Piezas borradas en CONTPAQi que se siguen vendiendo','Hay que reactivarlas para que tengan precio Oleo y datos correctos.'],
  ['min','g',T.bajo_minimo,'Piezas en o debajo del mínimo','Por resurtir.'],
  ['av','g',(I.avisos||{}).n,'Avisos de Refacciones sin leer','Toque para verlos y abrir cada documento.']].filter(function(x){return Number(x[2])>0});
 var atH=AT.length?'<div class="in-at">'+AT.map(function(x){return'<button class="in-a '+x[1]+'" data-a="'+x[0]+'"><b>'+num(x[2])+'</b><span><strong>'+x[3]+'</strong><small>'+x[4]+'</small></span><em>Ver →</em></button>'}).join('')+'</div>':'<div class="reco" style="border-color:rgba(34,197,94,.4);background:rgba(34,197,94,.06)">✓ Todo en orden: no hay pendientes.</div>';
 // ---- números del periodo
 var cmp=netoA>0?(neto-netoA)/netoA*100:null;
 var kp='<div class="in-k">'+
  '<button class="in-kp ck" data-k="ventas"><p>Vendido</p><h3>'+mI(neto*1.16)+'</h3><small>con IVA · '+mI(neto)+' sin IVA</small>'+(cmp!=null?'<span class="in-cmp '+(cmp>=0?'up':'dn')+'">'+(cmp>=0?'▲ ':'▼ ')+Math.abs(Math.round(cmp))+' % vs periodo anterior ('+mI(netoA*1.16)+')</span>':'')+'</button>'+
  '<button class="in-kp ck" data-k="det"><p>Ganancia</p><h3>'+(ut!=null?mI(ut):'—')+'</h3><small>'+(ut!=null?Math.round(ut/bas*100)+' % de margen · la ganancia se calcula sin IVA':'falta precio de compra')+'</small>'+(Number(R.neto_sin_costo)>0?'<span class="in-cmp">'+mI(R.neto_sin_costo*1.16)+' vendidos sin compra registrada no entran</span>':'')+'</button>'+
  '<button class="in-kp ck" data-k="ventas"><p>Ventas</p><h3>'+num(nv)+'</h3><small>ticket promedio '+(nv?mI(neto*1.16/nv):'—')+' con IVA</small><span class="in-cmp">'+num(R.piezas)+' piezas</span></button>'+
  '<button class="in-kp ck" data-k="oleo"><p>Oleohidráulica</p><h3>'+mI(Number((G.oleo||{}).neto||0)*1.16)+'</h3><small>con IVA · '+num((G.oleo||{}).ventas||0)+' ventas</small><span class="in-cmp">'+(neto?Math.round(Number((G.oleo||{}).neto||0)/neto*100):0)+' % de lo vendido</span></button>'+
 '</div>';
 var TOP=(T.top_importe||[]).slice(0,8),CL=(C.top||[]).filter(function(x){return!/oleohidr/i.test(x.cliente)}).slice(0,8),VE=(T.vendedores||[]).slice().sort(function(a,b){return Number(b.neto)-Number(a.neto)}),SM=T.sin_movimiento||[],smV=SM.reduce(function(s,x){return s+Number(x.valor||0)},0);
 $('inB').innerHTML=
  '<h4 class="in-h">Necesita su atención</h4>'+atH+
  '<h4 class="in-h">'+(un?'Hoy':'El periodo')+' en números <span class="dim">· todo con IVA salvo la ganancia</span></h4>'+kp+
  (un?'':'<div class="ch in-c"><h4>Ventas por '+(dn>62?'mes':'día')+'</h4>'+grafVentas(V.por_dia||[],rg)+'</div>')+
  '<div class="in-2">'+
   '<div class="ch in-c"><h4>¿De dónde viene el dinero?</h4>'+donaG(G)+'</div>'+
   '<div class="ch in-c"><h4>Quién vende <span class="dim">· mostrador</span></h4><div class="tbl" style="border:0"><table><thead><tr><th>Persona</th><th class="num">Ventas</th><th class="num">Vendido con IVA</th></tr></thead><tbody>'+
    (VE.map(function(v){var mx=VE[0]?Number(VE[0].neto):1;return'<tr><td><b>'+esc(v.nombre&&v.nombre!=='null'?v.nombre:'Sin usuario')+'</b><div class="rf-mini"><i style="width:'+Math.round(Number(v.neto)/mx*100)+'%"></i></div></td><td class="num">'+num(v.ventas)+'</td><td class="num">'+mI(v.neto*1.16)+'</td></tr>'}).join('')||'<tr><td colspan="3" class="dim">Sin ventas.</td></tr>')+'</tbody></table></div></div>'+
  '</div><div class="in-2">'+
   '<div class="ch in-c"><h4>Lo que más dinero dejó</h4><div class="tbl" style="border:0"><table><thead><tr><th>Pieza</th><th class="num">Piezas</th><th class="num">Vendido con IVA</th><th class="num">Ganancia</th></tr></thead><tbody>'+
    (TOP.map(function(t){return'<tr><td><b>'+esc(t.codigo)+'</b> <span class="dim">'+esc(t.descripcion)+'</span></td><td class="num">'+num(t.piezas)+'</td><td class="num">'+mI(t.neto*1.16)+'</td><td class="num'+(Number(t.utilidad)<0?' rf-neg':'')+'">'+mI(t.utilidad)+'</td></tr>'}).join('')||'<tr><td colspan="4" class="dim">Sin ventas.</td></tr>')+'</tbody></table></div></div>'+
   '<div class="ch in-c"><h4>Clientes que más compran <span class="dim">· sin Oleo ni público</span></h4><div class="tbl" style="border:0"><table><thead><tr><th>Cliente</th><th class="num">Compras</th><th class="num">Compró con IVA</th></tr></thead><tbody>'+
    (CL.map(function(x){return'<tr class="ck" data-c="'+esc(x.cod_cliente)+'"><td><b>'+esc(x.cliente)+'</b></td><td class="num">'+num(x.compras)+'</td><td class="num">'+mI(x.neto*1.16)+'</td></tr>'}).join('')||'<tr><td colspan="3" class="dim">Sin ventas.</td></tr>')+'</tbody></table></div><div class="in-mas"><a data-k="cli">Ver todos los clientes →</a></div></div>'+
  '</div>'+
  '<div class="ch in-c"><h4>Dinero detenido <span class="dim">· piezas con existencia que no se venden hace 6 meses</span></h4><p class="dim">'+num(T.sin_mov_total)+' piezas. Las '+SM.length+' con más dinero suman <b>'+mI(smV)+'</b> a costo.</p><div class="tbl" style="border:0;max-height:330px"><table><thead><tr><th>Pieza</th><th class="num">Hay</th><th>Última venta</th><th class="num">A costo</th></tr></thead><tbody>'+
   (SM.slice(0,12).map(function(t){return'<tr><td><b>'+esc(t.codigo)+'</b> <span class="dim">'+esc(t.descripcion)+'</span></td><td class="num">'+num(t.existencia)+'</td><td>'+(t.ultima_venta?ff(t.ultima_venta):'nunca')+'</td><td class="num">'+(t.valor!=null?mI(t.valor):'—')+'</td></tr>'}).join('')||'<tr><td colspan="4" class="dim">Nada.</td></tr>')+'</tbody></table></div>'+(SM.length>12?'<div class="in-mas"><a data-k="sm">Ver las '+SM.length+' →</a></div>':'')+'</div>'+
  '<div id="tbPR"></div><div id="tbG"></div>';
 precioReal(rg);gastosCard(rg);
 // ---- clics
 $('inB').onclick=function(e){
  var a=e.target.closest('[data-a]'),k=e.target.closest('[data-k]'),g=e.target.closest('[data-g]'),c=e.target.closest('[data-c]');
  if(a){var t=a.dataset.a;
   if(t==='bc'){var L=(I.bajo_costo||{}).lista||[];modalTabla('Pierde dinero','Precio de mostrador abajo del costo',num(L.length)+' piezas. El costo es la última compra registrada en CONTPAQi, con IVA. Ordenadas por lo que se pierde en cada pieza.',
     [['clave','Clave','',function(r){return r.clave||'(sin clave)'}],['nombre','Pieza'],['mostrador','Mostrador con IVA','n',function(r){return money0(r.mostrador)}],['costo','Costo con IVA','n',function(r){return money0(r.costo)}],['pierde','Pierde por pieza','n',function(r){return'<span class="rf-neg">'+money0(r.pierde)+'</span>'},1]],L,null,'Mostrador_abajo_del_costo')}
   else if(t==='cxc'){OXC.f='vencida';OXC.v='fac';irTab('oxc')}else if(t==='cxp'){OXC.f='pronto';OXC.v='fac';irTab('oxc')}else if(t==='req')irTab('req');else if(t==='pre')irTab('precios');else if(t==='cot')irTab('cot');else if(t==='min')irTab('inv');
   else if(t==='ole'){var h=new Date(),d0=new Date(h);d0.setDate(d0.getDate()-30);ventasModal([f2(d0),hoyStr()],'oleo','Ventas a Oleo · últimos 30 días')}
   else if(t==='bor'){modalTabla('CONTPAQi','Piezas borradas que se siguen vendiendo','Están marcadas como borradas en CONTPAQi pero se vendieron en los últimos 90 días. Pídale a Refacciones que las reactive.',[['clave','Clave'],['nombre','Pieza'],['ult','Última venta','',function(r){return ff(r.ult)}]],(I.borradas||{}).lista||[],null,'Piezas_borradas_vendidas')}
   else if(t==='av'){var AV=(I.avisos||{}).lista||[];modalTabla('Avisos','Avisos de Refacciones sin leer','Los '+AV.length+' más recientes. Toque uno para abrir el documento.',[['f','Cuándo','',function(r){return fh(r.f)}],['t','Aviso','',function(r){return'<b>'+esc(String(r.t).replace(/^.*?·\s*/,''))+'</b><br><span class="dim">'+esc(r.c||'')+'</span>'},1]],AV,function(r){var m=/doc\/(\d+)/.exec(r.u||'');if(m)verDoc(+m[1])})}
   return}
  if(k){var kk=k.dataset.k;if(kk==='ventas')ventasModal(rg,null,'Todas las ventas');else if(kk==='oleo')ventasModal(rg,'oleo','Ventas a Oleohidráulica');else if(kk==='det')irTab('det');else if(kk==='cli')irTab('cli');
   else if(kk==='sm')modalTabla('Inventario','Dinero detenido','Piezas con existencia y sin venta en 6 meses, ordenadas por dinero a costo.',[['codigo','Clave'],['descripcion','Pieza'],['existencia','Hay','n',function(r){return num(r.existencia)}],['ultima_venta','Última venta','',function(r){return r.ultima_venta?ff(r.ultima_venta):'nunca'}],['valor','A costo','n',function(r){return r.valor!=null?money0(r.valor):'—'}]],SM,null,'Dinero_detenido');return}
  if(g){var gg=GRP.filter(function(x){return x[0]===g.dataset.g})[0];ventasModal(rg,gg[0],'Ventas · '+gg[1]);return}
  if(c){verCliente(c.dataset.c)}};
}

// ================= Resumen para Dirección: cómo va la refaccionaria =================
async function resumenDir(){
 var w=window.open('','_blank');if(!w){aviso('Permita las ventanas emergentes para ver el resumen','err');return}
 w.document.write('<p style="font-family:sans-serif;padding:30px">Preparando el resumen…</p>');
 var CAMBIO='2026-12-22',hoy=hoyStr(),d1=pd('2026-12-23'),n=Math.max(1,Math.round((pd(hoy)-d1)/864e5)+1),a0=pd(CAMBIO);a0.setDate(a0.getDate()-n);var a1=pd(CAMBIO);a1.setDate(a1.getDate()-1);
 var RA=[f2(a0),f2(a1)],RD=['2026-12-23',hoy],m0=hoy.slice(0,8)+'01',ya=function(x){return(+x.slice(0,4)-1)+x.slice(4)},RAy=[ya(RA[0]),ya(RA[1])],RDy=[ya(RD[0]),ya(RD[1])];
 var Q=await Promise.all([sb.rpc('ref_tablero',{desde:RA[0],hasta:RA[1]}),sb.rpc('ref_tablero',{desde:RD[0],hasta:RD[1]}),sb.rpc('ref_alertas2',{desde:'2026-10-01',hasta:hoy}),sb.rpc('ref_resumen_precios'),sb.rpc('ref_inicio'),sb.rpc('ref_ventas_grupos',{desde:RA[0],hasta:RA[1]}),sb.rpc('ref_ventas_grupos',{desde:RD[0],hasta:RD[1]}),sb.rpc('ref_tablero',{desde:m0,hasta:hoy}),sb.rpc('ref_ventas_grupos',{desde:m0,hasta:hoy}),sb.rpc('ref_precio_avisos_lista'),sb.rpc('ref_tablero',{desde:RAy[0],hasta:RAy[1]}),sb.rpc('ref_tablero',{desde:RDy[0],hasta:RDy[1]})]);
 if(Q.some(function(x){return x.error})){w.document.body.innerHTML='<p>No se pudo generar: '+esc((Q.filter(function(x){return x.error})[0].error||{}).message||'')+'</p>';return}
 var TA=(Q[0].data||{}).resumen||{},TD=(Q[1].data||{}).resumen||{},AL=Q[2].data||{},PR=Q[3].data||{},IN=Q[4].data||{},GA=Q[5].data||{},GD=Q[6].data||{},TM=Q[7].data||{},GM=Q[8].data||{};
 var TAy=(Q[10].data||{}).resumen||{},TDy=(Q[11].data||{}).resumen||{};
 var PA=(Q[9].data||[]).filter(function(a){return a.estado==='pendiente'&&(a.tipo==='nueva'?!(a.lista>0):a.sugerido>a.lista+0.005)}).length;
 var DC=AL.debajo_costo||[],cu=function(x){return String(x.creado||x.fecha||'').slice(0,16)},dcA=DC.filter(function(x){return cu(x)<'2026-12-22 16:10'}),dcN=DC.filter(function(x){return cu(x)>='2026-12-22 16:10'});
 var per=function(L){return L.reduce(function(s,x){return s+(Number(x.costo)-Number(x.precio))*Number(x.unidades)},0)*1.16};
 var mg=function(T){var b=Number(T.neto_con_costo||0);return b>0?(b-Number(T.costo))/b*100:null};
 var G=function(X,g){var r=(X.grupos||[]).filter(function(x){return x.g===g})[0];return r?Number(r.neto)*1.16:0};
 var mA=mg(TA),mD=mg(TD),mM=mg(TM.resumen||{}),BC=(IN.bajo_costo||{}),BO=(IN.borradas||{}),SM=TM.sin_movimiento||[],smV=SM.reduce(function(s,x){return s+Number(x.valor||0)},0);
 var diasO={};(GM.por_dia||[]).forEach(function(x){if(x.g==='oleo'&&Number(x.neto)>0)diasO[x.fecha]=1});var diasT={};(GM.por_dia||[]).forEach(function(x){diasT[x.fecha]=1});
 var dud=(BC.lista||[]).filter(function(x){return Number(x.costo)>Number(x.mostrador)*4});
 var P=function(v){return v==null?'—':Math.round(v)+' %'};
 function k(t,v,s,c){return'<div class="k'+(c?' '+c:'')+'"><p>'+t+'</p><h3>'+v+'</h3>'+(s?'<small>'+s+'</small>':'')+'</div>'}
 function tb(h,rows){return'<table><thead><tr>'+h.map(function(x){return'<th'+(/^\./.test(x)?' class="n">'+x.slice(1):'>'+x)+'</th>'}).join('')+'</tr></thead><tbody>'+(rows.join('')||'<tr><td colspan="'+h.length+'">Nada.</td></tr>')+'</tbody></table>'}
 function bar(t,a,b,fmt,mejorSiSube){var mx=Math.max(a,b)||1,up=b>a;return'<div class="bc"><p>'+t+'</p><div class="r"><span>Antes</span><i style="width:'+(a/mx*100)+'%"></i><b>'+fmt(a)+'</b></div><div class="r d"><span>Después</span><i style="width:'+(b/mx*100)+'%"></i><b>'+fmt(b)+'</b></div><small class="'+((up===mejorSiSube)?'pos':'neg')+'">'+(a?(b>=a?'▲ ':'▼ ')+Math.abs(Math.round((b-a)/a*100))+' %':'')+'</small></div>'}
 var css='body{font-family:Inter,Helvetica,Arial,sans-serif;color:#14171C;margin:0;background:#fff}.pg{padding:34px 40px;page-break-after:always;max-width:1000px;margin:0 auto}.pg:last-child{page-break-after:auto}h1{font-size:30px;margin:0 0 4px}h2{font-size:19px;margin:26px 0 12px;border-bottom:3px solid #FF7900;padding-bottom:6px}h3{font-size:14px;margin:16px 0 8px}.sub{color:#5A6370;margin:0 0 18px;line-height:1.5}'+
  '.ks{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:14px}.k{border:1px solid #E2E5EA;border-radius:10px;padding:10px 12px}.k p{margin:0;color:#5A6370;font-size:10.5px;text-transform:uppercase;letter-spacing:.05em}.k h3{margin:4px 0 2px;font-size:21px}.k small{color:#5A6370;font-size:11px;line-height:1.35;display:block}.k.ok{border-color:#86EFAC;background:#F0FDF4}.k.mal{border-color:#FCA5A5;background:#FEF2F2}'+
  'table{width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:10px}th{text-align:left;color:#5A6370;font-size:10px;text-transform:uppercase;border-bottom:1px solid #C9CFD8;padding:5px 6px}td{border-bottom:1px solid #EEF0F3;padding:5px 6px;vertical-align:top}td.n,th.n{text-align:right;white-space:nowrap}'+
  '.neg{color:#DC2626}.pos{color:#15803D}.two{display:grid;grid-template-columns:1fr 1fr;gap:18px}.lin{border-left:3px solid #FF7900;padding:2px 0 2px 12px;margin:0 0 12px;line-height:1.5;font-size:13px}.lin>b:first-child{display:block}'+
  '.bc{border:1px solid #E2E5EA;border-radius:10px;padding:10px 12px}.bc p{margin:0 0 8px;font-size:12px;font-weight:700}.bc .r{display:grid;grid-template-columns:58px 1fr 90px;gap:8px;align-items:center;font-size:11px;margin-bottom:5px}.bc .r i{display:block;height:12px;border-radius:3px;background:#C9CFD8}.bc .r.d i{background:#FF7900}.bc .r b{text-align:right}.bc small{font-weight:700;font-size:11px}.bcs{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}'+
  '.rec li{margin:0 0 10px;line-height:1.5;font-size:13px}.nota{font-size:11px;color:#5A6370;line-height:1.5}@media print{.np{display:none}}.np{position:fixed;top:12px;right:12px;background:#FF7900;color:#fff;padding:10px 14px;border-radius:10px;font:600 13px sans-serif}'+
  '@media(max-width:700px){.pg{padding:20px 16px}.ks,.bcs{grid-template-columns:1fr 1fr}.two{grid-template-columns:1fr}}';
 var rec=[];
 if(BC.n)rec.push('<b>Corregir las '+num(BC.n)+' piezas con el precio de mostrador abajo del costo.</b> Cada venta de estas piezas pierde dinero. La que más pierde es '+esc((BC.lista[0]||{}).clave||'')+' ('+money0((BC.lista[0]||{}).pierde)+' por pieza).'+(dud.length?' Ojo: en '+dud.length+' de ellas el costo es más de 4 veces el mostrador (por ejemplo '+esc(dud[0].clave)+'); puede ser que se compren por paquete y se vendan por pieza. Hay que revisar la unidad antes de subir el precio.':''));
 var EX=(PR.lista||[]).filter(function(x){return x.pct>300||x.pct<-80});if(EX.length)rec.push('<b>Revisar '+EX.length+' cambios de precio extremos.</b> Por ejemplo '+EX.slice(0,4).map(function(x){return esc(x.clave)+' de '+money0(x.antes)+' a '+money0(x.ahora)}).join(', ')+'. Pueden ser errores de captura (un punto decimal o la unidad equivocada).');
 if(TA.neto>0&&TAy.neto>0&&(TD.neto-TA.neto)/TA.neto<(TDy.neto-TAy.neto)/TAy.neto-0.05)rec.push('<b>Vigilar las ventas de enero.</b> Después del cambio de precios la venta bajó '+Math.abs(Math.round((TD.neto-TA.neto)/TA.neto*100))+' %, contra '+Math.abs(Math.round((TDy.neto-TAy.neto)/TAy.neto*100))+' % el año pasado en las mismas fechas. Si en enero sigue abajo, hay que revisar si algún precio quedó fuera de mercado.');
 if(PA)rec.push('<b>Revisar los '+num(PA)+' aumentos de costo pendientes.</b> Son compras que subieron de precio y el mostrador todavía no se ajusta.');
 if(BO.n)rec.push('<b>Reactivar en CONTPAQi las '+num(BO.n)+' piezas borradas que se siguen vendiendo.</b> Así reciben su precio Oleo y sus datos quedan correctos.');
 var nO=Object.keys(diasO).length,nT=Object.keys(diasT).length;if(nT&&nO<nT*0.6)rec.push('<b>Registrar las ventas a Oleo el mismo día.</b> Este mes se registraron ventas a Oleo solo en '+nO+' de '+nT+' días con ventas; se capturan por lotes y eso impide ver el día a día real.');
 if(smV>0)rec.push('<b>Mover el inventario detenido.</b> '+num(TM.sin_mov_total)+' piezas con existencia no se venden hace 6 meses; las '+SM.length+' con más dinero suman '+mI(smV)+' a costo. Ya está el Excel con los mensajes para ofrecerlas a los clientes que las compraban.');
 if(Number((IN.avisos||{}).n)>100)rec.push('<b>Poner al día los avisos.</b> Hay '+num(IN.avisos.n)+' avisos de Refacciones sin leer. Si nadie los revisa, los importantes se pierden.');
 rec.push('<b>Crecer con empresas.</b> En el mes, el ticket de un cliente con nombre fue de '+mI(G(GM,'clientes')/Math.max(1,((GM.grupos||[]).filter(function(x){return x.g==='clientes'})[0]||{}).ventas||1))+' contra '+mI(G(GM,'publico')/Math.max(1,((GM.grupos||[]).filter(function(x){return x.g==='publico'})[0]||{}).ventas||1))+' del público en general.');
 var LC=(PR.lista||[]).slice(0,25);
 var html='<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Cómo va la refaccionaria · '+ff(hoy)+'</title><style>'+css+'</style></head><body><div class="np">Para guardar en PDF: Imprimir → Guardar como PDF</div>'+
 '<div class="pg"><p class="sub" style="margin:0">CAPRICORNIO · REFACCIONES · SOLO DIRECCIÓN</p><h1>Cómo va la refaccionaria</h1><p class="sub">Al '+ff(hoy)+'. Datos tomados de CONTPAQi. Importes con IVA, salvo la ganancia y el margen.</p>'+
  '<h2>Lo que se hizo</h2>'+
  '<div class="lin"><b>22 de diciembre · se corrigieron los precios de mostrador</b>Desde ese día el sistema registró <b>'+num(PR.n)+' piezas con precio de lista cambiado</b>: '+num(PR.subieron)+' subieron (en promedio '+(PR.prom_sube!=null?PR.prom_sube+' %':'—')+') y '+num(PR.bajaron)+' bajaron (en promedio '+(PR.prom_baja!=null?PR.prom_baja+' %':'—')+').</div>'+
  '<div class="lin"><b>29 de diciembre · precios especiales para Oleohidráulica</b>Se cargaron en CONTPAQi '+num(Number((PR.oleo||{})['10']||0)+Number((PR.oleo||{}).menor||0)+Number((PR.oleo||{}).mro||0))+' precios especiales: '+num((PR.oleo||{})['10'])+' con 10 % abajo del mostrador, '+num((PR.oleo||{}).menor)+' con menos descuento para no bajar de costo + 30 %, y '+num((PR.oleo||{}).mro)+' piezas especiales de MRO a costo + 10 %. Desde entonces se actualizan solos cuando cambia un costo o entra una pieza nueva'+(PR.oleo_auto?' ('+num(PR.oleo_auto)+' actualización(es) automática(s) hasta hoy)':'')+'.</div>'+
  '<div class="lin"><b>Vigilancia automática</b>Avisos cuando una venta sale abajo del costo, cuando el precio a Oleo no es el especial, cuando cambia un precio de lista, cuando se modifica un documento después de registrarlo y cuando pasan 2 días hábiles sin ventas a Oleo.</div>'+
  '<h2>Antes y después del cambio de precios</h2><p class="sub">Se comparan los '+n+' días desde el 23/12 contra los '+n+' días antes del 22/12 ('+ff(RA[0])+' al '+ff(RA[1])+'). Son pocos días y caen en fiestas de fin de año: tómelo como tendencia, no como resultado final.</p>'+
  '<div class="ks">'+k('Ventas abajo del costo antes',num(dcA.length),'del 1 de octubre al 22 de diciembre · se perdieron '+mI(per(dcA)),'mal')+k('Ventas abajo del costo después',num(dcN.length),dcN.length?'se perdieron '+mI(per(dcN)):'ninguna desde el cambio','ok')+k('Margen antes',P(mA),'ganancia sobre lo vendido')+k('Margen después',P(mD),mA!=null&&mD!=null?(mD>=mA?'▲ ':'▼ ')+Math.abs(Math.round(mD-mA))+' puntos · el año pasado en las mismas fechas fue '+P(mg(TDy)):'')+'</div>'+
  '<div class="bcs">'+bar('Mostrador · público',G(GA,'publico'),G(GD,'publico'),mI,true)+bar('Mostrador · clientes con nombre',G(GA,'clientes'),G(GD,'clientes'),mI,true)+bar('Oleohidráulica',G(GA,'oleo'),G(GD,'oleo'),mI,true)+'</div>'+
  '<p class="nota">El margen se calcula con el último precio de compra de cada pieza. Las ventas a Oleo se capturan por lotes, así que su comparación por días puede variar mucho.</p>'+(Number(TAy.neto)>0?'<h3>¿Es normal? Las mismas semanas del año pasado</h3>'+tb(['','.Antes del 22/12','.Después','.Cambio'],['<tr><td>Vendido este año (con IVA)</td><td class="n">'+mI(TA.neto*1.16)+'</td><td class="n">'+mI(TD.neto*1.16)+'</td><td class="n '+(TD.neto>=TA.neto?'pos':'neg')+'">'+Math.round((TD.neto-TA.neto)/TA.neto*100)+' %</td></tr>','<tr><td>Vendido el año pasado (con IVA)</td><td class="n">'+mI(TAy.neto*1.16)+'</td><td class="n">'+mI(TDy.neto*1.16)+'</td><td class="n '+(TDy.neto>=TAy.neto?'pos':'neg')+'">'+Math.round((TDy.neto-TAy.neto)/TAy.neto*100)+' %</td></tr>','<tr><td>Margen este año</td><td class="n">'+P(mA)+'</td><td class="n">'+P(mD)+'</td><td class="n"></td></tr>','<tr><td>Margen el año pasado</td><td class="n">'+P(mg(TAy))+'</td><td class="n">'+P(mg(TDy))+'</td><td class="n"></td></tr>'])+'<p class="nota">'+(TA.neto>0&&TAy.neto>0?((TD.neto-TA.neto)/TA.neto<(TDy.neto-TAy.neto)/TAy.neto-0.05?'La venta bajó más que el año pasado en las mismas fechas. Puede ser por las fiestas, por la captura por lotes de Oleo o por los precios nuevos: hay que vigilar las primeras semanas de enero.':'La baja es parecida a la del año pasado en las mismas fechas: es normal por las fiestas.'):'')+'</p>':'')+
 '</div><div class="pg">'+
  '<h2>Cómo estamos hoy</h2><div class="ks">'+k('Vendido este mes',mI(G(GM,'publico')+G(GM,'clientes')+G(GM,'oleo')),'del '+ff(m0)+' a hoy')+k('Margen del mes',P(mM),'')+k('Mostrador abajo del costo',num(BC.n),'piezas por corregir',BC.n?'mal':'ok')+k('Dinero detenido',mI(smV),'a costo, en las '+SM.length+' piezas con más dinero')+'</div>'+
  '<h2>Dónde tenemos que mejorar</h2><ol class="rec">'+rec.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ol>'+
  '<h3>Piezas con el mostrador abajo del costo ('+num(BC.n)+')</h3>'+tb(['Clave','Pieza','.Mostrador','.Costo','.Pierde por pieza'],(BC.lista||[]).slice(0,20).map(function(x){return'<tr><td><b>'+esc(x.clave||'(sin clave)')+'</b></td><td>'+esc(x.nombre)+'</td><td class="n">'+money0(x.mostrador)+'</td><td class="n">'+money0(x.costo)+'</td><td class="n neg">'+money0(x.pierde)+'</td></tr>'}))+((BC.lista||[]).length>20?'<p class="nota">Se muestran 20. La lista completa está en el portal: Refacciones → Inicio → Precio de mostrador abajo del costo (con botón de Excel).</p>':'')+
 '</div><div class="pg">'+
  '<h2>Precios de mostrador que más cambiaron</h2>'+tb(['Clave','Pieza','.Antes','.Ahora','.Cambio'],LC.map(function(x){return'<tr><td><b>'+esc(x.clave)+'</b></td><td>'+esc(x.nombre)+'</td><td class="n">'+money0(x.antes)+'</td><td class="n">'+money0(x.ahora)+'</td><td class="n '+(x.pct>=0?'pos':'neg')+'">'+(x.pct>=0?'+':'')+x.pct+' %</td></tr>'}))+
  '<p class="nota">Ordenados por cuánto cambió el precio en pesos. '+num(PR.n)+' cambios en total desde el '+ff(String(PR.desde||'').slice(0,10))+'. Generado por el portal de Capricornio el '+new Date().toLocaleString('es-MX')+'.</p>'+
 '</div></body></html>';
 w.document.open();w.document.write(html);w.document.close();
}

// ================= Cobranza de Oleohidráulica (30 días de crédito) y corte por día =================
var OXC={v:'fac',f:'pend',sel:{}};
var OXE={pagada:['Pagada','#22C55E'],comprobante:['Comprobante · falta registrar en CONTPAQi','#3B82F6'],vencida:['Vencida','#EF4444'],pronto:['Vence pronto','#EAB308'],corriente:['Al corriente','#64748B']};
async function cobranzaOleo(){
 var myT=TAB;$('rbody').innerHTML='<div class="empty">Cargando cobranza…</div>';
 var r=await sb.rpc('ref_oleo_cxc');if(TAB!==myT)return;if(r.error||!r.data){$('rbody').innerHTML='<div class="empty">'+esc((r.error||{}).message||'Solo Dirección')+'</div>';return}
 var X=r.data,R=X.res||{},F=X.facturas||[],SF=X.sin_facturar||{};
 var h='<div class="in-k">'+
  '<button class="in-kp ck" data-f="pend"><p>Oleo debe</p><h3>'+mI(R.saldo)+'</h3><small>con IVA · '+num(R.n)+' facturas con saldo en CONTPAQi</small>'+(R.mas_vieja?'<span class="in-cmp">la más vieja es del '+ff(R.mas_vieja)+'</span>':'')+'</button>'+
  '<button class="in-kp ck" data-f="vencida"><p>Vencido (más de 30 días)</p><h3 style="color:#F87171">'+mI(R.vencido)+'</h3><small>'+num(R.n_venc)+' facturas sin comprobante</small></button>'+
  '<button class="in-kp ck" data-f="pronto"><p>Vence en 7 días</p><h3 style="color:#EAB308">'+mI(R.pronto)+'</h3><small>'+num(R.n_pronto)+' facturas</small></button>'+
  '<button class="in-kp ck" data-f="comprobante"><p>Con comprobante, sin registrar</p><h3>'+mI(R.por_registrar)+'</h3><small>'+num(R.n_reg)+' facturas · falta capturar el pago en CONTPAQi</small></button>'+
 '</div>'+
 (X.ult_pagada&&(new Date()-new Date(X.ult_pagada+'T12:00:00'))/864e5>40?'<div class="reco" style="margin-bottom:12px;border-color:rgba(239,68,68,.45);background:rgba(239,68,68,.06)">⚠ <b>En CONTPAQi no hay pagos de Oleo registrados después de las facturas del '+ff(X.ult_pagada)+'.</b> Si Oleo ya pagó, esos pagos no se capturaron en CONTPAQi (faltan sus complementos de pago). Revise contra el estado de cuenta del banco y suba aquí los comprobantes.</div>':'')+
 '<div class="fbar" style="margin-bottom:12px"><span class="dim">Control desde: <b>'+(X.desde?ff(X.desde):'el principio')+'</b>'+(X.antes&&X.antes.n?' · antes de esa fecha quedan '+num(X.antes.n)+' facturas con saldo en CONTPAQi ('+money0(X.antes.saldo)+') que no entran aquí':'')+'</span><span style="flex:1"></span><button class="btn sm ghost" id="oxDesde">Empezar el control desde…</button><button class="btn sm" id="oxEdo">Estado de cuenta para cobro</button></div>'+
 (SF.n?'<div class="reco" style="margin-bottom:12px">📄 Hay <b>'+num(SF.n)+' remisiones a Oleo sin facturar</b> ('+mI(SF.total)+' con IVA, últimos 4 meses). El crédito de 30 días empieza cuando se factura.</div>':'')+
 '<div class="rf-modos" id="oxT" style="margin-bottom:12px;flex-wrap:wrap">'+[['fac','Facturas por cobrar'],['corte','Corte por día'],['pag','Comprobantes de pago']].map(function(t){return'<button class="btn sm'+(OXC.v===t[0]?'':' ghost')+'" data-v="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div><div id="oxB"></div>';
 $('rbody').innerHTML=h;
 $('rbody').querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){OXC.v='fac';OXC.f=b.dataset.f;cobranzaOleo()}});
 $('oxT').onclick=function(e){var b=e.target.closest('[data-v]');if(!b)return;OXC.v=b.dataset.v;cobranzaOleo()};
 $('oxDesde').onclick=function(){var o=modal('<span class="tag">Cobranza Oleo</span><h3>Empezar el control desde</h3><p class="dim">Las facturas anteriores a esta fecha no entran en el control ni en los avisos (siguen en CONTPAQi). Úselo cuando ya haya revisado que lo anterior está pagado. Déjelo vacío para ver todo.</p><label>Fecha<input class="inp" type="date" id="odF" value="'+(X.desde||'')+'"></label><div class="acts"><button class="btn ghost" id="odC">Cancelar</button><span style="flex:1"></span><button class="btn" id="odG">Guardar</button></div>');o.querySelector('#odC').onclick=function(){o.remove()};o.querySelector('#odG').onclick=async function(){var v=o.querySelector('#odF').value||null;var r=await sb.rpc('ref_oleo_cxc_fijar_desde',{desde:v});if(r.error){aviso(r.error.message,'err');return}o.remove();cobranzaOleo()}};
 $('oxEdo').onclick=function(){oxcEstado(X)};
 if(OXC.v==='fac')oxcFacturas(F);else if(OXC.v==='corte')oxcCorte();else oxcPagos(X.pagos||[]);
}
function oxcEstado(X){
 var F=(X.facturas||[]).filter(function(f){return Number(f.saldo)>0.5}).sort(function(a,b){return a.fecha<b.fecha?-1:1}),hoy=hoyStr();
 var V=F.filter(function(f){return f.vence<hoy}),P=F.filter(function(f){return f.vence>=hoy}),sm=function(L){return L.reduce(function(s,f){return s+Number(f.saldo)},0)};
 var fila=function(f){return'<tr><td>'+esc(f.folio)+'</td><td>'+esc(f.remision||'')+'</td><td>'+ff(f.fecha)+'</td><td>'+ff(f.vence)+'</td><td class="n">'+money0(f.total)+'</td><td class="n">'+money0(f.pagado)+'</td><td class="n"><b>'+money0(f.saldo)+'</b></td></tr>'};
 var tb=function(L){return'<table><thead><tr><th>Factura</th><th>Remisión</th><th>Fecha</th><th>Vence</th><th class="n">Total</th><th class="n">Pagado</th><th class="n">Saldo</th></tr></thead><tbody>'+(L.map(fila).join('')||'<tr><td colspan="7">Ninguna.</td></tr>')+'</tbody><tfoot><tr><td colspan="6"><b>Total</b></td><td class="n"><b>'+money0(sm(L))+'</b></td></tr></tfoot></table>'};
 var w=window.open('','_blank');if(!w){aviso('Permita las ventanas emergentes','err');return}
 w.document.write('<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Estado de cuenta Oleohidráulica · '+ff(hoy)+'</title><style>body{font-family:Inter,Helvetica,Arial,sans-serif;color:#14171C;margin:0}.pg{max-width:900px;margin:0 auto;padding:32px 36px}h1{font-size:24px;margin:0 0 4px}h2{font-size:16px;margin:22px 0 8px;border-bottom:3px solid #FF7900;padding-bottom:5px}p{color:#5A6370;line-height:1.5;margin:0 0 10px}table{width:100%;border-collapse:collapse;font-size:12px}th{text-align:left;font-size:10px;text-transform:uppercase;color:#5A6370;border-bottom:1px solid #C9CFD8;padding:5px 6px}td{border-bottom:1px solid #EEF0F3;padding:5px 6px}.n{text-align:right;white-space:nowrap}tfoot td{border-top:2px solid #14171C}.ks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:14px 0}.k{border:1px solid #E2E5EA;border-radius:10px;padding:10px 12px}.k small{display:block;color:#5A6370;font-size:11px;text-transform:uppercase}.k b{font-size:20px}.k.r{border-color:#FCA5A5;background:#FEF2F2}.np{position:fixed;top:12px;right:12px;background:#FF7900;color:#fff;padding:9px 13px;border-radius:10px;font:600 13px sans-serif}@media print{.np{display:none}}@media(max-width:650px){.pg{padding:18px 14px}.ks{grid-template-columns:1fr}}</style></head><body><div class="np">Para PDF: Imprimir → Guardar como PDF</div><div class="pg">'+
  '<p style="margin:0">REFACCIONARIA HÉRCULES</p><h1>Estado de cuenta</h1><p><b>Cliente:</b> OLEOHIDRÁULICA ESPECIALIZADA DE IRAPUATO<br><b>Al:</b> '+ff(hoy)+' · Crédito de 30 días a partir de la fecha de factura · Importes con IVA.</p>'+
  '<div class="ks"><div class="k"><small>Saldo total</small><b>'+money0(sm(F))+'</b></div><div class="k r"><small>Vencido</small><b>'+money0(sm(V))+'</b></div><div class="k"><small>Por vencer</small><b>'+money0(sm(P))+'</b></div></div>'+
  '<h2>Facturas vencidas ('+V.length+')</h2>'+tb(V)+'<h2>Facturas por vencer ('+P.length+')</h2>'+tb(P)+
  '<p style="margin-top:18px">Favor de enviar el comprobante de cada pago indicando las facturas que cubre.</p></div></body></html>');w.document.close()}
function oxcEst(e){var x=OXE[e]||[e,'#64748B'];return'<span style="padding:2px 8px;border-radius:999px;font-size:.74rem;font-weight:700;background:'+x[1]+'22;color:'+x[1]+';border:1px solid '+x[1]+'55;white-space:nowrap">'+x[0]+'</span>'}
function oxcFacturas(F){
 var fl=[['pend','Con saldo'],['vencida','Vencidas'],['pronto','Vencen pronto'],['corriente','Al corriente'],['comprobante','Con comprobante'],['pagada','Pagadas (últimos 45 días)'],['todas','Todas']];
 var L=F.filter(function(f){return OXC.f==='todas'?true:OXC.f==='pend'?Number(f.saldo)>0.5:f.estado===OXC.f}).sort(function(a,b){return a.fecha<b.fecha?-1:a.fecha>b.fecha?1:a.id-b.id});
 var tot=L.reduce(function(s,f){return s+Number(f.saldo)},0);
 $('oxB').innerHTML='<div class="fbar" style="margin-bottom:10px"><select class="inp" id="oxF">'+fl.map(function(x){return'<option value="'+x[0]+'"'+(OXC.f===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select><input class="inp" id="oxQ" placeholder="Buscar factura o remisión"><span class="dim" id="oxS"></span><span style="flex:1"></span><button class="btn" id="oxUp">📎 Subir comprobante de pago</button><button class="btn ghost" id="oxX">Excel</button></div>'+
  '<p class="dim" style="margin:-2px 0 10px">Seleccione las facturas que cubre el pago y toque "Subir comprobante". Saldo y pagado vienen de CONTPAQi. Vence = fecha de la factura + 30 días. '+num(L.length)+' facturas · saldo <b>'+money0(tot)+'</b> con IVA.</p>'+
  '<div class="tbl"><table><thead><tr><th><input type="checkbox" id="oxAll"></th><th>Factura</th><th>Remisión</th><th>Fecha</th><th>Vence</th><th class="num">Total</th><th class="num">Pagado</th><th class="num">Saldo</th><th>Estado</th><th>Comprobante</th></tr></thead><tbody id="oxTB"></tbody></table></div>';
 function pinta(q){q=String(q||'').toLowerCase();var M=q?L.filter(function(f){return(f.folio+' '+(f.remision||'')).toLowerCase().indexOf(q)>=0}):L;
  $('oxTB').innerHTML=M.map(function(f){var d=Number(f.dias_vencida),pend=Number(f.saldo)>0.5;
   return'<tr><td>'+(pend?'<input type="checkbox" class="oxC" data-id="'+f.id+'"'+(OXC.sel[f.id]?' checked':'')+'>':'')+'</td><td><a class="ck" data-doc="'+f.id+'"><b>'+esc(f.folio)+'</b></a></td><td>'+esc(f.remision||'')+'</td><td>'+ff(f.fecha)+'</td><td>'+ff(f.vence)+(pend?'<br><small class="'+(d>0?'rf-neg':'dim')+'">'+(d>0?'hace '+num(d)+' días':d===0?'vence hoy':'faltan '+num(-d)+' días')+'</small>':'')+'</td>'+
    '<td class="num">'+money0(f.total)+'</td><td class="num">'+money0(f.pagado)+'</td><td class="num"><b>'+money0(f.saldo)+'</b></td><td>'+oxcEst(f.estado)+'</td><td>'+(f.comps||[]).map(function(c){return'<a class="ck" data-arch="'+esc(c.archivo||'')+'">📎 '+ff(c.fecha)+' · '+money0(c.monto)+'</a>'}).join('<br>')+'</td></tr>'}).join('')||'<tr><td colspan="10" class="dim">Nada con este filtro.</td></tr>';
  var n=Object.keys(OXC.sel).length,s=F.filter(function(f){return OXC.sel[f.id]}).reduce(function(a,f){return a+Math.max(0,Number(f.saldo)-Number(f.comprobado))},0);$('oxS').textContent=n?n+' seleccionada(s) · '+money0(s):''}
 pinta('');
 $('oxF').onchange=function(){OXC.f=this.value;oxcFacturas(F)};$('oxQ').oninput=function(){pinta(this.value)};
 $('oxAll').onchange=function(){var on=this.checked;document.querySelectorAll('.oxC').forEach(function(c){if(on)OXC.sel[c.dataset.id]=1;else delete OXC.sel[c.dataset.id]});pinta($('oxQ').value)};
 $('oxTB').onchange=function(e){var c=e.target.closest('.oxC');if(!c)return;if(c.checked)OXC.sel[c.dataset.id]=1;else delete OXC.sel[c.dataset.id];pinta($('oxQ').value)};
 $('oxTB').onclick=function(e){var d=e.target.closest('[data-doc]'),a=e.target.closest('[data-arch]');if(d)verDoc(+d.dataset.doc);if(a&&a.dataset.arch)oxcVer(a.dataset.arch)};
 $('oxUp').onclick=function(){var S=F.filter(function(f){return OXC.sel[f.id]});if(!S.length){aviso('Primero seleccione las facturas que cubre el pago','err');return}oxcSubir(S)};
 $('oxX').onclick=function(){xlsDe('Cobranza_Oleo_'+hoyStr(),[['folio','Factura'],['remision','Remisión'],['fecha','Fecha'],['vence','Vence'],['dias_vencida','Días vencida'],['total','Total con IVA'],['pagado','Pagado'],['saldo','Saldo'],['estado','Estado']],L)};
}
async function oxcVer(p){var u=await sb.storage.from('intranet').createSignedUrl(p,600);if(u.data&&u.data.signedUrl)window.open(u.data.signedUrl,'_blank');else aviso('No se pudo abrir el archivo','err')}
function oxcSubir(S){
 var tot=S.reduce(function(a,f){return a+Math.max(0,Number(f.saldo)-Number(f.comprobado))},0);
 var o=modal('<span class="tag">Cobranza Oleo</span><h3>Subir comprobante de pago</h3><p class="dim" style="margin:-4px 0 12px">Un comprobante puede cubrir varias facturas. Revise cuánto se aplica a cada una; la suma debe cuadrar con el monto del pago.</p>'+
  '<div class="two"><label>Fecha del pago<input class="inp" type="date" id="opF" value="'+hoyStr()+'"></label><label>Monto del pago (con IVA)<input class="inp" type="number" step="0.01" id="opM" value="'+tot.toFixed(2)+'"></label></div>'+
  '<label>Referencia o número de transferencia<input class="inp" id="opR" placeholder="Opcional"></label>'+
  '<label>Comprobante (PDF o foto)<input class="inp" type="file" id="opA" accept="application/pdf,image/*"></label>'+
  '<label>Nota<input class="inp" id="opN" placeholder="Opcional"></label>'+
  '<div class="tbl" style="max-height:34vh;margin-top:8px"><table><thead><tr><th>Factura</th><th class="num">Saldo</th><th class="num">Se aplica</th></tr></thead><tbody>'+S.map(function(f){var p=Math.max(0,Number(f.saldo)-Number(f.comprobado));return'<tr><td><b>'+esc(f.folio)+'</b> <span class="dim">'+ff(f.fecha)+'</span></td><td class="num">'+money0(f.saldo)+'</td><td class="num"><input class="inp opX" data-id="'+f.id+'" type="number" step="0.01" value="'+p.toFixed(2)+'" style="max-width:130px;text-align:right"></td></tr>'}).join('')+'</tbody></table></div>'+
  '<p class="dim" id="opS" style="margin-top:8px"></p><div class="acts"><button class="btn ghost" id="opC">Cancelar</button><span style="flex:1"></span><button class="btn" id="opG">Guardar comprobante</button></div>',true);
 function suma(){var s=0;o.querySelectorAll('.opX').forEach(function(i){s+=Number(i.value)||0});var m=Number(o.querySelector('#opM').value)||0;o.querySelector('#opS').innerHTML='Aplicado a facturas: <b>'+money0(s)+'</b> · Monto del pago: <b>'+money0(m)+'</b>'+(Math.abs(s-m)>0.5?' · <span class="rf-neg">no cuadra</span>':' · ✓ cuadra');return[s,m]}
 suma();o.addEventListener('input',suma);o.querySelector('#opC').onclick=function(){o.remove()};
 o.querySelector('#opG').onclick=async function(){var sm=suma(),b=this;if(Math.abs(sm[0]-sm[1])>0.5){aviso('Lo aplicado no cuadra con el monto del pago','err');return}
  var fl=o.querySelector('#opA').files[0];if(!fl){aviso('Adjunte el comprobante','err');return}b.disabled=true;b.textContent='Guardando…';
  var path='refacciones/oleo_pagos/'+Date.now()+'__'+String(fl.name).replace(/[^a-zA-Z0-9._-]/g,'_');var up=await sb.storage.from('intranet').upload(path,fl,{contentType:fl.type||undefined});
  if(up.error){aviso(up.error.message,'err');b.disabled=false;b.textContent='Guardar comprobante';return}
  var fx=[];o.querySelectorAll('.opX').forEach(function(i){var v=Number(i.value)||0;if(v>0)fx.push({id:+i.dataset.id,monto:v})});
  var r=await sb.rpc('ref_oleo_pago_guardar',{fecha:o.querySelector('#opF').value,monto:sm[1],referencia:o.querySelector('#opR').value,archivo:path,nota:o.querySelector('#opN').value,facturas:fx});
  if(r.error){aviso(r.error.message,'err');b.disabled=false;b.textContent='Guardar comprobante';return}
  aviso('Comprobante guardado','ok');o.remove();OXC.sel={};cobranzaOleo()};
}
function oxcPagos(P){
 $('oxB').innerHTML='<p class="dim">Comprobantes subidos. Un pago queda "Pagada" en definitiva cuando además se registra en CONTPAQi (el saldo de la factura baja a $0).</p><div class="tbl"><table><thead><tr><th>Fecha del pago</th><th class="num">Monto</th><th>Referencia</th><th>Facturas</th><th>Archivo</th><th></th></tr></thead><tbody>'+
  (P.map(function(p){return'<tr><td>'+ff(p.fecha)+'<br><small class="dim">subido '+fh(p.creado)+'</small></td><td class="num"><b>'+money0(p.monto)+'</b></td><td>'+esc(p.ref||'')+(p.nota?'<br><small class="dim">'+esc(p.nota)+'</small>':'')+'</td><td>'+(p.facturas||[]).map(function(f){return esc(f.folio)+' · '+money0(f.monto)}).join('<br>')+'</td><td>'+(p.archivo?'<a class="ck" data-arch="'+esc(p.archivo)+'">📎 Ver</a>':'')+'</td><td><button class="btn sm ghost" data-del="'+p.id+'">Quitar</button></td></tr>'}).join('')||'<tr><td colspan="6" class="dim">Todavía no hay comprobantes.</td></tr>')+'</tbody></table></div>';
 $('oxB').onclick=async function(e){var a=e.target.closest('[data-arch]'),d=e.target.closest('[data-del]');if(a)oxcVer(a.dataset.arch);
  if(d){if(!confirm('¿Quitar este comprobante? Las facturas vuelven a quedar sin comprobante.'))return;var r=await sb.rpc('ref_oleo_pago_borrar',{pid:+d.dataset.del});if(r.error)aviso(r.error.message,'err');else cobranzaOleo()}};
}
var OXCM=null;
async function oxcCorte(){
 var h=new Date();OXCM=OXCM||[h.getFullYear(),h.getMonth()];var y=OXCM[0],m=OXCM[1],d0=f2(new Date(y,m,1)),d1=f2(new Date(y,m+1,0));if(d1>hoyStr())d1=hoyStr();
 var MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
 $('oxB').innerHTML='<div class="fbar" style="margin-bottom:10px"><button class="btn sm ghost" id="ocA">◀</button><b style="min-width:150px;text-align:center">'+MES[m]+' '+y+'</b><button class="btn sm ghost" id="ocS">▶</button><span style="flex:1"></span><button class="btn ghost sm" id="ocX">Excel</button></div><div id="ocB"><div class="empty">Calculando…</div></div>';
 $('ocA').onclick=function(){OXCM=[m?y:y-1,m?m-1:11];oxcCorte()};$('ocS').onclick=function(){var n=[m===11?y+1:y,m===11?0:m+1];if(f2(new Date(n[0],n[1],1))<=hoyStr()){OXCM=n;oxcCorte()}};
 var r=await sb.rpc('ref_oleo_corte',{desde:d0,hasta:d1});var D=(r.data||[]);if(!$('ocB'))return;
 var T=D.reduce(function(a,x){a[0]+=Number(x.rem_t);a[1]+=Number(x.fac_t);a[2]+=Number(x.pag_t);a[3]+=x.rem_n;a[4]+=x.fac_n;return a},[0,0,0,0,0]);
 var DS=['dom','lun','mar','mié','jue','vie','sáb'];
 $('ocB').innerHTML='<div class="in-k">'+'<div class="in-kp"><p>Se le entregó (remisiones)</p><h3>'+mI(T[0])+'</h3><small>con IVA · '+num(T[3])+' remisiones</small></div><div class="in-kp"><p>Se le facturó</p><h3>'+mI(T[1])+'</h3><small>con IVA · '+num(T[4])+' facturas</small></div><div class="in-kp"><p>Pagos con comprobante</p><h3>'+mI(T[2])+'</h3><small>subidos al portal</small></div></div>'+
  '<div class="tbl"><table><thead><tr><th>Día</th><th class="num">Remisiones</th><th class="num">Entregado</th><th class="num">Facturas</th><th class="num">Facturado</th><th class="num">Pagos</th></tr></thead><tbody>'+
  D.map(function(x){var vacio=!x.rem_n&&!x.fac_n&&!x.pag_n;return'<tr class="'+(vacio?'':'ck')+'" data-d="'+x.dia+'"'+(vacio?' style="opacity:.45"':'')+'><td style="white-space:nowrap"><b>'+DS[new Date(x.dia+'T12:00:00').getDay()]+' '+x.dia.slice(8,10)+'/'+x.dia.slice(5,7)+'</b></td><td class="num">'+(x.rem_n||'')+'</td><td class="num">'+(x.rem_n?money0(x.rem_t):'')+'</td><td class="num">'+(x.fac_n||'')+'</td><td class="num">'+(x.fac_n?money0(x.fac_t):'')+'</td><td class="num">'+(x.pag_n?money0(x.pag_t):'')+'</td></tr>'}).join('')+'</tbody></table></div>'+
  '<p class="dim" style="margin-top:8px">Toque un día para ver sus remisiones, facturas y pagos. Días en gris: sin movimiento con Oleo.</p>';
 $('ocB').onclick=function(e){var tr=e.target.closest('tr.ck[data-d]');if(!tr)return;var x=D.filter(function(z){return z.dia===tr.dataset.d})[0];if(!x)return;
  var o=modal('<span class="tag">Corte Oleo</span><h3>'+DS[new Date(x.dia+'T12:00:00').getDay()]+' '+ff(x.dia)+'</h3>'+
   '<h4 style="margin:10px 0 6px">Remisiones ('+x.rem_n+') · '+money0(x.rem_t)+'</h4><div class="tbl"><table><tbody>'+((x.rem||[]).map(function(d){return'<tr class="ck" data-doc="'+d.id+'"><td><b>'+esc(d.folio)+'</b></td><td>'+(d.fac?'Facturada en '+esc(d.fac):'<span class="rf-neg">Sin facturar</span>')+'</td><td class="num">'+money0(d.total)+'</td></tr>'}).join('')||'<tr><td class="dim">Ninguna.</td></tr>')+'</tbody></table></div>'+
   '<h4 style="margin:14px 0 6px">Facturas ('+x.fac_n+') · '+money0(x.fac_t)+'</h4><div class="tbl"><table><tbody>'+((x.fac||[]).map(function(d){return'<tr class="ck" data-doc="'+d.id+'"><td><b>'+esc(d.folio)+'</b></td><td>'+(Number(d.saldo)>0.5?'debe '+money0(d.saldo):'<span style="color:#4ADE80">pagada</span>')+'</td><td class="num">'+money0(d.total)+'</td></tr>'}).join('')||'<tr><td class="dim">Ninguna.</td></tr>')+'</tbody></table></div>'+
   '<h4 style="margin:14px 0 6px">Pagos con comprobante · '+money0(x.pag_t)+'</h4><div class="tbl"><table><tbody>'+((x.pag||[]).map(function(d){return'<tr><td>'+esc(d.ref||'Sin referencia')+'</td><td class="num">'+money0(d.monto)+'</td></tr>'}).join('')||'<tr><td class="dim">Ninguno.</td></tr>')+'</tbody></table></div>'+
   '<div class="acts" style="margin-top:12px"><span style="flex:1"></span><button class="btn" id="ocC">Cerrar</button></div>',true);
  o.querySelector('#ocC').onclick=function(){o.remove()};o.addEventListener('click',function(ev){var dd=ev.target.closest('[data-doc]');if(dd)verDoc(+dd.dataset.doc)})};
 $('ocX').onclick=function(){xlsDe('Corte_Oleo_'+y+'-'+(m+1),[['dia','Día'],['rem_n','Remisiones'],['rem_t','Entregado con IVA'],['fac_n','Facturas'],['fac_t','Facturado con IVA'],['pag_t','Pagos con comprobante']],D.slice().reverse())};
}

// ================= Mostrador y Oleo por separado =================
async function mostradorOleo(rg,dir){
 var e=$('tbMO');if(!e)return;var r=await sb.rpc('ref_ventas_grupos',{desde:rg[0],hasta:rg[1]});if(!$('tbMO'))return;
 if(r.error||!r.data){e.innerHTML='';return}var X=r.data,G={};(X.grupos||[]).forEach(function(g){G[g.g]=g});
 var D=[['publico','Mostrador · público en general','#3b82f6'],['clientes','Mostrador · clientes con nombre','#22c55e'],['oleo','Oleohidráulica','#f97316']];
 var tot=0;D.forEach(function(d){tot+=Number((G[d[0]]||{}).neto||0)});
 var card=function(d){var g=G[d[0]]||{ventas:0,neto:0,piezas:0},n=Number(g.neto||0)*1.16;
  return'<div class="kpi" style="border-left:4px solid '+d[2]+'"><p>'+d[1]+'</p><h3>'+money(n)+'</h3><small>con IVA · '+num(g.ventas)+' venta'+(g.ventas==1?'':'s')+' · '+num(g.piezas)+' pzas'+(g.ventas?' · ticket '+money0(n/g.ventas):'')+(tot>0?' · '+Math.round(Number(g.neto)/tot*100)+' %':'')+'</small></div>'};
 var ms=(Number((G.publico||{}).neto||0)+Number((G.clientes||{}).neto||0))*1.16;
 var h='<div class="ch" style="margin-bottom:14px"><h4>Mostrador y Oleo por separado <span class="dim" style="font-weight:400">· todo con IVA</span></h4>'+
  '<div class="kpis">'+card(D[0])+card(D[1])+'<div class="kpi" style="border-left:4px solid #94a3b8"><p>Total mostrador</p><h3>'+money(ms)+'</h3><small>público + clientes</small></div>'+card(D[2])+'</div>';
 var dias={};(X.por_dia||[]).forEach(function(x){(dias[x.fecha]=dias[x.fecha]||{})[x.g]=Number(x.neto)*1.16});var F=Object.keys(dias).sort();
 if(F.length>1){var mx=0;F.forEach(function(f){var t=0;D.forEach(function(d){t+=dias[f][d[0]]||0});if(t>mx)mx=t});
  var W=Math.max(320,F.length*26),Hh=170,bw=Math.max(8,Math.floor(W/F.length)-6),sv='<svg viewBox="0 0 '+W+' '+(Hh+24)+'" style="width:100%;min-width:'+Math.min(W,900)+'px;height:auto">';
  F.forEach(function(f,i){var x=i*(W/F.length)+3,y=Hh;D.forEach(function(d){var v=dias[f][d[0]]||0;if(!v)return;var hh=Math.max(1,v/mx*(Hh-10));y-=hh;sv+='<rect x="'+x+'" y="'+y+'" width="'+bw+'" height="'+hh+'" rx="2" fill="'+d[2]+'"><title>'+f.slice(8,10)+'/'+f.slice(5,7)+' · '+d[1]+': '+money(v)+'</title></rect>'});
   if(F.length<=40||i%2===0)sv+='<text x="'+(x+bw/2)+'" y="'+(Hh+15)+'" font-size="10" text-anchor="middle" fill="currentColor" opacity=".6">'+f.slice(8,10)+'</text>'});
  sv+='</svg>';h+='<div style="overflow:auto;margin-top:8px">'+sv+'</div><div class="dim" style="font-size:.8rem;display:flex;gap:14px;flex-wrap:wrap">'+D.map(function(d){return'<span><i style="display:inline-block;width:10px;height:10px;border-radius:2px;background:'+d[2]+';margin-right:4px"></i>'+d[1]+'</span>'}).join('')+'</div>'}
 if(X.ult_oleo){var dd=Math.round((new Date(new Date().toDateString())-new Date(X.ult_oleo+'T00:00:00'))/864e5);if(dd>=2)h+='<div class="rf-al" style="margin-top:8px">⏰ La última venta registrada a Oleo es del '+ff(X.ult_oleo)+' ('+dd+' días). Si ya se le entregaron piezas, regístrenlas el mismo día.</div>'}
 if(!dir)h+='<p class="dim" style="margin-top:6px">Se muestra el día seleccionado.</p>';
 e.innerHTML=h+'</div>';
}

// ================= Dinero real sin descuentos (Dirección) =================
var PRF='Todos';
async function precioReal(rg){
 var e=$('tbPR');if(!e)return;e.innerHTML='<div class="ch" style="margin-bottom:14px"><h4>Dinero real sin descuentos</h4><p class="dim">Calculando…</p></div>';
 var r=await sb.rpc('ref_precio_real',{desde:rg[0],hasta:rg[1]});e=$('tbPR');if(!e)return;var X=r.data;
 if(r.error||!X){e.innerHTML='';return}
 var T=X.totales,dif=Number(T.a_lista)-Number(T.cobrado);
 function pint(){
  var L=(X.partidas||[]).filter(function(p){return PRF==='Todos'||p.grupo===PRF||(PRF==='Precio cambiado a mano'&&/cambiado/.test(p.tipo))});
  e.innerHTML='<div class="ch" style="margin-bottom:14px"><h4>Dinero real sin descuentos</h4><p class="dim">Cada pieza vendida comparada contra su precio de lista actual en CONTPAQi. Se separa el descuento capturado (el % que se ve en la nota) del <b>precio cambiado a mano</b> (cuando escriben un precio menor y no aparece como descuento). Importes sin IVA.</p>'+
   '<div class="kpis">'+
    '<div class="kpi"><p>Si se vendiera a precio de lista</p><h3>'+money(T.a_lista)+'</h3><small>'+num(T.partidas)+' partidas</small></div>'+
    '<div class="kpi"><p>Lo que se cobró</p><h3>'+money(T.cobrado)+'</h3><small class="'+(dif>0?'rf-neg':'')+'">'+(dif>0?'Se dejó de cobrar '+money0(dif):'Se cobró '+money0(-dif)+' arriba de lista')+'</small></div>'+
    '<div class="kpi"><p>Descuento capturado</p><h3>'+money0(T.por_desc)+'</h3><small>'+num(T.con_desc)+' partidas con % de descuento</small></div>'+
    '<div class="kpi"><p>Precio cambiado a mano</p><h3 class="'+(Number(T.por_precio)>0?'rf-neg':'')+'">'+money0(T.por_precio)+'</h3><small>'+num(T.cambiadas)+' partidas con precio menor al de lista, sin descuento visible'+(Number(T.arriba)>0?' · '+money0(T.arriba)+' capturado arriba de lista':'')+'</small></div>'+
   '</div><div class="charts">'+
    '<div class="ch"><h4>Por tipo de cliente</h4><div class="tbl" style="border:0"><table><thead><tr><th>Cliente</th><th class="num">A lista</th><th class="num">Cobrado</th><th class="num">Diferencia</th><th class="num">Precio a mano</th></tr></thead><tbody>'+
     (X.por_grupo||[]).map(function(g){var d=g.a_lista-g.cobrado;return'<tr><td>'+esc(g.grupo)+'</td><td class="num">'+money0(g.a_lista)+'</td><td class="num">'+money0(g.cobrado)+'</td><td class="num '+(d>0?'rf-neg':'')+'">'+(d>0?'−':'+')+money0(Math.abs(d))+'</td><td class="num">'+num(g.cambiadas)+'</td></tr>'}).join('')+'</tbody></table></div></div>'+
    '<div class="ch"><h4>Por persona</h4><div class="tbl" style="border:0"><table><thead><tr><th>Persona</th><th class="num">Dejó de cobrar</th><th class="num">En mostrador</th><th class="num">Precio a mano</th></tr></thead><tbody>'+
     (X.por_persona||[]).map(function(p){var d=Number(p.dif);return'<tr><td>'+esc(p.hizo)+'</td><td class="num '+(d>0?'rf-neg':'')+'">'+(d>0?money0(d):'—')+'</td><td class="num">'+(Number(p.mostrador_dif)>0?money0(p.mostrador_dif):'—')+'</td><td class="num">'+num(p.cambiadas)+' ('+money0(p.por_precio)+')</td></tr>'}).join('')+'</tbody></table></div></div>'+
   '</div><div class="rf-sub" style="margin-top:12px">'+['Todos','Mostrador','Precio cambiado a mano','Oleohidráulica','Otros clientes'].map(function(f){return'<span class="'+(PRF===f?'on':'')+'" data-prf="'+f+'">'+f+'</span>'}).join('')+'</div>'+
   (L.length?'<div class="tbl" style="border:0;max-height:460px"><table><thead><tr><th>Venta</th><th>Hizo</th><th>Cliente</th><th>Pieza</th><th class="num">Cant.</th><th class="num">Lista</th><th class="num">Cobrado c/u</th><th class="num">Menos</th><th class="num">Dejó de cobrar</th><th>Cómo</th></tr></thead><tbody>'+
    L.map(function(p){var mano=/cambiado/.test(p.tipo);return'<tr class="ck" data-doc="'+p.id+'"><td><b>'+esc(p.folio)+'</b><br><span class="dim">'+ff(p.fecha)+'</span></td><td>'+esc(p.hizo||'')+'</td><td>'+esc(p.cliente||'')+'</td><td><b>'+esc(p.clave)+'</b> '+esc(p.descr||'')+'</td><td class="num">'+num(p.cant)+'</td><td class="num">'+money0(p.lista)+'</td><td class="num">'+money0(p.cobr)+(Number(p.dp)>0?'<br><span class="dim">'+money0(p.capt)+' −'+pct(p.dp*100)+'</span>':'')+'</td><td class="num">'+pct(p.pct)+'</td><td class="num"><b>'+money0(p.dif)+'</b></td><td>'+(mano?'<span class="st re">'+esc(p.tipo)+'</span>':'<span class="st te">'+esc(p.tipo)+'</span>')+'</td></tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Nada en este filtro.</p>')+
   '<p class="dim" style="margin-top:8px">Se compara contra el precio de lista de hoy; si el precio de lista cambió después de la venta, la diferencia puede variar.</p></div>';
  [].forEach.call(e.querySelectorAll('[data-prf]'),function(b){b.onclick=function(){PRF=b.dataset.prf;pint()}});
  [].forEach.call(e.querySelectorAll('tr[data-doc]'),function(t){t.onclick=function(){verDoc(+t.dataset.doc)}});
 }
 pint();
}

// ================= Gastos fijos y punto de equilibrio (Dirección) =================
async function gastosCard(rg){
 var e=$('tbG');if(!e)return;var r=await sb.rpc('ref_gastos_resumen',{desde:rg[0],hasta:rg[1]});var G=r.data;e=$('tbG');if(!e)return;
 if(r.error||!G){e.innerHTML='';return}
 var un=G.utilidad_neta,falta=G.equilibrio_periodo!=null?G.equilibrio_periodo-G.venta:null,sinc=G.venta>0?1-G.venta_con_costo/G.venta:0,av=G.equilibrio_periodo?Math.round(G.venta/G.equilibrio_periodo*100):0;
 e.innerHTML='<div class="ch" style="margin-bottom:14px"><h4>Gastos fijos y punto de equilibrio <button class="btn sm" id="gfEd" style="float:right">Ver / editar gastos</button></h4>'+
  '<div class="kpis">'+
   '<div class="kpi"><p>Gastos fijos del periodo</p><h3>'+money0(G.periodo)+'</h3><small>'+money0(G.mensual)+' al mes'+(Number(G.periodo)!==Number(G.mensual)?' · parte proporcional a '+G.dias+' día(s)':'')+'</small></div>'+
   '<div class="kpi"><p>Margen sobre venta</p><h3>'+pct(G.margen_usado!=null?G.margen_usado*100:null)+'</h3><small>'+(G.margen_usado===G.margen?'de este periodo':'promedio de los últimos 3 meses')+'</small></div>'+
   '<div class="kpi"><p>Hay que vender (sin IVA)</p><h3>'+(G.equilibrio_periodo!=null?money0(G.equilibrio_periodo):'—')+'</h3><small>para cubrir los gastos del periodo'+(G.equilibrio_mes!=null?' · '+money0(G.equilibrio_mes)+' al mes':'')+'</small></div>'+
   '<div class="kpi"><p>'+(un!=null&&un<0?'Pérdida':'Ganancia')+' después de gastos</p><h3 class="'+(un!=null&&un<0?'rf-neg':'')+'">'+(un!=null?money0(un):'—')+'</h3><small>'+(falta!=null?(falta>0?'faltan '+money0(falta)+' de venta para no perder':'ya se cubrieron los gastos del periodo'):'')+'</small></div>'+
  '</div>'+(G.equilibrio_periodo?'<div class="rf-mini" style="height:10px;margin:8px 0"><i style="width:'+Math.min(100,av)+'%"></i></div><p class="dim">Vendido '+money0(G.venta)+' de '+money0(G.equilibrio_periodo)+' necesarios ('+av+' %).'+(sinc>0.05?' '+Math.round(sinc*100)+' % de lo vendido no tiene costo registrado; su ganancia se estimó con el margen promedio.':'')+'</p>':'')+'</div>';
 $('gfEd').onclick=function(){gastosEditar(rg)};
}
function gastosEditar(rg){
 sb.from('ref_gastos_fijos').select('*').order('orden').then(function(r){var L=r.data||[];
  function fila(g){return'<tr><td><input class="inp gfC" value="'+esc(g.concepto||'')+'"></td><td class="num"><input class="inp gfM" type="number" step="0.01" style="text-align:right;max-width:140px" value="'+(g.monto!=null?g.monto:'')+'"></td><td><button class="btn sm gfX" title="Quitar">✕</button></td></tr>'}
  var o=modal('<span class="tag">Refacciones</span><h3>Gastos fijos mensuales</h3><p class="dim">Lo que cuesta mantener abierta la refaccionaria cada mes. Con esto se calcula cuánto hay que vender para no perder.</p><div class="tbl" style="border:0"><table><thead><tr><th>Concepto</th><th class="num">Monto al mes</th><th></th></tr></thead><tbody id="gfB">'+L.map(fila).join('')+'</tbody></table></div><p><button class="btn sm" id="gfAdd">+ Agregar gasto</button> <b style="float:right" id="gfT"></b></p><div class="row" style="justify-content:flex-end;gap:8px;margin-top:12px"><button class="btn" id="gfCan">Cancelar</button><button class="btn pri" id="gfOk">Guardar</button></div>',true);
  function tot(){var t=0;o.querySelectorAll('.gfM').forEach(function(i){t+=Number(i.value)||0});o.querySelector('#gfT').textContent='Total: '+money0(t)}
  function bind(){o.querySelectorAll('.gfX').forEach(function(b){b.onclick=function(){b.closest('tr').remove();tot()}});o.querySelectorAll('.gfM').forEach(function(i){i.oninput=tot})}
  bind();tot();
  o.querySelector('#gfAdd').onclick=function(){o.querySelector('#gfB').insertAdjacentHTML('beforeend',fila({}));bind()};
  o.querySelector('#gfCan').onclick=function(){o.remove()};
  o.querySelector('#gfOk').onclick=async function(){var N=[];o.querySelectorAll('#gfB tr').forEach(function(tr,i){var c=tr.querySelector('.gfC').value.trim(),m=Number(tr.querySelector('.gfM').value);if(c)N.push({concepto:c,monto:isFinite(m)?m:0,orden:i+1})});
   var b=this;b.disabled=true;var d=await sb.rpc('ref_gastos_guardar',{lista:N});if(d.error){alert('No se pudo guardar: '+d.error.message);b.disabled=false;return}
   o.remove();gastosCard(rg)};
 })
}

// ================= Ventas en vivo (Dirección) =================
var VV={dia:null,vistos:{},t:null};
async function vivo(){
 VV.P=VV.P||{modo:'dia',ref:null};var d=perRango(VV.P)[0];clearInterval(VV.t);
 $('rbody').innerHTML=(await estadoSync())+perNav(VV.P,'vvN',true)+'<p class="dim" style="margin:-8px 0 14px">Cada venta que se captura en CONTPAQi, con quién la hizo, cantidades, precio, costo y margen. Se actualiza sola cada minuto. Toque una venta para ver todo.</p><div id="vvB"><div class="empty">Cargando…</div></div>';
 perBind(VV.P,'vvN',vivo);
 async function carga(){if(TAB!=='vivo'||!$('vvB')){clearInterval(VV.t);return}
  var r=await sb.rpc('ref_ventas_vivo',{lim:300,dia:d});var L=r.data||[];if(TAB!=='vivo'||!$('vvB'))return;
  var ok=L.filter(function(v){return!v.cancelado&&!v.eliminado&&v.concepto!=='Devolución'}),tot=0,cst=0,pz=0;var bas=0,sinp=0;ok.forEach(function(v){tot+=Number(v.neto);cst+=Number(v.costo||0);bas+=Number(v.neto_con_costo||0);pz+=Number(v.piezas||0);if(!Number(v.partidas_n))sinp++});
  var primera=!Object.keys(VV.vistos).length;
  $('vvB').innerHTML='<div class="kpis"><div class="kpi"><p>Ventas</p><h3>'+ok.length+'</h3><small>'+(L.length>ok.length?(L.length-ok.length)+' cancelada(s) o devolución':'')+'</small></div><div class="kpi"><p>Vendido (sin IVA)</p><h3>'+money(tot)+'</h3><small>'+num(pz)+' piezas</small></div><div class="kpi"><p>Utilidad</p><h3>'+(bas>0?money(bas-cst):'—')+'</h3><small>'+(bas>0?pct((bas-cst)/bas*100)+' sobre lo vendido con último precio de compra':'')+(tot-bas>0.5?'<br>'+money(tot-bas)+' sin compra registrada (no entran)':'')+(sinp?'<br><span class="rf-neg">'+sinp+' venta(s) aún sin productos: CONTPAQi no los ha enviado</span>':'')+'</small></div><div class="kpi"><p>Última venta</p><h3>'+(ok[0]?esc(String(ok[0].capturada).slice(11,16)):'—')+'</h3><small>'+(ok[0]?esc(ok[0].capturo)+' · '+money(ok[0].neto):'')+'</small></div></div>'+
   (L.length?L.map(function(v){var nuevo=!primera&&!VV.vistos[v.id],m=Number(v.neto_con_costo)>0&&v.costo!=null?(Number(v.neto_con_costo)-Number(v.costo))/Number(v.neto_con_costo)*100:null,bajo=v.costo!=null&&Number(v.neto_con_costo)<Number(v.costo);
    return'<div class="rf-vv'+(nuevo?' nuevo':'')+(v.cancelado||v.eliminado?' canc':'')+'" data-v="'+v.id+'"><div class="h"><b>'+esc(String(v.capturada).slice(11,16))+'</b><span>'+esc(v.concepto)+' '+esc(v.serie||'')+esc(v.folio||'')+'</span><span class="cl">'+esc(v.cliente||'')+'</span><span class="dim">capturó <b>'+esc(v.capturo)+'</b></span>'+
     '<span class="num">'+num(v.piezas)+' pzas</span><span class="num"><b>'+money(v.neto)+'</b></span><span class="num">'+(m==null?'':sem(bajo?'r':m<15?'a':'v',(bajo?'Debajo del costo · ':'')+pct(m)))+'</span>'+(v.cancelado?'<span class="st re">Cancelada</span>':'')+(v.eliminado?'<span class="st re">Borrada</span>':'')+'</div>'+
     '<div class="d hide"><div class="tbl" style="border:0"><table><thead><tr><th>Clave</th><th>Pieza</th><th class="num">Cant.</th><th class="num">Precio</th><th class="num">Precio de lista</th><th class="num">Importe</th><th class="num">Último precio de compra</th><th class="num">Margen</th></tr></thead><tbody>'+
     (v.partidas||[]).map(function(p){var mm=Number(p.precio)>0&&Number(p.costo)>0?(Number(p.precio)-Number(p.costo))/Number(p.precio)*100:null,desc=Number(p.lista)>0&&Number(p.precio)<Number(p.lista)*0.8;
      return'<tr><td>'+esc(p.codigo||'')+'</td><td>'+esc(p.descripcion||'')+'</td><td class="num">'+num(p.cantidad)+'</td><td class="num'+(desc?' rf-neg':'')+'">'+money(p.precio)+'</td><td class="num">'+(Number(p.lista)?money(p.lista):'—')+'</td><td class="num">'+money(p.neto)+'</td><td class="num">'+(Number(p.costo)?money(p.costo)+(p.costo_fecha?'<br><span class="dim">'+ff(p.costo_fecha)+'</span>':''):'<span class="dim">sin compra</span>')+'</td><td class="num'+(mm!=null&&mm<0?' rf-neg':'')+'">'+(mm==null?'—':pct(mm))+'</td></tr>'}).join('')+(!(v.partidas||[]).length?'<tr><td colspan="8" class="rf-neg">CONTPAQi aún no envía los productos de esta venta.</td></tr>':'')+'</tbody></table></div></div></div>'}).join(''):'<div class="empty">No hay ventas capturadas en CONTPAQi este día.</div>');
  L.forEach(function(v){VV.vistos[v.id]=1});
  [].forEach.call($('vvB').querySelectorAll('.rf-vv .h'),function(h){h.onclick=function(){if(esDirR())verDoc(+h.parentNode.dataset.v);else h.nextSibling.classList.toggle('hide')}});
 }
 await carga();if(d===hoyStr())VV.t=setInterval(carga,60000);
}

// ================= Periodos: día, semana, mes, año con flechas =================
var PER={modo:'dia',ref:null},CT={modo:'mes',ref:null,sub:'al'},CL={modo:'anio',ref:null},SUB={};
function f2(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function pd(s){var p=String(s).split('-');return new Date(+p[0],+p[1]-1,+p[2])}
var MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'],DIAS=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
function perRango(P){var r=pd(P.ref||hoyStr()),a,b,lab;
 if(P.modo==='sem'){var dw=(r.getDay()+6)%7;a=new Date(r);a.setDate(r.getDate()-dw);b=new Date(a);b.setDate(a.getDate()+6);lab='Semana del '+a.getDate()+' '+MESES[a.getMonth()].slice(0,3)+' al '+b.getDate()+' '+MESES[b.getMonth()].slice(0,3)+' '+b.getFullYear()}
 else if(P.modo==='mes'){a=new Date(r.getFullYear(),r.getMonth(),1);b=new Date(r.getFullYear(),r.getMonth()+1,0);lab=MESES[a.getMonth()][0].toUpperCase()+MESES[a.getMonth()].slice(1)+' '+a.getFullYear()}
 else if(P.modo==='anio'){a=new Date(r.getFullYear(),0,1);b=new Date(r.getFullYear(),11,31);lab='Año '+a.getFullYear()}
 else{a=r;b=r;lab=DIAS[r.getDay()][0].toUpperCase()+DIAS[r.getDay()].slice(1)+' '+r.getDate()+' de '+MESES[r.getMonth()]+' '+r.getFullYear()}
 var hoy=pd(hoyStr());if(b>hoy)b=hoy;return[f2(a),f2(b),lab]}
function perMover(P,n){var r=pd(P.ref||hoyStr());if(P.modo==='sem')r.setDate(r.getDate()+7*n);else if(P.modo==='mes')r=new Date(r.getFullYear(),r.getMonth()+n,1);else if(P.modo==='anio')r=new Date(r.getFullYear()+n,0,1);else r.setDate(r.getDate()+n);
 var hoy=pd(hoyStr());if(r>hoy)r=hoy;P.ref=f2(r)}
function perNav(P,id,solodia,extra){var rg=perRango(P),hoy=hoyStr(),alFin=rg[1]>=hoy;
 return'<div class="fbar rf-per" id="'+id+'">'+(solodia?'':'<div class="rf-modos">'+[['dia','Día'],['sem','Semana'],['mes','Mes'],['anio','Año']].map(function(m){return'<button class="btn sm '+(P.modo===m[0]?'':'ghost')+'" data-m="'+m[0]+'">'+m[1]+'</button>'}).join('')+'</div>')+
  '<div class="rf-nav"><button class="btn ghost sm" data-n="-1" aria-label="Anterior">◀</button><label class="rf-lab">'+esc(rg[2])+'<input type="date" data-f max="'+hoy+'" value="'+(P.ref||hoy)+'"></label><button class="btn ghost sm" data-n="1"'+(alFin?' disabled':'')+' aria-label="Siguiente">▶</button>'+
  (P.ref&&P.ref!==hoy?'<button class="btn ghost sm" data-h>Hoy</button>':'')+'</div>'+(extra||'')+'</div>'}
function perBind(P,id,fn){var b=$(id);if(!b)return;
 [].forEach.call(b.querySelectorAll('[data-m]'),function(x){x.onclick=function(){P.modo=x.dataset.m;fn()}});
 [].forEach.call(b.querySelectorAll('[data-n]'),function(x){x.onclick=function(){perMover(P,+x.dataset.n);fn()}});
 var h=b.querySelector('[data-h]');if(h)h.onclick=function(){P.ref=null;fn()};
 var i=b.querySelector('[data-f]');i.onchange=function(){if(i.value){P.ref=i.value;fn()}};
 var l=b.querySelector('.rf-lab');l.onclick=function(e){if(e.target===i)return;try{i.showPicker()}catch(x){i.focus();i.click()}}}
function subTabs(key,L,fn){var cur=SUB[key]||L[0][0];if(!L.some(function(x){return x[0]===cur}))cur=L[0][0];SUB[key]=cur;
 var s=$('rsub');s.innerHTML='<div class="rf-sub">'+L.map(function(x){return'<span class="'+(x[0]===cur?'on':'')+'" data-s="'+x[0]+'">'+x[1]+'</span>'}).join('')+'</div>';
 s.onclick=function(e){var t=e.target.closest('[data-s]');if(t){SUB[key]=t.dataset.s;fn()}};return cur}
function pctCambio(a,b){if(!(Number(b)>0))return'';var c=(Number(a)-Number(b))/Number(b)*100;return'<span class="'+(c>=0?'rf-pos2':'rf-neg')+'">'+(c>=0?'▲ ':'▼ ')+pct(Math.abs(c))+'</span>'}

// ================= Detalle de cualquier documento =================
async function verDoc(id){
 var o=modal('<div class="empty">Abriendo documento…</div>',true);
 var r=await sb.rpc('ref_doc_detalle',{did:id});var X=r.data;
 if(r.error||!X){o.querySelector('.mdl').innerHTML='<p>No se pudo abrir el documento.</p><div class="acts"><button class="btn" id="dX">Cerrar</button></div>';o.querySelector('#dX').onclick=function(){o.remove()};return}
 var d=X.doc,P2=X.partidas||[],cst=0;P2.forEach(function(p){var c=Number(p.costo_compra)||Number(p.costo_cq)||0;cst+=c*Number(p.cantidad)});
 o.querySelector('.mdl').innerHTML='<span class="tag">'+esc(d.concepto)+'</span><h3>'+esc(d.serie||'')+esc(d.folio||'')+' · '+esc(d.cliente||'')+'</h3>'+
  (d.cancelado?'<div class="reco" style="border-color:rgba(239,68,68,.5)"><b>Cancelado</b>'+(d.cancelada_el?' el '+esc(d.cancelada_el):'')+(d.cancelo?' por <b>'+esc(d.cancelo)+'</b>':'')+'</div>':'')+
  (d.eliminado?'<div class="reco" style="border-color:rgba(239,68,68,.5)"><b>Borrado en CONTPAQi</b>'+(d.borrada_el?' el '+esc(d.borrada_el):'')+(d.borro?' por <b>'+esc(d.borro)+'</b>':'')+'</div>':'')+
  '<div class="kpis"><div class="kpi"><p>Fecha del documento</p><h3 style="font-size:1.1rem">'+ff(d.fecha)+'</h3><small>capturado '+esc(d.capturada||'')+'</small></div><div class="kpi"><p>Capturó</p><h3 style="font-size:1.1rem">'+esc(d.capturo||'—')+'</h3></div>'+
  '<div class="kpi"><p>Importe</p><h3 style="font-size:1.1rem">'+money(d.neto)+'</h3><small>'+(d.moneda==='USD'?'en dólares, tipo de cambio '+num(d.tc):'')+'</small></div>'+(d.clase==='venta'?'<div class="kpi"><p>Utilidad</p><h3 style="font-size:1.1rem">'+(cst>0?money(Number(d.neto)-cst):'—')+'</h3><small>'+(cst>0&&d.neto>0?pct((d.neto-cst)/d.neto*100):'')+'</small></div>':'')+'</div>'+
  '<h4 style="margin:14px 0 6px">Partidas</h4><div class="tbl"><table><thead><tr><th>Clave</th><th>Pieza</th><th class="num">Cant.</th><th class="num">Precio</th><th class="num">Precio de lista</th><th class="num">Importe</th><th class="num">Costo de compra</th><th class="num">Margen</th></tr></thead><tbody>'+
  P2.map(function(p){var c=Number(p.costo_compra)||0,pr=Number(p.precio)||0,m=c>0&&pr>0?(pr-c)/pr*100:null,low=Number(p.lista)>0&&pr<Number(p.lista)*0.8;
   return'<tr class="ck" data-pid="'+(p.pid||'')+'"><td><b>'+esc(p.codigo||'')+'</b></td><td>'+esc(p.descripcion||'')+'</td><td class="num">'+num(p.cantidad)+' '+esc(p.unidad||'')+'</td><td class="num'+(low?' rf-neg':'')+'">'+money(pr)+'</td><td class="num">'+(Number(p.lista)?money(p.lista):'—')+'</td><td class="num">'+money(p.neto)+'</td><td class="num">'+(c?money(c):'—')+'</td><td class="num'+(m!=null&&m<0?' rf-neg':'')+'">'+(m==null?'—':pct(m))+'</td></tr>'}).join('')+'</tbody></table></div>'+
  ((X.relacionados||[]).length?'<h4 style="margin:14px 0 6px">Documentos relacionados</h4>'+X.relacionados.map(function(x){return'<div class="rf-al ck" data-doc="'+x.id+'" style="cursor:pointer"><b>'+esc(x.concepto)+' '+esc(x.folio||'')+'</b> · '+ff(x.fecha)+' · '+money(x.neto)+(x.cancelado?' · cancelado':'')+'</div>'}).join(''):'')+
  ((X.cambios||[]).length?'<h4 style="margin:14px 0 6px">Cambios detectados</h4>'+X.cambios.map(function(c){return'<div class="rf-al"><b>'+esc(c.tipo)+'</b> · '+fh(c.detectado)+(c.antes!=null?' · antes <b>'+esc(c.antes)+'</b> → <b>'+esc(c.despues||'')+'</b>':'')+(c.detalle?'<br><span class="dim">'+esc(c.detalle)+'</span>':'')+'</div>'}).join(''):'')+
  ((X.bitacora||[]).length?'<h4 style="margin:14px 0 6px">Bitácora de CONTPAQi</h4>'+X.bitacora.map(function(b){return'<div class="rf-al">'+esc(b.cuando)+' · <b>'+esc(b.quien||'')+'</b> · '+esc({New:'creó',Edit:'modificó',Delete:'borró'}[b.accion]||b.accion)+' '+esc(/Payment/.test(b.que+b.detalle)?'un cobro':b.que)+'</div>'}).join(''):'')+
  '<div class="acts"><button class="btn" id="dX">Cerrar</button></div>';
 o.querySelector('#dX').onclick=function(){o.remove()};
 [].forEach.call(o.querySelectorAll('[data-doc]'),function(x){x.onclick=function(){verDoc(+x.dataset.doc)}});
 [].forEach.call(o.querySelectorAll('tr[data-pid]'),function(x){x.onclick=function(){var p=+x.dataset.pid&&prod(+x.dataset.pid);if(p)editarP(p)}});
}

// ================= Auditoría de cobros (Dirección) =================
var AU={de:new Date().getFullYear()+'-01-01',a:null,X:null,M:{}};
var AU_EST=['Pendiente','Correcto, no pasa nada','Cancelar factura','Cancelar remisión','Preguntar','Ya se corrigió'];
function auD(x){return x?String(x).slice(0,10).split('-').reverse().join('/'):''}
function auDias(a,b){return Math.round(Math.abs(new Date(b)-new Date(a))/864e5)}
async function auditoria(){
 if(!AU.a)AU.a=hoyStr();
 $('rbody').innerHTML='<div class="fbar"><label>Del</label><input type="date" class="inp" id="auDe" value="'+AU.de+'"><label>al</label><input type="date" class="inp" id="auA" value="'+AU.a+'"><button class="btn sm" id="auX" style="margin-left:auto">Descargar Excel</button><button class="btn sm" id="auP">Imprimir</button></div><div id="auB"><div class="empty">Revisando todos los documentos del periodo… (tarda unos segundos)</div></div>';
 $('auDe').onchange=function(){AU.de=this.value;AU.X=null;auditoria()};$('auA').onchange=function(){AU.a=this.value;AU.X=null;auditoria()};
 $('auX').onclick=auExcel;$('auP').onclick=function(){window.print()};
 var r=await sb.rpc('ref_auditoria',{desde:AU.de,hasta:AU.a}),m=await sb.from('ref_aud_marcas').select('*');if(!$('auB'))return;
 if(r.error||!r.data){$('auB').innerHTML='<div class="empty">No se pudo revisar: '+esc(r.error?r.error.message:'')+'</div>';return}
 AU.X=r.data;AU.M={};(m.data||[]).forEach(function(x){AU.M[x.clave]=x});
 var X=AU.X;X.dobles.forEach(function(d){var F=d.facturas||[],mn=1e9;for(var i=1;i<F.length;i++)mn=Math.min(mn,auDias(F[i-1].fecha,F[i].fecha));d.dias=F.length>1?mn:null;
  d.sin_pagar=F.some(function(f){return Number(f.saldo)>0.5});d.prioridad=(d.dias!=null&&d.dias<=15)||Number(d.exceso_con_iva)>=10000?'Alta':d.dias!=null&&d.dias<=45?'Media':'Baja'});
 X.dobles.sort(function(a,b){var p={Alta:0,Media:1,Baja:2};return p[a.prioridad]-p[b.prioridad]||b.exceso_con_iva-a.exceso_con_iva});
 function sum(L,k){return L.reduce(function(s,x){return s+(Number(x[k])||0)},0)}
 function est(cl){var e=AU.M[cl];return'<select class="inp auE" data-cl="'+esc(cl)+'" style="min-width:150px">'+AU_EST.map(function(o){return'<option'+((e?e.estado:'Pendiente')===o?' selected':'')+'>'+o+'</option>'}).join('')+'</select><input class="inp auN" data-cl="'+esc(cl)+'" placeholder="Nota" style="margin-top:4px;min-width:150px" value="'+esc(e&&e.nota||'')+'">'}
 function dl(id,t){return'<a href="javascript:void 0" class="auDoc" data-doc="'+id+'" style="color:var(--orl)"><b>'+esc(t)+'</b></a>'}
 function sec(tit,sub,L,cols){return'<div class="ch rf-sec" style="margin-bottom:14px"><h4>'+tit+' <span class="dim">('+L.length+')</span></h4><p class="dim">'+sub+'</p>'+(L.length?'<div class="tbl" style="border:0;max-height:560px"><table><thead><tr>'+cols.map(function(c){return'<th'+(c[2]?' class="num"':'')+'>'+c[0]+'</th>'}).join('')+'</tr></thead><tbody>'+
  L.map(function(x){return'<tr>'+cols.map(function(c){return'<td'+(c[2]?' class="num"':'')+'>'+c[1](x)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Nada en el periodo.</p>')+'</div>'}
 var pr=function(x){return'<span class="st '+(x.prioridad==='Alta'?'re':x.prioridad==='Media'?'pa':'te')+'">'+x.prioridad+'</span>'};
 $('auB').innerHTML='<div class="reco">Esta revisión compara cada factura contra su cotización y su remisión en CONTPAQi. <b>Es una lista para revisar, no una acusación:</b> una cotización vieja se puede reusar para un trabajo que se repite. Marque cada caso y anote qué le dijeron. Las facturas solo se pueden cancelar en CONTPAQi (y ante el SAT); aquí queda el registro de cuáles hay que cancelar.</div>'+
  '<div class="kpis"><div class="kpi"><p>Facturado de más contra cotización</p><h3>'+money0(sum(X.dobles,'exceso_con_iva'))+'</h3><small>'+X.dobles.length+' cotizaciones · '+X.dobles.filter(function(d){return d.prioridad==='Alta'}).length+' de prioridad alta</small></div>'+
  '<div class="kpi"><p>Cobrado arriba de lo cotizado</p><h3>'+money0(sum(X.sobreprecio,'diferencia'))+'</h3><small>'+X.sobreprecio.length+' partidas · sin IVA</small></div>'+
  '<div class="kpi"><p>Remisiones vivas con factura cancelada</p><h3>'+money0(sum(X.remisiones_vivas,'total'))+'</h3><small>'+X.remisiones_vivas.length+' remisiones · inflan la venta</small></div>'+
  '<div class="kpi"><p>Oleohidráulica debe</p><h3>'+money0(sum(X.oleo_saldo,'saldo'))+'</h3><small>'+X.oleo_saldo.length+' facturas con saldo</small></div></div>'+
  sec('1. Mismas piezas facturadas más veces de lo cotizado','Dos o más facturas vigentes sacadas de la misma cotización que suman más piezas de las cotizadas. Prioridad alta: facturas a 15 días o menos una de otra, o más de $10,000 de diferencia.',X.dobles,[
   ['Prioridad',pr],['Cotización',function(x){return'<b>'+esc(x.cotizacion)+'</b><br><span class="dim">'+auD(x.fecha_cot)+' · '+money0(x.total_cot)+'</span>'}],['Cliente',function(x){return esc(x.cliente)}],
   ['Facturas vigentes',function(x){return(x.facturas||[]).map(function(f){return dl(f.id,f.factura)+' '+auD(f.fecha)+' · '+money0(f.total)+' · '+(Number(f.saldo)>0.5?'<span class="rf-neg">debe '+money0(f.saldo)+'</span>':'pagada')+' · '+esc(f.hizo||'')+' <span class="dim">(rem. '+esc(f.remision)+')</span>'}).join('<br>')}],
   ['Piezas de más',function(x){return(x.piezas||[]).map(function(p){return'<b>'+esc(p.clave)+'</b> cot. '+num(p.cotizado)+' → fact. '+num(p.facturado)}).join('<br>')}],
   ['Días entre facturas',function(x){return x.dias==null?'—':num(x.dias)},1],['De más (con IVA)',function(x){return'<b>'+money0(x.exceso_con_iva)+'</b>'},1],['Qué hacer',function(x){return est('dob:'+x.cotizacion)}]])+
  sec('2. Facturas idénticas','Mismo cliente, mismo total y máximo 10 días de diferencia, ambas vigentes y de remisiones distintas.',X.identicas,[
   ['Cliente',function(x){return esc(x.cliente)}],['Total',function(x){return money0(x.total)},1],['Factura 1',function(x){return dl(x.id_1,x.factura_1)+'<br><span class="dim">'+auD(x.fecha_1)+' · '+esc(x.hizo_1||'')+' · rem. '+esc(x.remision_1)+'</span>'}],
   ['Factura 2',function(x){return dl(x.id_2,x.factura_2)+'<br><span class="dim">'+auD(x.fecha_2)+' · '+esc(x.hizo_2||'')+' · rem. '+esc(x.remision_2)+'</span>'}],['Pagadas',function(x){return(Number(x.pagado_1)>0?'1 sí':'1 no')+' · '+(Number(x.pagado_2)>0?'2 sí':'2 no')}],['Qué hacer',function(x){return est('ide:'+x.factura_1+'-'+x.factura_2)}]])+
  sec('3. Cobrado arriba del precio cotizado','Partidas facturadas a un precio mayor que el de su cotización (más de 2 %).',X.sobreprecio,[
   ['Factura',function(x){return dl(x.id,x.factura)+'<br><span class="dim">'+auD(x.fecha)+' · cot. '+esc(x.cotizacion)+'</span>'}],['Cliente',function(x){return esc(x.cliente)}],['Hizo',function(x){return esc(x.hizo||'')}],
   ['Pieza',function(x){return'<b>'+esc(x.clave)+'</b> '+esc(x.descr||'')}],['Cant.',function(x){return num(x.cant)},1],['Cotizado',function(x){return money0(x.precio_cot)},1],['Facturado',function(x){return money0(x.precio_fact)},1],['De más (sin IVA)',function(x){return'<b>'+money0(x.diferencia)+'</b>'},1],['Qué hacer',function(x){return est('sob:'+x.factura+':'+x.clave)}]])+
  sec('4. Remisiones vivas cuya factura se canceló','La factura se canceló pero la remisión sigue activa: cuenta como venta y descontó inventario. Si tiene "reemplazo", la venta se volvió a hacer en otra remisión y esta debe cancelarse.',X.remisiones_vivas,[
   ['Remisión',function(x){return dl(x.id,x.remision)+'<br><span class="dim">'+auD(x.fecha)+'</span>'}],['Cliente',function(x){return esc(x.cliente)}],['Hizo',function(x){return esc(x.hizo||'')}],['Factura',function(x){return esc(x.facturas||'')}],['Reemplazo',function(x){return x.reemplazo?'<b>'+esc(x.reemplazo)+'</b>':'—'}],['Total',function(x){return money0(x.total)},1],['Qué hacer',function(x){return est('rem:'+x.remision)}]])+
  sec('5. Ajustes de inventario que meten piezas justo antes de venderlas','Un ajuste de entrada (sin compra) seguido, en menos de 2 días, de una venta de la misma pieza. Así se puede vender algo que el sistema decía que ya no había.',X.ajustes,[
   ['Ajuste',function(x){return auD(x.fecha_ajuste)+' '+String(x.fecha_ajuste).slice(11,16)+'<br><span class="dim">'+esc(x.hizo_ajuste||'')+'</span>'}],['Pieza',function(x){return'<b>'+esc(x.clave)+'</b> '+esc(x.descr||'')+' <span class="dim">+'+num(x.cant_ajuste)+'</span>'}],
   ['Venta',function(x){return dl(x.id,x.remision)+' '+auD(x.fecha_venta)+' '+String(x.fecha_venta).slice(11,16)+'<br><span class="dim">'+esc(x.hizo_venta||'')+' · '+esc(x.cliente||'')+'</span>'}],['Cant. vendida',function(x){return num(x.cant_vendida)},1],['Importe',function(x){return money0(x.importe)},1],['Qué hacer',function(x){return est('aju:'+x.id_ajuste+':'+x.remision+':'+x.clave)}]])+
  sec('6. Documentos y partidas borrados','Lo que se borró en CONTPAQi (no cancelado): quién lo hizo y quién lo borró. Una factura borrada puede seguir vigente ante el SAT.',X.borrados,[
   ['Documento',function(x){return dl(x.id,(x.tipo||'')+' '+(x.documento||''))+'<br><span class="dim">'+auD(x.fecha)+'</span>'}],['Qué se borró',function(x){return esc(x.que)}],['Cliente',function(x){return esc(x.cliente||'')}],['Hizo',function(x){return esc(x.hizo||'')}],['Borró',function(x){return'<b>'+esc(x.borro||'')+'</b><br><span class="dim">'+auD(x.cuando)+'</span>'}],['Importe',function(x){return money0(x.total)},1],['Qué hacer',function(x){return est('bor:'+x.id+':'+x.que)}]])+
  sec('7. Facturas canceladas','Quién la hizo, quién la canceló y cuándo.',X.canceladas,[
   ['Factura',function(x){return dl(x.id,x.factura)+'<br><span class="dim">'+auD(x.fecha)+(x.remision?' · rem. '+esc(x.remision):'')+'</span>'}],['Cliente',function(x){return esc(x.cliente||'')}],['Hizo',function(x){return esc(x.hizo||'')}],['Canceló',function(x){return esc(x.cancelo||'')+'<br><span class="dim">'+auD(x.cuando)+'</span>'}],['Total',function(x){return money0(x.total)},1]])+
  sec('8. Facturas de Oleohidráulica con saldo pendiente','Lo que la refaccionaria tiene por cobrar a Oleohidráulica. Revise contra Contabilidad antes de pagar las marcadas arriba.',X.oleo_saldo,[
   ['Factura',function(x){return dl(x.id,x.factura)+'<br><span class="dim">'+auD(x.fecha)+' · rem. '+esc(x.remision)+(x.cotizacion?' · cot. '+esc(x.cotizacion):'')+'</span>'}],['Hizo',function(x){return esc(x.hizo||'')}],['Total',function(x){return money0(x.total)},1],['Pagado',function(x){return money0(x.pagado)},1],['Saldo',function(x){return'<b>'+money0(x.saldo)+'</b>'},1],['Qué hacer',function(x){return est('ole:'+x.factura)}]]);
 [].forEach.call($('auB').querySelectorAll('.auDoc'),function(a){a.onclick=function(){verDoc(+a.dataset.doc)}});
 function guarda(cl){var e=$('auB').querySelector('.auE[data-cl="'+cl.replace(/"/g,'\\"')+'"]'),n=$('auB').querySelector('.auN[data-cl="'+cl.replace(/"/g,'\\"')+'"]');
  var row={clave:cl,estado:e.value,nota:n.value.trim()||null,cuando:new Date().toISOString()};AU.M[cl]=row;sb.from('ref_aud_marcas').upsert(row).then(function(r){if(r.error)alert('No se guardó: '+r.error.message)})}
 [].forEach.call($('auB').querySelectorAll('.auE'),function(e){e.onchange=function(){guarda(e.dataset.cl)}});
 [].forEach.call($('auB').querySelectorAll('.auN'),function(e){e.onchange=function(){guarda(e.dataset.cl)}});
}
function auExcel(){var X=AU.X;if(!X){alert('Espere a que termine la revisión.');return}
 function m(cl,o){var e=AU.M[cl];o['Qué hacer']=e?e.estado:'Pendiente';o['Nota']=e&&e.nota||'';return o}
 function n(v){return v==null||v===''?'':Math.round(Number(v)*100)/100}
 var wb=XLSX.utils.book_new();function hoja(nom,L){var ws=XLSX.utils.json_to_sheet(L.length?L:[{'Sin casos':''}]);ws['!cols']=Object.keys(L[0]||{a:1}).map(function(){return{wch:18}});XLSX.utils.book_append_sheet(wb,ws,nom)}
 var D=[];X.dobles.forEach(function(d){(d.facturas||[]).forEach(function(f,i){D.push(m('dob:'+d.cotizacion,{'Prioridad':d.prioridad,'Cotización':d.cotizacion,'Fecha cotización':auD(d.fecha_cot),'Total cotización':n(d.total_cot),'Cliente':d.cliente,'Factura':f.factura,'Remisión':f.remision,'Fecha factura':auD(f.fecha),'Total factura':n(f.total),'Pagado':n(f.pagado),'Saldo':n(f.saldo),'Hizo':f.hizo,
  'Piezas de más':i?'':(d.piezas||[]).map(function(p){return p.clave+' cot '+p.cotizado+' → fact '+p.facturado}).join('; '),'Días entre facturas':i?'':d.dias,'De más con IVA (por cotización)':i?'':n(d.exceso_con_iva)}))})});
 hoja('1 Facturado de más',D);
 hoja('2 Facturas idénticas',X.identicas.map(function(x){return m('ide:'+x.factura_1+'-'+x.factura_2,{'Cliente':x.cliente,'Total':n(x.total),'Factura 1':x.factura_1,'Fecha 1':auD(x.fecha_1),'Hizo 1':x.hizo_1,'Remisión 1':x.remision_1,'Pagado 1':n(x.pagado_1),'Factura 2':x.factura_2,'Fecha 2':auD(x.fecha_2),'Hizo 2':x.hizo_2,'Remisión 2':x.remision_2,'Pagado 2':n(x.pagado_2)})}));
 hoja('3 Arriba de cotización',X.sobreprecio.map(function(x){return m('sob:'+x.factura+':'+x.clave,{'Factura':x.factura,'Fecha':auD(x.fecha),'Remisión':x.remision,'Cotización':x.cotizacion,'Cliente':x.cliente,'Hizo':x.hizo,'Clave':x.clave,'Pieza':x.descr,'Cantidad':n(x.cant),'Precio cotizado':n(x.precio_cot),'Precio facturado':n(x.precio_fact),'De más sin IVA':n(x.diferencia)})}));
 hoja('4 Remisiones vivas',X.remisiones_vivas.map(function(x){return m('rem:'+x.remision,{'Remisión':x.remision,'Fecha':auD(x.fecha),'Cliente':x.cliente,'Hizo':x.hizo,'Factura':x.facturas,'Reemplazo':x.reemplazo||'','Total':n(x.total)})}));
 hoja('5 Ajustes antes de venta',X.ajustes.map(function(x){return m('aju:'+x.id_ajuste+':'+x.remision+':'+x.clave,{'Fecha ajuste':String(x.fecha_ajuste).slice(0,16).replace('T',' '),'Hizo ajuste':x.hizo_ajuste,'Clave':x.clave,'Pieza':x.descr,'Cant. ajuste':n(x.cant_ajuste),'Remisión':x.remision,'Fecha venta':String(x.fecha_venta).slice(0,16).replace('T',' '),'Hizo venta':x.hizo_venta,'Cliente':x.cliente,'Cant. vendida':n(x.cant_vendida),'Importe':n(x.importe)})}));
 hoja('6 Borrados',X.borrados.map(function(x){return m('bor:'+x.id+':'+x.que,{'Tipo':x.tipo,'Documento':x.documento,'Fecha':auD(x.fecha),'Qué se borró':x.que,'Cliente':x.cliente,'Hizo':x.hizo,'Borró':x.borro,'Cuándo':auD(x.cuando),'Importe':n(x.total)})}));
 hoja('7 Canceladas',X.canceladas.map(function(x){return{'Factura':x.factura,'Fecha':auD(x.fecha),'Remisión':x.remision||'','Cliente':x.cliente,'Hizo':x.hizo,'Canceló':x.cancelo,'Cuándo':auD(x.cuando),'Total':n(x.total)}}));
 hoja('8 Saldo Oleohidráulica',X.oleo_saldo.map(function(x){return m('ole:'+x.factura,{'Factura':x.factura,'Fecha':auD(x.fecha),'Remisión':x.remision,'Cotización':x.cotizacion||'','Hizo':x.hizo,'Total':n(x.total),'Pagado':n(x.pagado),'Saldo':n(x.saldo)})}));
 XLSX.writeFile(wb,'Auditoría Refacciones '+AU.de+' a '+AU.a+'.xlsx');
}

// ================= Control: alertas, usuarios de CONTPAQi y movimientos =================
async function control(){
 var s=subTabs('ctrl',[['al','Alertas'],['au','Auditoría de cobros'],['us','Usuarios de CONTPAQi'],['mv','Movimientos']],control);
 if(s==='mv')return movimientos();
 if(s==='au')return auditoria();
 var rg=perRango(CT);$('rbody').innerHTML=perNav(CT,'ctN')+'<div id="ctB"><div class="empty">Revisando…</div></div>';perBind(CT,'ctN',control);
 if(s==='us')return usuarios(rg);
 var r=await sb.rpc('ref_alertas2',{desde:rg[0],hasta:rg[1]});var X=r.data||{};if(!$('ctB'))return;
 function t(id,tit,sub,L,cols,attr){L=L||[];return'<div class="ch rf-sec" id="'+id+'"><h4>'+tit+' <span class="dim">('+L.length+')</span></h4>'+(sub?'<p class="dim">'+sub+'</p>':'')+(L.length?'<div class="tbl" style="border:0;max-height:420px"><table><thead><tr>'+cols.map(function(c){return'<th'+(c[2]?' class="num"':'')+'>'+c[0]+'</th>'}).join('')+'</tr></thead><tbody>'+
  L.map(function(x){return'<tr class="ck" '+attr(x)+'>'+cols.map(function(c){return'<td'+(c[2]?' class="num"':'')+'>'+c[1](x)+'</td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>':'<p class="dim">Nada en el periodo.</p>')+'</div>'}
 function dA(x){return x.id_doc?'data-doc="'+x.id_doc+'"':''}function pA(x){return x.pid?'data-pid="'+x.pid+'"':''}
 var doc=function(x){return esc(x.documento||'')+'<br><span class="dim">'+esc(x.cliente||'')+'</span>'},pz=function(x){return'<b>'+esc(x.codigo||'')+'</b> '+esc(x.descripcion||'')};
 var CAMBIO='2026-12-22 16:10',DC=X.debajo_costo||[],cu=function(x){return String(x.creado||x.fecha||'').slice(0,16)},dcA=DC.filter(function(x){return cu(x)<CAMBIO}),dcN=DC.filter(function(x){return cu(x)>=CAMBIO});
 var ultF=function(L){var m=L.map(function(x){return String(x.fecha).slice(0,10)}).sort();return m.length?ff(m[m.length-1]):''},priF=function(L){var m=L.map(function(x){return String(x.fecha).slice(0,10)}).sort();return m.length?ff(m[0]):''};
 var LB=X.lista_bajo_costo||[],g5=LB.filter(function(x){return x.especial_oleo}),r5=LB.filter(function(x){return!x.especial_oleo});
 var g2=r5.filter(function(x){return x.costo_dudoso}),r2=r5.filter(function(x){return!x.costo_dudoso});
 var g3=r2.filter(function(x){return!(+x.ventas_mostrador)&&!(+x.ventas_oleo)&&!(+x.existencia>0)}),g4=r2.filter(function(x){return!(+x.ventas_mostrador)&&(+x.ventas_oleo)&&!(+x.existencia>0)});
 var g1=r2.filter(function(x){return g3.indexOf(x)<0&&g4.indexOf(x)<0});
 var K=[['cb','Cobros borrados',X.cobros_borrados],['ca','Cancelaciones',X.cancelados],['dc','Vendido debajo del costo · antes del cambio de precios',dcA,dcA.length?'del '+priF(dcA)+' al '+ultF(dcA):''],['dn','Vendido debajo del costo · desde el cambio de precios (22/12, 4:10 pm)',dcN,dcN.length?'la última el '+ultF(dcN):'ninguna desde el cambio'],['lc','Precio de lista debajo del costo · hay que corregir',g1.concat(g2),g2.length?g2.length+' de ellas con costo raro (revisar la compra)':''],['ds','Descuentos de más de 20 %',X.descuentos],['at','Capturadas con fecha atrasada',X.atrasadas],['aj','Ajustes de inventario',X.ajustes],['cm','Cambios después de registrar',X.cambios],['ff','Folios faltantes',X.folios_faltantes]];
 $('ctB').innerHTML='<div class="kpis rf-kc">'+K.map(function(k){var n=(k[2]||[]).length;return'<a class="kpi'+(n&&k[0]!=='aj'?' rf-kr':'')+'" href="#'+k[0]+'"><p>'+k[1]+'</p><h3>'+n+'</h3>'+(k[3]?'<small>'+k[3]+'</small>':'')+'</a>'}).join('')+'</div>'+(g3.length||g4.length||g5.length?'<p class="dim" style="margin:-4px 0 14px">Además, '+[g5.length?'<a href="#lc5">'+g5.length+' sellos especiales para Oleo</a> que se pasan a costo a propósito (no es pérdida)':'',g4.length?'<a href="#lc4">'+g4.length+' piezas que solo se venden a Oleo</a>':'',g3.length?'<a href="#lc3">'+g3.length+' piezas sin venta ni existencia en un año</a>':''].filter(Boolean).join(', ')+' tienen el precio de lista abajo del costo; no cuentan como alerta.</p>':'')+
  t('cb','Cobros borrados','Alguien borró en CONTPAQi el cobro de esta venta. Compárelo contra el corte de caja: puede ser una corrección o dinero que no entró.',X.cobros_borrados,[['Cuándo',function(x){return esc(x.cuando)}],['Quién',function(x){return'<b>'+esc(x.borro)+'</b>'}],['Documento',doc],['Importe',function(x){return x.total!=null?money(x.total/1.16):'—'},1]],dA)+
  t('ca','Cancelaciones','',X.cancelados,[['Fecha',function(x){return ff(x.fecha)}],['Documento',doc],['Canceló',function(x){return'<b>'+esc(x.cancelo||'')+'</b><br><span class="dim">'+esc(x.cuando||'')+'</span>'}],['Importe',function(x){return money(x.total/1.16)},1]],dA)+
  t('dc','Vendido debajo del costo · antes del cambio de precios del 22/12','Ventas a un precio menor al costo de la última compra, hechas antes de que se corrigieran los precios de mostrador'+(dcA.length?' (del '+priF(dcA)+' al '+ultF(dcA)+')':'')+'. Ya no deberían repetirse con esas piezas. Si dice "¿por metro?", la pieza se compra por rollo y se vende por metro.',dcA,[['Fecha',function(x){return ff(x.fecha)}],['Documento',doc],['Pieza',function(x){return pz(x)+(x.posible_unidad?' '+sem('a','¿por metro?'):'')}],['Vendió',function(x){return esc(x.capturo||'')}],['Cant.',function(x){return num(x.unidades)},1],['Vendido a',function(x){return money(x.precio)},1],['Costo',function(x){return money(x.costo)},1]],dA)+t('dn','Vendido debajo del costo · desde el cambio de precios (22/12, 4:10 pm)','Ventas debajo del costo hechas <b>después</b> de corregir los precios. Si aparece alguna, revise si fue descuento, precio cambiado a mano o una pieza que subió de costo.',dcN,[['Fecha',function(x){return ff(x.fecha)}],['Documento',doc],['Pieza',function(x){return pz(x)+(x.posible_unidad?' '+sem('a','¿por metro?'):'')}],['Vendió',function(x){return esc(x.capturo||'')}],['Cant.',function(x){return num(x.unidades)},1],['Vendido a',function(x){return money(x.precio)},1],['Costo',function(x){return money(x.costo)},1]],dA)+
  (function(){var C=[['Pieza',function(x){return pz(x)+(x.posible_unidad?' '+sem('a','¿por metro?'):'')}],['Posible causa',function(x){var c=[];
    if(x.posible_unidad)c.push('Se vende por metro y se compra por rollo: ponga cuántos metros trae el rollo');
    if(x.otro_prov&&Number(x.otro_prov.precio)<Number(x.costo)*0.8)c.push('<b>Hay proveedor más barato:</b> '+esc(x.otro_prov.prov)+' a '+money0(x.otro_prov.precio)+' ('+ff(x.otro_prov.fecha)+')'+(Number(x.otro_prov.precio)<Number(x.precio)?' → con ese proveedor sí deja ganancia':''));
    if(Number(x.compras)<=1)c.push('Solo hay una compra: revise si el precio o la unidad (caja, bolsa, rollo) se capturaron bien en CONTPAQi');
    if(!c.length)c.push('El precio de lista está desactualizado: súbalo');return'<span style="font-size:.82rem">'+c.join('<br>')+'</span>'}],['Última compra',function(x){return esc(x.ultimo_proveedor||'')+'<br><span class="dim">'+ff(x.fecha_costo)+'</span>'}],['Costo',function(x){return money(x.costo)},1],['Precio de lista',function(x){return money(x.precio)},1],['Pierde por pieza',function(x){return'<span class="rf-neg">'+money0(x.diferencia)+'</span>'},1],['Hay',function(x){return num(x.existencia)},1]];return t('lc','Precio de lista debajo del costo · hay que corregir','Piezas que se venden en mostrador o que tienen existencia, con un precio de lista menor a lo que costó su última compra (dólar como lo registra CONTPAQi). Cada venta de estas pierde dinero. Toque una para corregirla.',g1,C,pA)+t('lc2','Revisar la compra en CONTPAQi (costo raro)','El costo de la última compra es muy distinto a lo normal: puede ser un error de captura (pesos como dólares, precio por caja o por rollo). Corrija la compra o el precio.',g2,C,pA)+t('lc4','Solo se venden a Oleo y no hay existencia','No se venden en mostrador. Se corrigen con la Lista de precios 2 de Oleo.',g4,C,pA)+t('lc3','Sin venta ni existencia en el último año','No se han vendido en un año y no hay piezas. No es urgente: si se vuelven a comprar, salen en "Aumentos de costo".',g3,C,pA)+t('lc5','Sellos especiales mandados a hacer para Oleo','Refacciones los compra para Oleo y se los pasa al mismo costo, a propósito. No es pérdida: solo se listan para que no se confundan.',g5,C,pA)})()+
  t('ds','Descuentos de más de 20 %','Vendido muy abajo del precio de lista.',X.descuentos,[['Fecha',function(x){return ff(x.fecha)}],['Documento',doc],['Pieza',pz],['Vendió',function(x){return esc(x.capturo||'')}],['Cant.',function(x){return num(x.unidades)},1],['Vendido a',function(x){return money(x.precio)},1],['Lista',function(x){return money(x.lista)},1]],dA)+
  t('at','Capturadas con fecha atrasada','La venta se capturó más de 2 días después de la fecha que tiene.',X.atrasadas,[['Fecha que dice',function(x){return ff(x.fecha)}],['Capturada',function(x){return esc(x.capturada)}],['Documento',doc],['Quién',function(x){return esc(x.capturo)}],['Importe',function(x){return money(x.neto)},1]],dA)+
  t('aj','Ajustes de inventario','Piezas que entraron o salieron sin compra ni venta.',X.ajustes,[['Fecha',function(x){return ff(x.fecha)}],['Documento',function(x){return esc(x.documento)}],['Pieza',pz],['Cant.',function(x){return(x.afecta===2?'−':x.afecta===1?'+':'')+num(x.unidades)},1],['Valor',function(x){return x.costo?money(x.unidades*x.costo):'—'},1]],dA)+
  t('cm','Cambios después de registrar','Documentos, precios o cantidades que se cambiaron en CONTPAQi después de capturarse.',X.cambios,[['Detectado',function(x){return fh(x.detectado)}],['Qué pasó',function(x){return'<b>'+esc(x.tipo)+'</b>'}],['Documento / pieza',function(x){return esc(x.documento||'')+(x.detalle?'<br><span class="dim">'+esc(x.detalle)+'</span>':'')}],['Antes',function(x){return esc(x.antes==null?'':x.antes)}],['Después',function(x){return esc(x.despues==null?'':x.despues)}]],function(x){return x.id_doc?'data-doc="'+x.id_doc+'"':x.producto_id?'data-pid="'+x.producto_id+'"':''})+
  t('ff','Folios faltantes','Saltos en la numeración de ventas: pueden ser documentos borrados.',X.folios_faltantes,[['Documento',function(x){return esc(x.concepto)+' '+esc(x.serie||'')}],['Faltan del folio',function(x){return num(x.desde_folio)},1],['al',function(x){return num(x.hasta_folio)},1]],function(){return''});
 $('ctB').onclick=function(e){var k=e.target.closest('a.kpi');if(k){e.preventDefault();var el=document.getElementById(k.getAttribute('href').slice(1));if(el)el.scrollIntoView({behavior:'smooth'});return}
  var tr=e.target.closest('tr[data-doc]');if(tr)return verDoc(+tr.dataset.doc);tr=e.target.closest('tr[data-pid]');if(tr){var p=prod(+tr.dataset.pid);if(p)editarP(p)}};
}
function horasMini(L){var mx=Math.max.apply(null,(L||[]).map(function(x){return x.n}).concat([1])),m={};(L||[]).forEach(function(x){m[x.h]=x.n});var s='';for(var h=6;h<=22;h++){var v=m[h]||0;s+='<i title="'+h+':00 · '+v+'" style="height:'+Math.max(v?2:0,v/mx*26)+'px'+(h<8||h>=20?';background:#EF4444':'')+'"></i>'}return'<div class="rf-hrs">'+s+'</div><div class="rf-hrs2"><span>6</span><span>12</span><span>18</span><span>22</span></div>'}
async function usuarios(rg){
 var r=await sb.rpc('ref_usuarios_actividad',{desde:rg[0],hasta:rg[1]});var L=r.data||[];if(!$('ctB'))return;
 var DS=['','lun','mar','mié','jue','vie','sáb','dom'];
 $('ctB').innerHTML='<div class="reco" style="margin-bottom:14px">Todo lo que hizo cada usuario de CONTPAQi en el periodo, según la bitácora y los documentos. Las horas en rojo son antes de las 8 am o después de las 8 pm. Para saber quién usa una cuenta compartida (como <b>Admin</b>), compare sus horas y días con los turnos de cada persona; toque el usuario para ver cada cosa que hizo.</div>'+
  '<div class="tbl"><table><thead><tr><th>Usuario</th><th class="num">Ventas</th><th class="num">Vendido</th><th class="num">Cotiz.</th><th class="num">Compras</th><th class="num">Cobros</th><th class="num">Ediciones</th><th class="num">Cobros borrados</th><th class="num">Canceló</th><th>Horas en que trabaja</th><th>Días</th><th>Última vez</th></tr></thead><tbody>'+
  (L.map(function(u){return'<tr class="ck" data-u="'+u.id+'"><td><b>'+esc(u.nombre)+'</b>'+(/admin/i.test(u.nombre)?' '+sem('a','cuenta compartida'):'')+'</td><td class="num">'+num(u.ventas)+'</td><td class="num">'+(u.vendido?money(u.vendido):'—')+'</td><td class="num">'+num(u.cotizaciones)+'</td><td class="num">'+num(u.compras)+'</td><td class="num">'+num(u.cobros)+'</td><td class="num'+(u.ediciones>50?' rf-neg':'')+'">'+num(u.ediciones)+'</td><td class="num'+(u.cobros_borrados?' rf-neg':'')+'">'+num(u.cobros_borrados)+'</td><td class="num'+(u.cancelo?' rf-neg':'')+'">'+num(u.cancelo)+'</td><td>'+horasMini(u.por_hora)+'</td><td class="dim">'+(u.por_dia||[]).map(function(d){return DS[d.d]+' '+d.n}).join(' · ')+'</td><td class="dim">'+esc(u.ultima||'')+'</td></tr>'}).join('')||'<tr><td colspan="12" class="dim">Sin actividad.</td></tr>')+'</tbody></table></div>';
 $('ctB').onclick=function(e){var tr=e.target.closest('tr[data-u]');if(tr)verUsuario(+tr.dataset.u,rg)};
}
async function verUsuario(uid,rg){
 var o=modal('<div class="empty">Cargando…</div>',true);var r=await sb.rpc('ref_usuario_detalle',{uid:uid,desde:rg[0],hasta:rg[1]});var X=r.data||{};
 var acc={New:'Creó',Edit:'Modificó',Delete:'Borró'};
 o.querySelector('.mdl').innerHTML='<span class="tag">Usuario de CONTPAQi</span><h3>'+esc(X.nombre||'')+'</h3><p class="dim">'+ff(rg[0])+' al '+ff(rg[1])+'. Toque un renglón para abrir el documento.</p>'+
  '<div class="charts"><div class="ch"><h4>Documentos que capturó ('+(X.documentos||[]).length+')</h4><div class="tbl" style="border:0;max-height:460px"><table><thead><tr><th>Cuándo</th><th>Documento</th><th class="num">Importe</th></tr></thead><tbody>'+
   ((X.documentos||[]).map(function(d){return'<tr class="ck" data-doc="'+d.id_doc+'"><td>'+esc(d.cuando)+'</td><td>'+esc(d.concepto)+' '+esc(d.folio||'')+'<br><span class="dim">'+esc(d.cliente||'')+(d.cancelado?' · cancelado':'')+'</span></td><td class="num">'+money(d.neto)+'</td></tr>'}).join('')||'<tr><td colspan="3" class="dim">Nada.</td></tr>')+'</tbody></table></div></div>'+
  '<div class="ch"><h4>Bitácora: cobros y cambios ('+(X.bitacora||[]).length+')</h4><div class="tbl" style="border:0;max-height:460px"><table><thead><tr><th>Cuándo</th><th>Qué hizo</th></tr></thead><tbody>'+
   ((X.bitacora||[]).map(function(b){var p=/Payment/.test((b.modulo||'')+(b.detalle||''));return'<tr class="ck"'+(b.id_doc?' data-doc="'+b.id_doc+'"':'')+'><td>'+esc(b.cuando)+'</td><td>'+(b.accion==='Delete'?'<b class="rf-neg">':'<b>')+esc(acc[b.accion]||b.accion)+'</b> '+esc(p?'un cobro':(b.modulo||''))+(b.id_doc?' · documento '+b.id_doc:'')+'</td></tr>'}).join('')||'<tr><td colspan="2" class="dim">Nada.</td></tr>')+'</tbody></table></div></div></div>'+
  '<div class="acts"><button class="btn" id="uX">Cerrar</button></div>';
 o.querySelector('#uX').onclick=function(){o.remove()};
 [].forEach.call(o.querySelectorAll('[data-doc]'),function(x){x.onclick=function(){verDoc(+x.dataset.doc)}});
}

// ================= Clientes (Dirección) =================
async function clientes(){
 var rg=perRango(CL);$('rbody').innerHTML=perNav(CL,'clN')+'<div id="clB"><div class="empty">Calculando…</div></div>';perBind(CL,'clN',clientes);
 var r=await sb.rpc('ref_clientes',{desde:rg[0],hasta:rg[1]});var X=r.data||{};if(!$('clB'))return;
 var T=X.top||[],M=X.mostrador||{},tot=T.reduce(function(s,x){return s+Number(x.neto)},0)+Number(M.neto||0);
 function fila(x,extra){return'<tr class="ck" data-c="'+esc(x.cod_cliente)+'"><td><b>'+esc(x.cliente)+'</b></td><td class="num">'+num(x.compras)+'</td><td class="num">'+money(x.neto)+'</td>'+(extra||'')+'<td>'+ff(x.ultima)+'</td></tr>'}
 $('clB').innerHTML='<div class="kpis"><div class="kpi"><p>Clientes que compraron</p><h3>'+num(X.total_clientes)+'</h3></div><div class="kpi"><p>Mostrador (sin nombre)</p><h3>'+money(M.neto)+'</h3><small>'+num(M.compras)+' ventas · '+(tot?pct(M.neto/tot*100):'')+' del total</small></div><div class="kpi"><p>Clientes nuevos</p><h3>'+(X.nuevos||[]).length+'</h3><small>primera compra en el periodo</small></div><div class="kpi"><p>Clientes que dejaron de comprar</p><h3>'+(X.perdidos||[]).length+'</h3><small>compraban seguido y nada en 3 meses</small></div></div>'+
  '<div class="charts"><div class="ch"><h4>Quién compra más</h4>'+dona(T.slice(0,12),'neto',function(x){return x.cliente},function(v){return'$'+Math.round(v).toLocaleString('es-MX')})+'</div>'+
  '<div class="ch"><h4>Dejaron de comprar: llámeles</h4><p class="dim">Compraban al menos 3 veces y no han comprado en los últimos 3 meses.</p><div class="tbl" style="border:0;max-height:360px"><table><thead><tr><th>Cliente</th><th class="num">Compras</th><th class="num">Compraba</th><th>Última</th></tr></thead><tbody>'+((X.perdidos||[]).map(function(x){return fila(x)}).join('')||'<tr><td colspan="4" class="dim">Ninguno.</td></tr>')+'</tbody></table></div></div></div>'+
  '<div class="ch" style="margin-bottom:14px"><h4>Todos los clientes del periodo</h4><div class="tbl" style="border:0;max-height:520px"><table><thead><tr><th>Cliente</th><th class="num">Compras</th><th class="num">Vendido</th><th class="num">Utilidad</th><th>Última</th></tr></thead><tbody>'+
   (T.map(function(x){return fila(x,'<td class="num'+(Number(x.utilidad)<0?' rf-neg':'')+'">'+(x.utilidad!=null?money(x.utilidad):'—')+'</td>')}).join('')||'<tr><td colspan="5" class="dim">Sin ventas.</td></tr>')+'</tbody></table></div></div>'+
  ((X.nuevos||[]).length?'<div class="ch"><h4>Clientes nuevos</h4>'+X.nuevos.map(function(x){return'<div class="rf-al ck" data-c="'+esc(x.cod_cliente)+'" style="cursor:pointer"><b>'+esc(x.cliente)+'</b> · '+num(x.compras)+' compra(s) · '+money0(x.neto)+'</div>'}).join('')+'</div>':'');
 $('clB').onclick=function(e){var t=e.target.closest('[data-c]');if(t)verCliente(t.dataset.c)};
}
async function verCliente(cod){
 var o=modal('<div class="empty">Cargando…</div>',true);var r=await sb.rpc('ref_cliente_detalle',{cod:cod});var X=r.data||{};
 o.querySelector('.mdl').innerHTML='<span class="tag">Cliente</span><h3>'+esc(X.cliente||cod)+'</h3>'+
  ((X.por_mes||[]).length>1?'<div class="ch" style="margin-bottom:12px"><h4>Lo que compró por mes (12 meses)</h4>'+barras((X.por_mes||[]).map(function(m){return{dia:m.mes,ventas:m.compras,piezas:0,neto:m.neto}}),'neto',function(v){return v>=1000?'$'+Math.round(v/1000)+'k':money0(v)})+'</div>':'')+
  '<div class="charts"><div class="ch"><h4>Lo que más compra</h4><div class="tbl" style="border:0;max-height:380px"><table><thead><tr><th>Pieza</th><th class="num">Piezas</th><th class="num">Importe</th><th>Última</th></tr></thead><tbody>'+((X.productos||[]).map(function(p){return'<tr><td><b>'+esc(p.codigo||'')+'</b> '+esc(p.descripcion||'')+'</td><td class="num">'+num(p.piezas)+'</td><td class="num">'+money(p.neto)+'</td><td>'+ff(p.ultima)+'</td></tr>'}).join('')||'<tr><td colspan="4" class="dim">Nada.</td></tr>')+'</tbody></table></div></div>'+
  '<div class="ch"><h4>Últimas compras</h4><div class="tbl" style="border:0;max-height:380px"><table><tbody>'+((X.ultimas||[]).map(function(d){return'<tr class="ck" data-doc="'+d.id_doc+'"><td>'+ff(d.fecha)+'</td><td>'+esc(d.concepto)+' '+esc(d.serie||'')+esc(d.folio||'')+'</td><td class="num">'+money(d.neto)+'</td></tr>'}).join('')||'<tr><td class="dim">Nada.</td></tr>')+'</tbody></table></div></div></div>'+
  '<div class="acts"><button class="btn" id="cX">Cerrar</button></div>';
 o.querySelector('#cX').onclick=function(){o.remove()};[].forEach.call(o.querySelectorAll('[data-doc]'),function(x){x.onclick=function(){verDoc(+x.dataset.doc)}});
}

// ================= Compras e Inventario (Dirección) con sub-pestañas =================
function compras(){var s=subTabs('compras',[['ped','Pedidos a proveedores'],['cm','Compra recomendada del mes'],['pr','Proveedores']],compras);({ped:pedidos,cm:compraMes,pr:proveedores}[s])()}
function invDir(){var s=subTabs('inv',[['inv','Inventario'],['mg','Márgenes']],invDir);({inv:inventario,mg:rangos}[s])()}

// ================= Reporte para presentar =================
function recomendaciones(R){var T=R.tablero||{},S=T.resumen||{},A=R.alertas||{},C=R.clientes||{},out=[],ut=S.neto-S.costo,mg=S.neto>0?ut/S.neto*100:null;
 if(R.anterior&&Number(R.anterior.neto)>0){var c=(S.neto-R.anterior.neto)/R.anterior.neto*100;out.push(c<-10?'Las ventas <b>bajaron '+pct(-c)+'</b> contra el periodo anterior. Revise qué piezas dejaron de venderse y llame a los clientes que dejaron de comprar.':c>10?'Las ventas <b>subieron '+pct(c)+'</b> contra el periodo anterior. Asegure existencia de lo más vendido para no quedarse sin piezas.':'Las ventas se mantuvieron parecidas al periodo anterior ('+(c>=0?'+':'')+pct(c)+').')}
 if(R.anio_pasado&&Number(R.anio_pasado.neto)>0){var y=(S.neto-R.anio_pasado.neto)/R.anio_pasado.neto*100;out.push('Contra el mismo periodo del año pasado: <b>'+(y>=0?'+':'')+pct(y)+'</b>.')}
 if(mg!=null)out.push(mg<30?'El margen es de <b>'+pct(mg)+'</b>, bajo para refacciones. Revise precios de lista y descuentos.':'El margen del periodo es de <b>'+pct(mg)+'</b>.');
 if(A.lista_bajo_costo)out.push('Hay <b>'+A.lista_bajo_costo+' piezas con precio de lista menor a lo que cuestan</b>: cada venta de esas piezas pierde dinero. Actualice sus precios (Control → Precio de lista debajo del costo).');
 if(A.debajo_costo)out.push('<b>'+A.debajo_costo+' partidas se vendieron debajo del costo</b>. Revise si fue error de precio, de unidad (metro/rollo) o autorización.');
 if(A.descuentos)out.push('<b>'+A.descuentos+' partidas con descuento de más de 20 %</b>. Defina quién puede autorizar descuentos.');
 if(A.cobros_borrados)out.push('<b>'+A.cobros_borrados+' cobros borrados</b> en CONTPAQi. Compárelos contra el corte de caja de ese día.');
 if(A.cancelados)out.push('<b>'+A.cancelados+' ventas canceladas</b>. Revise el motivo de cada una.');
 if(A.atrasadas)out.push('<b>'+A.atrasadas+' ventas capturadas con fecha atrasada</b>.');
 var V=T.vendedores||[];if(V.length>1){out.push('Quien más vendió fue <b>'+esc(V[0].nombre)+'</b> ('+num(V[0].ventas)+' ventas'+(V[0].neto!=null?', '+money0(V[0].neto):'')+')'+(V.length>2?'; quien menos, <b>'+esc(V[V.length-1].nombre)+'</b> ('+num(V[V.length-1].ventas)+').':'.'))}
 if(T.sin_mov_total)out.push('Hay <b>'+num(T.sin_mov_total)+' piezas con existencia que no se venden hace 6 meses</b>. No las vuelva a comprar y considere una promoción para sacar ese dinero detenido.');
 if(T.bajo_minimo)out.push('<b>'+num(T.bajo_minimo)+' piezas están en o debajo del mínimo</b>: resúrtalas.');
 var P=(C.perdidos||[]).slice(0,5);if(P.length)out.push('Clientes que dejaron de comprar y conviene llamar: '+P.map(function(x){return'<b>'+esc(x.cliente)+'</b> ('+money0(x.neto)+' antes)'}).join(', ')+'.');
 var cm=R.compras||{};if(Number(cm.neto)>0&&S.neto>0)out.push('Se compraron '+money0(cm.neto)+' en el periodo ('+pct(cm.neto/S.neto*100)+' de lo vendido).'+(cm.neto>S.neto?' <b>Se compró más de lo que se vendió</b>: revise los pedidos.':''));
 return out}
async function generarReporte(rg){
 var w=window.open('','_blank');if(!w){aviso('Permita las ventanas emergentes para ver el reporte','err');return}
 w.document.write('<p style="font-family:sans-serif;padding:30px">Preparando el reporte…</p>');
 var r=await sb.rpc('ref_reporte',{desde:rg[0],hasta:rg[1]});var R=r.data;if(r.error||!R){w.document.body.innerHTML='<p>No se pudo generar: '+esc(r.error?r.error.message:'')+'</p>';return}
 var T=R.tablero||{},S=T.resumen||{},ut=S.neto-S.costo,A=R.alertas||{},C=R.clientes||{},I=R.inventario||{},Q=R.cotizaciones_oleo||{};
 function k(t,v,s){return'<div class="k"><p>'+t+'</p><h3>'+v+'</h3>'+(s?'<small>'+s+'</small>':'')+'</div>'}
 function tb(h,rows){return'<table><thead><tr>'+h.map(function(x){return'<th>'+x+'</th>'}).join('')+'</tr></thead><tbody>'+(rows.join('')||'<tr><td colspan="'+h.length+'">Nada.</td></tr>')+'</tbody></table>'}
 var css='body{font-family:Inter,Helvetica,Arial,sans-serif;color:#14171C;margin:0;background:#fff}.pg{padding:34px 40px;page-break-after:always}.pg:last-child{page-break-after:auto}h1{font-size:30px;margin:0 0 4px}h2{font-size:20px;margin:0 0 14px;border-bottom:3px solid #FF7900;padding-bottom:6px}.sub{color:#5A6370;margin:0 0 20px}'+
  '.ks{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:16px}.k{border:1px solid #E2E5EA;border-radius:10px;padding:10px 12px}.k p{margin:0;color:#5A6370;font-size:11px;text-transform:uppercase;letter-spacing:.05em}.k h3{margin:4px 0 0;font-size:20px}.k small{color:#5A6370;font-size:11px}'+
  'table{width:100%;border-collapse:collapse;font-size:11.5px;margin-bottom:12px}th{text-align:left;color:#5A6370;font-size:10px;text-transform:uppercase;border-bottom:1px solid #C9CFD8;padding:5px 6px}td{border-bottom:1px solid #EEF0F3;padding:5px 6px}td.n,th.n{text-align:right}'+
  '.iva{display:block;font-size:.75em;color:#727C88}.rec li{margin:0 0 8px;line-height:1.45}.two{display:grid;grid-template-columns:1fr 1fr;gap:18px}.neg{color:#DC2626}.pos{color:#15803D}'+
  '.rf-bar{display:flex;align-items:flex-end;gap:3px;height:170px;padding-top:16px}.rf-bar .b{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%}.rf-bar .b i{display:block;width:70%;background:#FF7900;border-radius:3px 3px 0 0}.rf-bar .b span,.rf-bar .b small{font-size:9px;color:#5A6370;white-space:nowrap}'+
  '.rf-dona{display:flex;gap:14px;align-items:center}.rf-dona .t1{font:800 16px sans-serif}.rf-dona .t2{font:600 10px sans-serif;fill:#727C88}.rf-dona .lg{flex:1;font-size:11px}.rf-dona .lg div{display:flex;gap:6px;align-items:center;padding:3px 0;border-bottom:1px solid #EEF0F3}.rf-dona .lg i{width:9px;height:9px;border-radius:2px}.rf-dona .lg span{flex:1}.rf-dona .lg small{color:#727C88}'+
  '.nota{font-size:11px;color:#5A6370}@media print{.np{display:none}}.np{position:fixed;top:12px;right:12px;background:#FF7900;color:#fff;padding:10px 14px;border-radius:10px;font:600 13px sans-serif}';
 var tit=rg[2]||ff(rg[0])+' al '+ff(rg[1]);
 var V=T.vendedores||[],TP=T.top_importe||T.top||[],PR=R.compras_prov||[],CT2=(C.top||[]).slice(0,10),rec=recomendaciones(R);
 var html='<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Reporte Refacciones · '+esc(tit)+'</title><style>'+css+'</style></head><body><div class="np">Para guardar en PDF: Imprimir → Guardar como PDF</div>'+
  '<div class="pg"><p class="sub" style="margin:0">CAPRICORNIO · REFACCIONES</p><h1>Reporte de '+esc(tit)+'</h1><p class="sub">Del '+ff(rg[0])+' al '+ff(rg[1])+' · datos de CONTPAQi · importes sin IVA (abajo, con IVA)</p>'+
   '<div class="ks">'+k('Vendido',money(S.neto),pctCambio(S.neto,(R.anterior||{}).neto)+' vs periodo anterior')+k('Utilidad',money(ut),S.neto>0?pct(ut/S.neto*100)+' de margen':'')+k('Ventas',num(S.ventas),S.ventas?'ticket promedio '+money0(S.neto/S.ventas):'')+k('Piezas vendidas',num(S.piezas),'')+'</div>'+
   '<div class="ks">'+k('Año pasado, mismo periodo',money((R.anio_pasado||{}).neto),pctCambio(S.neto,(R.anio_pasado||{}).neto))+k('Compras a proveedores',money((R.compras||{}).neto),num((R.compras||{}).docs)+' compras')+k('Cotizaciones a Oleo',num(Q.n),money0(Q.total)+' · '+num(Q.autorizadas)+' autorizadas')+k('Inventario a costo',money(I.valor_costo),'a precio de venta '+money0(I.valor_venta))+'</div>'+
   ((T.por_dia||[]).length>1?'<h2>Ventas por '+((T.por_dia||[]).length>45?'mes':'día')+'</h2>'+barras(T.por_dia,'neto',function(v){return v>=1000?'$'+Math.round(v/1000)+'k':money0(v)}):'')+
   '<h2>Recomendaciones del sistema</h2><ul class="rec">'+rec.map(function(x){return'<li>'+x+'</li>'}).join('')+'</ul></div>'+
  '<div class="pg"><h2>Ventas</h2><div class="two"><div><h3>Lo que más dinero dejó</h3>'+tb(['Pieza','<span class="n">Piezas</span>','<span class="n">Vendido</span>','<span class="n">Utilidad</span>'],TP.slice(0,12).map(function(t){return'<tr><td><b>'+esc(t.codigo)+'</b> '+esc(t.descripcion)+'</td><td class="n">'+num(t.piezas)+'</td><td class="n">'+money(t.neto)+'</td><td class="n'+(Number(t.utilidad)<0?' neg':'')+'">'+money(t.utilidad)+'</td></tr>'}))+'</div>'+
   '<div><h3>Por persona de mostrador</h3>'+dona(V,'neto',function(x){return x.nombre},function(v){return'$'+Math.round(v).toLocaleString('es-MX')})+'</div></div>'+
   '<h3>Lo más vendido (piezas)</h3>'+tb(['Pieza','<span class="n">Piezas</span>','<span class="n">Veces</span>'],(T.top||[]).slice(0,10).map(function(t){return'<tr><td><b>'+esc(t.codigo)+'</b> '+esc(t.descripcion)+'</td><td class="n">'+num(t.piezas)+'</td><td class="n">'+num(t.veces)+'</td></tr>'}))+
   '<h3>Clientes principales</h3>'+tb(['Cliente','<span class="n">Compras</span>','<span class="n">Vendido</span>','<span class="n">Utilidad</span>'],CT2.map(function(c){return'<tr><td>'+esc(c.cliente)+'</td><td class="n">'+num(c.compras)+'</td><td class="n">'+money(c.neto)+'</td><td class="n">'+(c.utilidad!=null?money(c.utilidad):'—')+'</td></tr>'}))+'</div>'+
  '<div class="pg"><h2>Control</h2><div class="ks">'+k('Cobros borrados',num(A.cobros_borrados))+k('Cancelaciones',num(A.cancelados))+k('Vendido debajo del costo',num(A.debajo_costo))+k('Descuentos > 20 %',num(A.descuentos))+'</div><div class="ks">'+k('Lista debajo del costo',num(A.lista_bajo_costo),'piezas')+k('Fecha atrasada',num(A.atrasadas))+k('Ajustes de inventario',num(A.ajustes))+k('Cambios después de registrar',num(A.cambios))+'</div>'+
   '<h3>Compras por proveedor</h3>'+tb(['Proveedor','<span class="n">Compras</span>','<span class="n">Importe</span>'],PR.map(function(p){return'<tr><td>'+esc(p.prov)+'</td><td class="n">'+num(p.docs)+'</td><td class="n">'+money(p.neto)+'</td></tr>'}))+
   '<h3>Clientes que dejaron de comprar</h3>'+tb(['Cliente','<span class="n">Compras antes</span>','<span class="n">Compraba</span>','Última'],(C.perdidos||[]).slice(0,12).map(function(c){return'<tr><td>'+esc(c.cliente)+'</td><td class="n">'+num(c.compras)+'</td><td class="n">'+money(c.neto)+'</td><td>'+ff(c.ultima)+'</td></tr>'}))+
   '<p class="nota">Generado por el portal de Capricornio el '+new Date().toLocaleString('es-MX')+'. El detalle de cada caso está en Refacciones → Control.</p></div></body></html>';
 w.document.open();w.document.write(html);w.document.close();setTimeout(function(){try{w.focus();w.print()}catch(e){}},700);
}
// ================= Pedidos a proveedores =================
var PF='todos';
function estPed(s){return{por_revisar:'<span class="st pa">Por revisar</span>',autorizado:'<span class="st ac">Autorizado</span>',rechazado:'<span class="st re">No autorizado</span>',pedido:'<span class="st te">Pedido</span>'}[s]||s}
async function pedidos(){
 var L=await todo(function(a,b){return sb.from('ref_pedidos').select('*').order('fecha',{ascending:false}).order('id',{ascending:false}).range(a,b)});
 var pp=L.length?await todo(function(a,b){return sb.from('ref_pedido_partidas').select('pedido_id,cantidad,costo,producto_id').range(a,b)}):[];
 var by={};pp.forEach(function(p){var k=by[p.pedido_id]=by[p.pedido_id]||{n:0,imp:0};k.n++;var pr=prod(p.producto_id);k.imp+=Number(p.cantidad)*Number(p.costo||(pr&&pr.costo)||0)});
 var F=L.filter(function(x){return PF==='todos'||x.estatus===PF});
 $('rbody').innerHTML='<div class="tool">'+[['todos','Todos'],['por_revisar','Por revisar'],['autorizado','Autorizados'],['rechazado','No autorizados'],['pedido','Pedidos']].map(function(f){return'<button class="chip'+(PF===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+'</button>'}).join('')+
  '<span style="flex:1"></span><button class="btn" id="pdN">Nuevo pedido</button></div>'+
  '<p class="dim" style="margin:-4px 0 12px">Lo que se le quiere pedir a cada proveedor. Dirección revisa pieza por pieza si se justifica con lo que se vende.</p>'+
  '<div class="tbl"><table><thead><tr><th>Fecha</th><th>Proveedor</th><th class="num">Piezas</th>'+(esDirR()?'<th class="num">Importe estimado</th>':'')+'<th>Estatus</th></tr></thead><tbody>'+
  (F.map(function(x){var k=by[x.id]||{n:0,imp:0};return'<tr class="ck" data-p="'+x.id+'"><td>'+ff(x.fecha)+'</td><td><b>'+esc(x.proveedor)+'</b>'+(x.nota_dir?' <span class="st pa">Nota de Dirección</span>':'')+'</td><td class="num">'+k.n+'</td>'+(esDirR()?'<td class="num">'+(k.imp?money(k.imp):'—')+'</td>':'')+'<td>'+estPed(x.estatus)+'</td></tr>'}).join('')||'<tr><td colspan="5" class="dim">No hay pedidos.</td></tr>')+'</tbody></table></div>';
 $('rbody').querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){PF=b.dataset.f;pedidos()}});
 $('pdN').onclick=function(){editarPed(null,[])};
 $('rbody').querySelectorAll('[data-p]').forEach(function(tr){tr.onclick=function(){verPed(L.filter(function(x){return x.id===+tr.dataset.p})[0])}});
}
async function editarPed(pd,pp0,prov){
 var rows=(pp0||[]).map(function(p){return{pid:p.producto_id,codigo:p.codigo,descripcion:p.descripcion,cantidad:Number(p.cantidad),costo:p.costo==null?'':Number(p.costo)}});
 if(!rows.length)rows.push({pid:null,codigo:'',descripcion:'',cantidad:1,costo:''});
 var o=modal('<span class="tag">'+(pd?'Editar':'Nuevo')+' pedido</span><h3>Pedido a proveedor</h3>'+
  '<div class="two"><div><label>Proveedor</label><select class="inp" id="dP"><option value="">— Elegir —</option>'+PV.filter(function(v){return v.activo}).map(function(v){return'<option value="'+v.id+'"'+((pd&&pd.proveedor_id===v.id)||(prov&&prov===v.nombre)?' selected':'')+'>'+esc(v.nombre)+'</option>'}).join('')+'</select></div><div><label>Fecha</label><input class="inp" type="date" id="dF" value="'+(pd?pd.fecha:hoyStr())+'"></div></div>'+
  '<label>Cargar desde Excel (columnas: clave y cantidad; el costo es opcional)</label><input class="inp" type="file" id="dX" accept=".xlsx,.xls,.csv">'+
  '<label>Piezas</label><div class="tbl"><table class="rf-pp"><thead><tr><th style="width:140px">Clave</th><th>Descripción</th><th style="width:100px">Cantidad</th><th style="width:130px">Costo unitario</th><th></th></tr></thead><tbody id="dB"></tbody></table></div>'+
  '<div class="tool" style="margin-top:8px"><button class="btn ghost" id="dA">Agregar pieza</button><span class="dim" id="dI"></span></div>'+
  '<label>Notas (por qué se pide)</label><textarea class="inp" id="dN">'+esc(pd?pd.notas:'')+'</textarea>'+
  '<div class="acts"><button class="btn ghost" id="dC">Cancelar</button><button class="btn" id="dOk">Guardar y enviar a revisión</button></div><datalist id="dpl"></datalist>',true);
 var tb=o.querySelector('#dB');
 function pinta(){tb.innerHTML=rows.map(function(r,i){var p=r.pid?prod(r.pid):null;return'<tr><td><input class="inp" list="dpl" data-k="codigo" data-i="'+i+'" value="'+esc(r.codigo)+'"></td><td>'+(p?esc(p.descripcion)+'<br><span class="dim">Hay '+num(p.existencia)+'</span>':'<input class="inp" data-k="descripcion" data-i="'+i+'" value="'+esc(r.descripcion)+'" placeholder="Pieza nueva: descríbala">')+'</td><td class="n"><input class="inp" type="number" step="any" data-k="cantidad" data-i="'+i+'" value="'+r.cantidad+'"></td><td class="n"><input class="inp" type="number" step="any" data-k="costo" data-i="'+i+'" value="'+r.costo+'"></td><td><button class="btn ghost" data-x="'+i+'" style="padding:4px 9px">×</button></td></tr>'}).join('');
  o.querySelector('#dI').textContent=rows.length+' renglón(es)'}
 function liga(r){var p=P.filter(function(p){return p.codigo.toLowerCase()===String(r.codigo).trim().toLowerCase()})[0];r.pid=p?p.id:null;if(p){r.codigo=p.codigo;r.descripcion=p.descripcion}}
 tb.addEventListener('input',function(e){var x=e.target;if(!x.dataset.k)return;rows[+x.dataset.i][x.dataset.k]=x.value;if(x.dataset.k==='codigo')o.querySelector('#dpl').innerHTML=buscaP(x.value,15).map(function(p){return'<option value="'+esc(p.codigo)+'">'+esc(p.descripcion)+'</option>'}).join('')});
 tb.addEventListener('change',function(e){var x=e.target;if(x.dataset.k!=='codigo')return;liga(rows[+x.dataset.i]);setTimeout(pinta,0)});
 tb.addEventListener('click',function(e){var x=e.target.closest('[data-x]');if(x){rows.splice(+x.dataset.x,1);if(!rows.length)rows.push({pid:null,codigo:'',descripcion:'',cantidad:1,costo:''});pinta()}});
 o.querySelector('#dA').onclick=function(){rows.push({pid:null,codigo:'',descripcion:'',cantidad:1,costo:''});pinta()};
 o.querySelector('#dC').onclick=function(){o.remove()};
 o.querySelector('#dX').onchange=async function(){var f=this.files[0];if(!f)return;var wb=XLSX.read(await f.arrayBuffer());var M=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''});
  var hi=0;for(var i=0;i<Math.min(15,M.length);i++){if(M[i].join(' ').toLowerCase().match(/clave|c[oó]digo|parte/)){hi=i;break}}
  var H=M[hi].map(function(h){return String(h).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim()});
  function col(re){for(var i=0;i<H.length;i++)if(re.test(H[i]))return i;return -1}
  var cC=col(/clave|codigo|parte/),cQ=col(/cant/),cP=col(/costo|precio/),cD=col(/descrip|producto|nombre/);
  if(cC<0||cQ<0)return aviso('No encontré las columnas de clave y cantidad','err');
  var nuevos=M.slice(hi+1).filter(function(r){return String(r[cC]).trim()&&Number(String(r[cQ]).replace(/[,\s]/g,''))>0}).map(function(r){var x={pid:null,codigo:String(r[cC]).trim(),descripcion:cD>=0?String(r[cD]).trim():'',cantidad:Number(String(r[cQ]).replace(/[,\s]/g,'')),costo:cP>=0&&String(r[cP]).trim()?Number(String(r[cP]).replace(/[$,\s]/g,'')):''};liga(x);return x});
  rows=rows.filter(function(r){return r.codigo}).concat(nuevos);pinta();aviso(nuevos.length+' piezas cargadas del Excel','ok')};
 o.querySelector('#dOk').onclick=async function(){var pv=o.querySelector('#dP').value;if(!pv)return aviso('Elija el proveedor','err');
  var R=rows.filter(function(r){return(r.codigo||r.descripcion)&&Number(r.cantidad)>0});if(!R.length)return aviso('Agregue al menos una pieza','err');
  var b=this;b.disabled=true;var v=PV.filter(function(x){return x.id===+pv})[0];
  var row={proveedor_id:+pv,proveedor:v.nombre,fecha:o.querySelector('#dF').value||hoyStr(),notas:o.querySelector('#dN').value,estatus:'por_revisar'};var pid;
  if(pd){var u=await sb.from('ref_pedidos').update(row).eq('id',pd.id);if(err(u)){b.disabled=false;return}pid=pd.id;await sb.from('ref_pedido_partidas').delete().eq('pedido_id',pid)}
  else{var ins=await sb.from('ref_pedidos').insert(row).select('id').single();if(err(ins)){b.disabled=false;return}pid=ins.data.id}
  var ip=await sb.from('ref_pedido_partidas').insert(R.map(function(r){return{pedido_id:pid,producto_id:r.pid,codigo:r.codigo||'',descripcion:r.descripcion||'',cantidad:Number(r.cantidad),costo:r.costo===''?null:Number(r.costo)}}));
  b.disabled=false;if(err(ip))return;aviso('Pedido enviado a revisión de Dirección','ok');o.remove();if(TAB==='ped')pedidos()};
 pinta();
}
async function verPed(pd){
 var dir=esDirR(),L;
 var r=await sb.rpc('ref_pedido_eval',{pid:pd.id});L=r.data||[];
 if(r.error||!L.length&&!r.data){L=(await sb.from('ref_pedido_partidas').select('*').eq('pedido_id',pd.id).order('id')).data||[]}
 var tot=0,inn=0;L.forEach(function(x){var c=Number(x.costo||0);tot+=x.cantidad*c;if(/^Innecesario/.test(x.recomendacion||''))inn+=x.cantidad*c});
 function color(rc){return/^Innecesario/.test(rc||'')?'r':/^Revisar|nueva|De más|De menos/.test(rc||'')?'a':'v'}
 var cuenta={};L.forEach(function(x){var k=String(x.recomendacion||'').split(':')[0];if(k)cuenta[k]=(cuenta[k]||0)+1});
 var resumenP='<div class="reco" style="margin-bottom:12px"><b>Revisión automática con las ventas de los últimos 12 meses (y el año anterior):</b> '+Object.keys(cuenta).map(function(k){return'<b>'+cuenta[k]+'</b> '+esc(k.toLowerCase())}).join(' · ')+'</div>';
 var o=modal('<span class="tag">Pedido a proveedor</span><h3>'+esc(pd.proveedor)+'</h3><p class="dim">'+ff(pd.fecha)+(nom(pd.usuario)?' · capturó '+esc(nom(pd.usuario)):'')+' · '+estPed(pd.estatus)+'</p>'+
  (pd.notas?'<p>'+esc(pd.notas)+'</p>':'')+(pd.nota_dir&&!dir?'<div class="reco"><b>Nota de Dirección:</b> '+esc(pd.nota_dir)+'</div>':'')+(L.length&&L[0].recomendacion!==undefined?resumenP:'')+
  '<div class="tbl"><table><thead><tr><th>Clave</th><th>Pieza</th><th class="num">Pide</th><th class="num">Hay</th><th class="num">Vendido 12 meses</th><th class="num">Año anterior</th><th class="num">Sugerido</th><th>Más barato</th><th class="num">Alcanza</th>'+(dir?'<th class="num">Importe</th>':'')+'<th>Recomendación</th>'+(dir?'<th>Decisión</th>':'<th>Decisión de Dirección</th>')+'</tr></thead><tbody>'+
  L.map(function(x){return'<tr><td>'+esc(x.codigo)+'</td><td>'+esc(x.descripcion)+'</td><td class="num">'+num(x.cantidad)+'</td>'+
   '<td class="num">'+(x.existencia==null?'—':num(x.existencia))+'</td><td class="num">'+num(x.vendido12)+(x.vendido3!=null?'<br><span class="dim">'+num(x.vendido3)+' en 3 meses · '+num(x.clientes)+' cliente(s) · vendió en '+num(x.meses_con_venta)+' de 12 meses</span>':'')+(x.ultima?'<br><span class="dim">última venta '+ff(x.ultima)+'</span>':'<br><span class="dim">sin ventas</span>')+'</td>'+
   '<td class="num">'+num(x.vendido_anio_ant)+'</td><td class="num"><b>'+num(x.sugerido)+'</b></td><td id="mb'+x.id+'" class="dim">…</td><td class="num">'+(x.meses_despues==null?'—':num(x.meses_despues)+' meses')+'</td>'+(dir?'<td class="num">'+(x.costo?money(x.cantidad*x.costo):'—')+'</td>':'')+'<td>'+(x.recomendacion?sem(color(x.recomendacion),esc(x.recomendacion)):'')+'</td>'+
   (dir?
    '<td><select class="inp" data-d="'+x.id+'" style="padding:5px 8px">'+[['pendiente','—'],['ok','Sí'],['reducir','Reducir a…'],['quitar','Quitar']].map(function(k){return'<option value="'+k[0]+'"'+(x.decision===k[0]?' selected':'')+'>'+k[1]+'</option>'}).join('')+'</select><input class="inp" type="number" step="any" data-q="'+x.id+'" value="'+(x.cantidad_aut==null?'':x.cantidad_aut)+'" placeholder="cant." style="width:70px;padding:5px 8px;margin-left:4px"></td>'
    :'<td>'+({pendiente:'<span class="dim">Por revisar</span>',ok:sem('v','Sí'),reducir:sem('a','Reducir a '+num(x.cantidad_aut)),quitar:sem('r','Quitar')}[x.decision]||'')+'</td>')+'</tr>'}).join('')+'</tbody></table></div>'+
  (dir?'<div class="rf-tot"><span>Importe estimado</span><b>'+money(tot)+'</b></div>'+(inn>0?'<div class="reco"><b>'+money(inn)+'</b> de este pedido son piezas que no hacen falta según lo que se vende.</div>':'')+
   '<label class="dim" style="display:block;margin-top:12px">Nota para Refacciones</label><textarea class="inp" id="pND" style="width:100%">'+esc(pd.nota_dir||'')+'</textarea>':'')+
  '<div class="acts">'+(dir?'<button class="btn ghost" data-e="rechazado">No autorizar</button><button class="btn ghost" data-e="">Guardar decisiones</button><button class="btn ghost" data-e="autorizado">Autorizar</button>':'')+
   (!dir&&pd.estatus==='por_revisar'?'<button class="btn ghost" id="pE">Editar</button>':'')+(pd.estatus==='autorizado'?'<button class="btn ghost" id="pP">Marcar como pedido</button>':'')+'<button class="btn" id="pX">Cerrar</button></div>',true);
 o.querySelector('#pX').onclick=function(){o.remove()};
 sb.rpc('ref_pedido_proveedores',{pid:pd.id}).then(function(rr){var M=rr.data||{};L.forEach(function(x){var c=o.querySelector('#mb'+x.id);if(!c)return;var m=M[x.id];
  if(!m||!m.mejor){c.textContent='sin compras';return}var e=m.este,b=m.mejor,mas=e&&Number(b.precio)<Number(e.precio)*0.97&&e.prov!==b.prov;
  c.className='';c.innerHTML=(mas?sem('a','Más barato con otro'):'')+'<div><b>'+esc(b.prov)+'</b> '+money0(b.precio)+'</div>'+(e?'<div class="dim">Este proveedor: '+money0(e.precio)+' ('+ff(e.fecha)+')</div>':'')+'<div class="dim">'+num(m.opciones)+' proveedor(es)</div>'})});
 if(o.querySelector('#pE'))o.querySelector('#pE').onclick=function(){o.remove();editarPed(pd,L)};
 if(o.querySelector('#pP'))o.querySelector('#pP').onclick=async function(){var r=await sb.from('ref_pedidos').update({estatus:'pedido'}).eq('id',pd.id);if(err(r))return;o.remove();pedidos()};
 o.querySelectorAll('[data-e]').forEach(function(b){b.onclick=async function(){var dec=[].map.call(o.querySelectorAll('[data-d]'),function(s2){return{id:+s2.dataset.d,decision:s2.value,cantidad_aut:(o.querySelector('[data-q="'+s2.dataset.d+'"]').value||'')}});
  var r=await sb.rpc('ref_pedido_decidir',{pid:pd.id,estatus:b.dataset.e,nota:o.querySelector('#pND').value,decisiones:dec});if(err(r))return;aviso('Guardado','ok');o.remove();pedidos()}});
}

// ================= Compra recomendada del mes =================
var CM=null;
async function compraMes(){
 var h=new Date();if(!CM)CM={a:h.getFullYear(),m:h.getMonth()+1,pv:''};
 var r=await sb.rpc('ref_compra_mes',{anio:CM.a,mes:CM.m});var L=r.data||[];
 var pvs={};L.forEach(function(x){pvs[x.proveedor||'Sin proveedor identificado']=1});
 var F=L.filter(function(x){return!CM.pv||(x.proveedor||'Sin proveedor identificado')===CM.pv});var tot=0;F.forEach(function(x){tot+=Number(x.importe||0)});
 var meses=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
 $('rbody').innerHTML=(await estadoSync())+'<div class="fbar"><label>Mes</label><select class="inp" id="cmM">'+meses.map(function(n,i){return'<option value="'+(i+1)+'"'+(CM.m===i+1?' selected':'')+'>'+n+'</option>'}).join('')+'</select><input class="inp" type="number" id="cmA" value="'+CM.a+'" style="width:90px">'+
  '<label>Proveedor</label><select class="inp" id="cmP"><option value="">Todos</option>'+Object.keys(pvs).sort().map(function(p){return'<option'+(p===CM.pv?' selected':'')+'>'+esc(p)+'</option>'}).join('')+'</select><span style="flex:1"></span>'+
  '<button class="btn ghost" id="cmX">Descargar Excel</button>'+(CM.pv&&F.length?'<button class="btn" id="cmPed">Crear pedido con esta lista</button>':'')+'</div>'+
  '<p class="dim" style="margin:-6px 0 12px">Para cada pieza se toma lo que más se ha vendido entre: el mismo mes del año pasado, el promedio de los últimos 12 meses y el de los últimos 3 meses; se compra para cubrir eso más 25 % y se resta lo que ya hay.</p>'+
  '<div class="kpis"><div class="kpi"><p>Piezas a comprar</p><h3>'+F.length+'</h3></div><div class="kpi"><p>Importe estimado</p><h3>'+money(tot)+'</h3><small>a costo actual</small></div></div>'+
  '<div class="tbl"><table><thead><tr><th>Clave</th><th>Pieza</th><th class="num">Hay</th><th class="num">Mismo mes año pasado</th><th class="num">Prom. 3 meses</th><th class="num">Vendido 12 meses</th><th class="num">Comprar</th><th class="num">Importe</th><th>Último proveedor</th></tr></thead><tbody>'+
  (F.map(function(x){return'<tr class="ck" data-p="'+x.id+'"><td><b>'+esc(x.codigo)+'</b></td><td>'+esc(x.descripcion)+'</td><td class="num">'+num(x.existencia)+'</td><td class="num">'+num(x.mes_ant)+'</td><td class="num">'+num(x.prom3)+'</td><td class="num">'+num(x.u12)+'</td><td class="num"><b>'+num(x.comprar)+'</b></td><td class="num">'+(x.importe?money(x.importe):'—')+'</td><td class="dim">'+esc(x.proveedor||'')+'</td></tr>'}).join('')||'<tr><td colspan="9" class="dim">Sin recomendaciones. Se calculan con las ventas que llegan de CONTPAQi.</td></tr>')+'</tbody></table></div>';
 $('cmM').onchange=function(){CM.m=+this.value;compraMes()};$('cmA').onchange=function(){CM.a=+this.value||CM.a;compraMes()};$('cmP').onchange=function(){CM.pv=this.value;compraMes()};
 $('cmX').onclick=function(){var ws=XLSX.utils.json_to_sheet(F.map(function(x){return{Clave:x.codigo,Pieza:x.descripcion,Hay:Number(x.existencia),'Mismo mes año pasado':Number(x.mes_ant),'Promedio 3 meses':Number(x.prom3),'Vendido 12 meses':Number(x.u12),Comprar:Number(x.comprar),Costo:Number(x.costo),Importe:Number(x.importe||0),Proveedor:x.proveedor||''}}));var wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'Compra');XLSX.writeFile(wb,'Compra_'+CM.a+'-'+String(CM.m).padStart(2,'0')+(CM.pv?'_'+CM.pv.replace(/[^\w]+/g,'_'):'')+'.xlsx')};
 if($('cmPed'))$('cmPed').onclick=function(){editarPed(null,F.map(function(x){return{producto_id:x.id,codigo:x.codigo,descripcion:x.descripcion,cantidad:x.comprar,costo:x.costo||null}}),CM.pv)};
 $('rbody').querySelectorAll('[data-p]').forEach(function(tr){tr.onclick=function(){var p=prod(+tr.dataset.p);if(p)editarP(p)}});
}

// ================= Inventario =================
async function inventario(){
 var dir=esDirR(),cats={};P.forEach(function(p){cats[p.categoria||'Sin categoría']=1});
 var L=P.filter(function(p){if(!p.activo&&FI!=='inact')return false;
  if(FI==='bajo')return Number(p.minimo)>0&&Number(p.existencia)<=Number(p.minimo);
  if(FI==='cero')return Number(p.existencia)<=0;
  if(FI==='sinc')return!(Number(p.costo)>0);
  if(FI==='marg')return evalua(p.costo,p.precio,p.margen_aut).s==='r';
  if(FI==='inact')return!p.activo;return true});
 if(FC)L=L.filter(function(p){return(p.categoria||'Sin categoría')===FC});
 var val=0;if(dir)L.forEach(function(p){if(Number(p.existencia)>0)val+=Number(p.existencia)*Number(p.costo)});
 var fl=[['todos','Todas'],['bajo','En o debajo del mínimo'],['cero','Sin existencia'],['sinc','Sin costo']].concat(dir?[['marg','Precio muy arriba del costo']]:[]).concat([['inact','Dadas de baja']]);
 $('rbody').innerHTML=(await estadoSync())+'<div class="fbar"><input class="inp" id="iq" placeholder="Buscar clave o descripción…" style="width:260px" autocomplete="off"><select class="inp" id="ic"><option value="">Todas las categorías</option>'+Object.keys(cats).sort().map(function(c){return'<option'+(c===FC?' selected':'')+'>'+esc(c)+'</option>'}).join('')+'</select>'+
  '<span style="flex:1"></span>'+(dir?'<button class="btn ghost" id="iImp">Cargar lista de costos / precios (Excel)</button>':'')+'</div>'+
  '<div class="tool">'+fl.map(function(f){return'<button class="chip'+(FI===f[0]?' on':'')+'" data-f="'+f[0]+'">'+f[1]+'</button>'}).join('')+'<span class="dim">'+L.length.toLocaleString('es-MX')+' piezas'+(dir?' · valor a costo '+money(val):'')+' · existencias, costos y precios de CONTPAQi</span></div>'+
  '<div class="tbl"><table><thead><tr><th>Clave</th><th>Descripción</th><th>Categoría</th><th class="num">Existencia</th><th class="num">Mínimo</th><th>Ubicación</th><th class="num">Costo de compra</th><th class="num">Precio de venta</th>'+(dir?'<th>Margen</th>':'')+'</tr></thead><tbody id="ib"></tbody></table></div><p class="dim" id="im"></p>';
 function pinta(q){var M=q?buscaP(q,500).filter(function(p){return L.indexOf(p)>=0}):L;var S=M.slice(0,400);
  $('ib').innerHTML=S.map(function(p){var e=Number(p.existencia),ev=dir?evalua(p.costo,p.precio,p.margen_aut):null;
   return'<tr class="ck" data-p="'+p.id+'"><td><b>'+esc(p.codigo)+'</b></td><td>'+esc(p.descripcion)+'</td><td class="dim">'+esc(p.categoria)+'</td><td class="num'+(e<=0||(Number(p.minimo)>0&&e<=Number(p.minimo))?' rf-neg':'')+'">'+num(e)+' '+esc(p.unidad)+'</td><td class="num">'+(Number(p.minimo)?num(p.minimo):'—')+'</td><td class="dim">'+esc(p.ubicacion||'')+'</td>'+
    '<td class="num">'+(Number(p.costo)?money(p.costo):'—')+'</td><td class="num">'+(Number(p.precio)?money(p.precio):'—')+'</td>'+(dir?'<td>'+(ev.s==='g'?'<span class="dim">—</span>':sem(ev.s,pct(ev.m)))+'</td>':'')+'</tr>'}).join('')||'<tr><td colspan="9" class="dim">Sin resultados.</td></tr>';
  $('im').textContent=M.length>S.length?'Mostrando '+S.length+' de '+M.length.toLocaleString('es-MX')+'. Use la búsqueda para encontrar una pieza.':''}
 var tm;$('iq').oninput=function(){var v=this.value;clearTimeout(tm);tm=setTimeout(function(){pinta(v)},150)};
 $('ic').onchange=function(){FC=this.value;inventario()};
 $('rbody').querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){FI=b.dataset.f;inventario()}});
 $('ib').onclick=function(e){var tr=e.target.closest('[data-p]');if(tr)editarP(prod(+tr.dataset.p))};
 if($('iImp'))$('iImp').onclick=importar;
 pinta('');
}
async function editarP(p){
 var dir=esDirR(),kx=[];
 if(dir){var r=await sb.rpc('ref_kardex',{pid:p.id});kx=r.data||[]}
 var o=modal('<span class="tag">Pieza</span><h3>'+esc(p.codigo)+'</h3><p>'+esc(p.descripcion)+'</p>'+
  '<div class="reco">Existencia en CONTPAQi: <b>'+num(p.existencia)+' '+esc(p.unidad)+'</b>'+(dir&&p.margen_aut?' · Dirección autorizó hasta <b>'+pct(p.margen_aut)+'</b> de margen para esta pieza':'')+'</div>'+
  (!dir?'<div class="two"><div><label>Costo de compra (sin IVA)</label><div class="inp" style="background:transparent">'+(Number(p.costo)?money(p.costo):'—')+'</div></div><div><label>Precio de venta (sin IVA)</label><div class="inp" style="background:transparent">'+(Number(p.precio)?money(p.precio):'—')+'</div></div></div>':'')+
  (p.ultimo_proveedor||p.fecha_costo?'<p class="dim" style="margin:6px 0 0">Última compra'+(p.fecha_costo?' '+ff(p.fecha_costo):'')+(p.ultimo_proveedor?' a '+esc(p.ultimo_proveedor):'')+'</p>':'')+
  (p.costo_dudoso&&p.costo_nota?'<div class="reco" style="margin-top:8px">⚠ '+esc(p.costo_nota)+'</div>':'')+
  '<h4 style="margin:16px 0 6px">Costo por proveedor</h4><div id="pPv"><p class="dim">Cargando compras de CONTPAQi…</p></div>'+
  (dir?'<div class="two"><div><label>Costo (sin IVA)</label><input class="inp" type="number" step="any" id="pCo" value="'+p.costo+'"></div><div><label>Precio de venta (sin IVA)</label><input class="inp" type="number" step="any" id="pPr" value="'+p.precio+'"></div></div><div id="pEv" style="margin-top:6px"></div>':'')+
  '<div class="two"><div><label>Unidades de venta en cada unidad de compra</label><input class="inp" type="number" step="any" min="0.0001" id="pFc" value="'+(p.factor_compra||1)+'"><small class="dim">Ej.: si se compra por rollo de 5 m y se vende por metro, ponga 5.</small></div><div></div></div>'+
  '<div class="two"><div><label>Mínimo en almacén</label><input class="inp" type="number" step="any" id="pMi" value="'+p.minimo+'"></div><div><label>Ubicación</label><input class="inp" id="pUb" value="'+esc(p.ubicacion||'')+'"></div></div>'+
  '<label>Categoría</label><input class="inp" id="pG" value="'+esc(p.categoria||'')+'">'+
  '<div class="acts"><button class="btn ghost" id="pX">Cerrar</button><button class="btn" id="pOk">Guardar</button></div>'+
  (dir?'<h4 style="margin:18px 0 8px">Movimientos en CONTPAQi</h4><div class="tbl"><table><thead><tr><th>Fecha</th><th>Documento</th><th>Cliente / proveedor</th><th class="num">Cantidad</th><th class="num">Precio</th></tr></thead><tbody>'+
   (kx.map(function(m){var sg=m.afecta===1?1:m.afecta===2?-1:0;return'<tr'+(m.cancelado?' style="opacity:.5"':'')+'><td>'+ff(m.fecha)+'</td><td>'+esc(m.concepto)+' '+esc(m.serie)+esc(m.folio)+(m.cancelado?' (cancelado)':'')+'</td><td>'+esc(m.cliente)+'</td><td class="num '+(sg<0?'rf-neg':sg>0?'rf-pos2':'')+'">'+(sg>0?'+':sg<0?'−':'')+num(m.unidades)+'</td><td class="num">'+money(m.precio)+'</td></tr>'}).join('')||'<tr><td colspan="5" class="dim">Aún no hay movimientos sincronizados de CONTPAQi.</td></tr>')+'</tbody></table></div>':''),true);
 sb.rpc('ref_prod_proveedores',{pid:p.id}).then(function(r){var X=r.data||{},L=X.proveedores||[],box=o.querySelector('#pPv');if(!box)return;
  if(!L.length){box.innerHTML='<p class="dim">No hay compras de esta pieza en CONTPAQi.</p>';return}
  var min=Math.min.apply(null,L.map(function(x){return Number(x.ultimo)}));
  box.innerHTML='<div class="tbl"><table><thead><tr><th>Proveedor</th><th class="num">Último costo</th><th class="num">Más barato / más caro</th><th class="num">Compras</th><th>Última compra</th></tr></thead><tbody>'+
   L.map(function(x){return'<tr><td>'+esc(x.prov)+(Number(x.ultimo)===min&&L.length>1?' '+sem('v','el más barato'):'')+'</td><td class="num"><b>'+money(x.ultimo)+'</b></td><td class="num">'+money(x.minimo)+' / '+money(x.maximo)+'</td><td class="num">'+num(x.compras)+' · '+num(x.piezas)+' pzas</td><td>'+ff(x.fecha)+'</td></tr>'}).join('')+'</tbody></table></div>'+
   '<p class="dim" style="margin:8px 0 0">Nuestro precio de venta: <b>'+(Number(p.precio)?money(p.precio):'—')+'</b>'+(Number(p.precio)&&min>0?' · '+pct((Number(p.precio)-min)/min*100)+' arriba del costo más barato':'')+'</p>'});
 function ev2(){if(!dir)return;var e=evalua(o.querySelector('#pCo').value,o.querySelector('#pPr').value,p.margen_aut);o.querySelector('#pEv').innerHTML=e.s==='g'?'':sem(e.s,'Margen '+pct(e.m)+' · máximo para este costo '+pct(e.max)+(e.s!=='v'?' · precio sugerido hasta '+money(e.sug):''))}
 if(dir){o.querySelector('#pCo').oninput=ev2;o.querySelector('#pPr').oninput=ev2;ev2()}
 o.querySelector('#pX').onclick=function(){o.remove()};
 o.querySelector('#pOk').onclick=async function(){var mi=Number(o.querySelector('#pMi').value)||0,ub=o.querySelector('#pUb').value.trim(),cg=o.querySelector('#pG').value.trim(),r;
  if(dir)r=await sb.rpc('ref_producto_dir_guardar',{pid:p.id,costo:Number(o.querySelector('#pCo').value)||0,precio:Number(o.querySelector('#pPr').value)||0,minimo:mi,ubicacion:ub,categoria:cg,activo:null});
  else r=await sb.from('ref_productos').update({minimo:mi,ubicacion:ub,categoria:cg,actualizado:new Date().toISOString()}).eq('id',p.id);
  if(err(r))return;var fc=Number(o.querySelector('#pFc').value)||1;if(fc!==Number(p.factor_compra||1)){var rf=await sb.rpc('ref_producto_factor',{pid:p.id,factor:fc});if(err(rf))return}
  aviso('Guardado','ok');o.remove();await base(true);if(TAB==='inv')inventario()};
}
// Cargar lista de costos o precios desde Excel (solo Dirección; las existencias vienen de CONTPAQi)
function importar(){
 var o=modal('<span class="tag">Dirección</span><h3>Cargar costos / precios</h3><p class="dim">Suba la lista de costos o la de precios. El sistema busca por clave (o por ID de CONTPAQi) las columnas de costo, precio y mínimo. Las existencias no se tocan: esas vienen de CONTPAQi.</p>'+
  '<input class="inp" type="file" id="xF" accept=".xlsx,.xls,.csv" style="width:100%"><div id="xP" style="margin-top:12px"></div><div class="acts"><button class="btn ghost" id="xX">Cerrar</button><button class="btn" id="xOk" disabled>Cargar</button></div>',true);
 o.querySelector('#xX').onclick=function(){o.remove()};var FIL=null;
 o.querySelector('#xF').onchange=async function(){var f=this.files[0];if(!f)return;var wb=XLSX.read(await f.arrayBuffer());var M=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:''});
  var hi=0;for(var i=0;i<Math.min(15,M.length);i++){if(M[i].join(' ').toLowerCase().match(/clave|c[oó]digo/)){hi=i;break}}
  var H=M[hi].map(function(h){return String(h).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').trim()});
  function col(re){for(var i=0;i<H.length;i++)if(re.test(H[i]))return i;return -1}
  var C={id_externo:col(/^id\b|id producto/),codigo:col(/^clave|codigo/),costo:col(/costo/),precio:col(/precio|venta/),minimo:col(/minimo/)};
  FIL=M.slice(hi+1).filter(function(r){return C.codigo>=0&&String(r[C.codigo]).trim()}).map(function(r){var o2={};Object.keys(C).forEach(function(k){if(C[k]>=0){var v=String(r[C[k]]).replace(/[$,\s]/g,k==='codigo'?'':'');if(k!=='codigo')v=v.replace(/[$,\s]/g,'');if(v!=='')o2[k]=k==='codigo'?String(r[C[k]]).trim():v}});return o2});
  o.querySelector('#xP').innerHTML='<div class="reco">Se encontraron <b>'+FIL.length.toLocaleString('es-MX')+'</b> renglones. Columnas: '+Object.keys(C).filter(function(k){return C[k]>=0}).map(function(k){return'<b>'+k+'</b> ← "'+esc(M[hi][C[k]])+'"'}).join(', ')+'</div>';
  o.querySelector('#xOk').disabled=!FIL.length};
 o.querySelector('#xOk').onclick=async function(){var b=this;b.disabled=true;var a=0,n=0;
  for(var i=0;i<FIL.length;i+=400){b.textContent='Cargando… '+Math.min(i+400,FIL.length)+' de '+FIL.length;var r=await sb.rpc('ref_importar',{filas:FIL.slice(i,i+400),con_existencia:false});if(err(r)){b.disabled=false;b.textContent='Cargar';return}a+=r.data.actualizados;n+=r.data.nuevos}
  aviso('Listo: '+a+' piezas actualizadas'+(n?' y '+n+' nuevas':''),'ok');o.remove();await base(true);inventario()};
}
// ================= Movimientos (de CONTPAQi) =================
async function movimientos(){
 var h=new Date(),de=new Date(Date.now()-MV.d*864e5),f=function(x){return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
 var r=await sb.rpc('ref_movs_cq',{desde:f(de),hasta:f(h),clase:MV.t});var L=r.data||[];
 $('rbody').innerHTML=(await estadoSync())+'<div class="fbar"><label>Periodo</label><select class="inp" id="mD">'+[[1,'Hoy'],[7,'7 días'],[30,'30 días'],[90,'90 días'],[365,'Un año']].map(function(x){return'<option value="'+x[0]+'"'+(MV.d===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select>'+
  '<label>Tipo</label><select class="inp" id="mT">'+[['todos','Todos'],['venta','Ventas'],['compra','Compras'],['entrada','Entradas'],['salida','Salidas'],['devolucion','Devoluciones'],['pedido','Pedidos'],['cotizacion','Cotizaciones'],['ajuste','Ajustes']].map(function(x){return'<option value="'+x[0]+'"'+(MV.t===x[0]?' selected':'')+'>'+x[1]+'</option>'}).join('')+'</select><span class="dim">Lo que se registró en CONTPAQi.</span></div>'+
  '<div class="tbl"><table><thead><tr><th>Fecha</th><th>Documento</th><th>Cliente / proveedor</th><th>Pieza</th><th class="num">Cantidad</th><th class="num">Importe</th></tr></thead><tbody>'+
  (L.map(function(m){var sg=m.afecta===1?1:m.afecta===2?-1:0;return'<tr class="ck" data-p="'+(m.pid||'')+'"'+(m.cancelado?' style="opacity:.5"':'')+'><td>'+ff(m.fecha)+'</td><td>'+esc(m.concepto)+' '+esc(m.serie)+esc(m.folio)+'</td><td>'+esc(m.cliente)+'</td><td><b>'+esc(m.codigo)+'</b> <span class="dim">'+esc(m.descripcion)+'</span></td><td class="num '+(sg<0?'rf-neg':sg>0?'rf-pos2':'')+'">'+(sg>0?'+':sg<0?'−':'')+num(m.unidades)+'</td><td class="num">'+money(m.neto)+'</td></tr>'}).join('')||'<tr><td colspan="6" class="dim">Sin movimientos sincronizados en el periodo.</td></tr>')+'</tbody></table></div>';
 $('mD').onchange=function(){MV.d=+this.value;movimientos()};$('mT').onchange=function(){MV.t=this.value;movimientos()};
 $('rbody').querySelectorAll('[data-p]').forEach(function(tr){if(tr.dataset.p)tr.onclick=function(){var p=prod(+tr.dataset.p);if(p)editarP(p)}});
}
// ================= Proveedores =================
function proveedores(){
 $('rbody').innerHTML='<div class="tool"><span class="dim">'+PV.length+' proveedores</span><span style="flex:1"></span><button class="btn" id="vN">Nuevo proveedor</button></div><div class="tbl"><table><thead><tr><th>Proveedor</th><th>Atención</th><th>Contacto</th><th>Comercializa</th></tr></thead><tbody>'+
  PV.map(function(v){return'<tr class="ck" data-v="'+v.id+'"'+(v.activo?'':' style="opacity:.5"')+'><td><b>'+esc(v.nombre)+'</b></td><td>'+esc(v.atencion)+'</td><td>'+esc(v.contacto)+'</td><td class="dim">'+esc(v.comercializa)+'</td></tr>'}).join('')+'</tbody></table></div>';
 $('vN').onclick=function(){editarV(null)};
 $('rbody').querySelectorAll('[data-v]').forEach(function(tr){tr.onclick=function(){editarV(PV.filter(function(v){return v.id===+tr.dataset.v})[0])}});
}
function editarV(v){
 var o=modal('<span class="tag">Proveedor</span><h3>'+esc(v?v.nombre:'Nuevo proveedor')+'</h3><label>Razón social</label><input class="inp" id="aN" value="'+esc(v?v.nombre:'')+'"><div class="two"><div><label>Atención</label><input class="inp" id="aA" value="'+esc(v?v.atencion:'')+'"></div><div><label>Teléfono o correo</label><input class="inp" id="aC" value="'+esc(v?v.contacto:'')+'"></div></div><label>Qué vende</label><input class="inp" id="aM" value="'+esc(v?v.comercializa:'')+'">'+
  '<div class="acts">'+(v?'<button class="btn ghost" id="aB">'+(v.activo?'Dar de baja':'Reactivar')+'</button>':'')+'<button class="btn ghost" id="aX">Cancelar</button><button class="btn" id="aOk">Guardar</button></div>');
 o.querySelector('#aX').onclick=function(){o.remove()};
 if(v)o.querySelector('#aB').onclick=async function(){var r=await sb.from('ref_proveedores').update({activo:!v.activo}).eq('id',v.id);if(err(r))return;o.remove();PV=null;await base();proveedores()};
 o.querySelector('#aOk').onclick=async function(){var row={nombre:o.querySelector('#aN').value.trim(),atencion:o.querySelector('#aA').value.trim(),contacto:o.querySelector('#aC').value.trim(),comercializa:o.querySelector('#aM').value.trim()};if(!row.nombre)return aviso('Escriba el nombre','err');
  var r=v?await sb.from('ref_proveedores').update(row).eq('id',v.id):await sb.from('ref_proveedores').insert(row);if(err(r))return;o.remove();PV=null;await base();proveedores()};
}

// ================= Dirección: márgenes =================
function rangos(){
 $('rbody').innerHTML='<p class="dim" style="margin:-6px 0 14px">Ganancia máxima aceptable según lo que cuesta la pieza. Hasta el máximo sale en verde; hasta el máximo más la tolerancia, en amarillo; arriba de eso, en rojo y necesita autorización de Dirección. Cuando Dirección autoriza una pieza y elige recordarla, ese margen se guarda solo para esa pieza.</p>'+
  '<div class="tbl"><table class="rf-pp"><thead><tr><th>Costo desde</th><th>Costo hasta</th><th>Ganancia máxima (%)</th><th>Tolerancia amarilla (puntos)</th><th>Ejemplo</th></tr></thead><tbody>'+RG.map(function(r,i){var c=r.hasta?Math.min(Number(r.hasta)-1,Math.max(Number(r.desde)*2,Number(r.desde)+1)):Number(r.desde)*1.5;
   return'<tr><td class="n"><input class="inp" type="number" step="any" data-i="'+i+'" data-k="desde" value="'+r.desde+'"></td><td class="n"><input class="inp" type="number" step="any" data-i="'+i+'" data-k="hasta" value="'+(r.hasta==null?'':r.hasta)+'" placeholder="sin límite"></td><td class="n"><input class="inp" type="number" step="any" data-i="'+i+'" data-k="margen_max" value="'+r.margen_max+'"></td><td class="n"><input class="inp" type="number" step="any" data-i="'+i+'" data-k="tolerancia" value="'+r.tolerancia+'"></td><td class="dim">Cuesta '+money(c)+' → hasta '+money(c*(1+r.margen_max/100))+'</td></tr>'}).join('')+'</tbody></table></div>'+
  '<div class="acts"><button class="btn" id="gOk">Guardar márgenes</button></div>';
 $('gOk').onclick=async function(){var ins=[].slice.call($('rbody').querySelectorAll('input[data-k]'));for(var i=0;i<ins.length;i++){var x=ins[i],r=RG[+x.dataset.i];r[x.dataset.k]=x.value===''?null:Number(x.value)}
  for(var j=0;j<RG.length;j++){var r=RG[j];var u=await sb.from('ref_rangos').update({desde:r.desde||0,hasta:r.hasta,margen_max:r.margen_max,tolerancia:r.tolerancia}).eq('id',r.id);if(err(u))return}
  aviso('Márgenes guardados','ok');RG=null;await base();rangos()};
}

// ================= Para Ingeniería: cotizaciones de Refacciones (sin costos) =================
async function paraIng(box,api){
 A=api;sb=api.sb;$=api.$;esc=api.esc;
 var r=await sb.rpc('ref_cots_ing2');var L=r.data||[];
 box.innerHTML='<p class="dim" style="margin:-6px 0 12px">Cotizaciones que Refacciones le hace a Oleohidráulica, ligadas a su OT. Ábrala para marcar si Oleo la autorizó o no.</p>'+
  '<div class="tool"><input class="inp" id="riq" placeholder="Buscar por OT, trabajo o número de cotización…" style="width:320px"></div><div class="tbl"><table><thead><tr><th>Fecha</th><th>Cotización</th><th>Trabajo</th><th>Ingeniero</th><th class="num">Total</th><th>Estatus</th></tr></thead><tbody id="rib"></tbody></table></div>';
 function pinta(q){q=(q||'').toLowerCase();box.querySelector('#rib').innerHTML=L.filter(function(c){return!q||(String(c.ot)+' '+String(c.numero)+' '+String(c.t_desc||'')+' '+String(c.t_resp||'')).toLowerCase().indexOf(q)>=0}).map(function(c){
  return'<tr class="ck" data-c="'+c.id+'"><td>'+ff(c.fecha)+'</td><td><b>'+esc(c.numero)+'</b>'+(c.visto?'':' <span class="st ab">Nueva</span>')+'</td><td>'+(c.ot_id?'<b>OT '+esc(c.t_ot)+'</b> · '+esc(c.t_desc||'')+'<br><span class="dim">'+esc(c.t_cli||'')+'</span>':'<span class="rf-neg">'+esc(c.ot||'Sin OT')+' · sin ligar a un trabajo</span>')+'</td><td>'+esc(c.t_resp||'—')+'</td><td class="num">'+money(c.total)+'</td><td>'+estCot(c.estatus)+'</td></tr>'}).join('')||'<tr><td colspan="6" class="dim">No hay cotizaciones de Refacciones.</td></tr>'}
 box.querySelector('#riq').oninput=function(){pinta(this.value)};
 box.querySelector('#rib').onclick=async function(e){var tr=e.target.closest('[data-c]');if(!tr)return;var c=L.filter(function(x){return x.id===+tr.dataset.c})[0];
  if(!c.visto){await sb.rpc('ref_cot_visto',{cid:c.id});c.visto=true;pinta(box.querySelector('#riq').value);badgeIng(api)}
  var o=modal('<span class="tag">Refacciones · cotización '+esc(c.numero)+'</span><h3>'+(c.ot_id?esc(c.t_desc||('OT '+c.t_ot)):'Sin ligar a un trabajo')+'</h3><p class="dim">'+(c.ot_id?'OT '+esc(c.t_ot)+' · '+esc(c.t_cli||'')+' · ingeniero '+esc(c.t_resp||'—')+'<br>':'OT escrita por Refacciones: '+esc(c.ot||'—')+'<br>')+ff(c.fecha)+' · '+estCot(c.estatus)+(c.motivo?' · '+esc(c.motivo):'')+'</p>'+
   '<div class="fbar" style="margin:4px 0 12px"><label>Ligar a la OT activa de un ingeniero</label><select class="inp" id="riOt" style="min-width:320px"><option value="">Cargando OT activas…</option></select><button class="btn sm" id="riLi">Ligar y avisar al ingeniero</button></div><div class="tbl"><table><thead><tr><th>Clave</th><th>Pieza</th><th class="num">Cant.</th><th class="num">Precio</th><th class="num">Importe</th></tr></thead><tbody>'+
   (c.partidas||[]).map(function(p){return'<tr><td>'+esc(p.codigo)+'</td><td>'+esc(p.descripcion)+'</td><td class="num">'+num(p.cantidad)+'</td><td class="num">'+money(p.precio)+'</td><td class="num">'+money(p.cantidad*p.precio)+'</td></tr>'}).join('')+'</tbody></table></div><div class="rf-tot"><span>Total (sin IVA)</span><b>'+money(c.total)+'</b></div>'+
   '<div class="acts">'+(c.archivo?'<button class="btn ghost" id="riA">Ver archivo</button>':'')+(c.estatus!=='surtida'?'<button class="btn ghost" data-r="rechazada">Oleo no autorizó</button><button class="btn ghost" data-r="autorizada">Oleo autorizó</button>':'')+'<button class="btn" id="riX">Cerrar</button></div>',true);
  o.querySelector('#riX').onclick=function(){o.remove()};
  sb.rpc('intra_ots_activas').then(function(r){var s=o.querySelector('#riOt');if(!s)return;s.innerHTML='<option value="">— Elija la OT —</option>'+(r.data||[]).map(function(t){return'<option value="'+t.id+'"'+(t.id===c.ot_id?' selected':'')+'>OT '+esc(t.ot)+' · '+esc(t.descripcion||'')+' · '+esc(t.cliente||'')+' · '+esc(t.responsable||'')+'</option>'}).join('')});
  o.querySelector('#riLi').onclick=async function(){var v=+o.querySelector('#riOt').value;if(!v)return alert('Elija la OT.');var rr=await sb.rpc('ref_cot_asociar',{cid:c.id,tid:v});if(err(rr))return;aviso('Ligada. Le llegó aviso al ingeniero responsable.','ok');o.remove();paraIng(box,api)};
  if(o.querySelector('#riA'))o.querySelector('#riA').onclick=async function(){var s2=await sb.storage.from('intranet').createSignedUrl(c.archivo,600);if(s2.data)window.open(s2.data.signedUrl,'_blank')};
  o.querySelectorAll('[data-r]').forEach(function(b){b.onclick=async function(){var mo='';if(b.dataset.r==='rechazada'){mo=prompt('¿Por qué no se autorizó? (precio, tiempo, ya no se ocupa…)');if(mo===null)return}
   var rr=await sb.rpc('ref_cot_responder',{cid:c.id,estatus:b.dataset.r,motivo:mo});if(err(rr))return;c.estatus=b.dataset.r;c.motivo=mo;o.remove();pinta(box.querySelector('#riq').value)}})};
 pinta('');
}
// Aviso en la pestaña de Ingeniería cuando hay cotizaciones nuevas de Refacciones
async function badgeIng(api){try{var r=await api.sb.rpc('ref_cots_ing2');var n=(r.data||[]).filter(function(c){return!c.visto}).length;var t=document.querySelector('#itabs [data-t="refa"]');if(t)t.innerHTML='Refacciones'+(n?' <span class="st ab">'+n+' nueva'+(n>1?'s':'')+'</span>':'')}catch(e){}}

window.REFA={render:render,paraIng:paraIng,badgeIng:badgeIng};
})();
