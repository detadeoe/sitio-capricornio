/* Mapa 3D de la planta de Oleohidráulica (intranet · Ingeniería)
   Verde = sin trabajo · Rojo = con trabajo · Amarillo = por terminar.
   Las máquinas y áreas se definen en M; el estado vendrá de las OT asignadas. */
import * as THREE from './three/three.module.min.js';
import {OrbitControls} from './three/OrbitControls.js';
const ST={libre:['Sin trabajo','#22C55E'],ocupada:['Con trabajo','#EF4444'],termina:['Por terminar','#EAB308']};
const SIN=['nave','bancos','escalera','almacen','caseta','oficina','edificio','cuarto','jaula','compresor'];
const W=36,D=56,PW=34,PD=100,PX=-(PW+1); // nave Proforma: a la izquierda y más grande (medidas provisionales)
const VIS={todo:{cx:(PX+W)/2,cz:PD/2,s:1.75,ox:6},oleo:{cx:W/2,cz:D/2,s:1,ox:24},prof:{cx:PX+PW/2,cz:PD/2,s:1.55,ox:10}};let VI='todo';
const M=[
 {id:'prof',sn:'Proforma',n:'Nave Proforma',t:'nave',x:PX+18,z:66,w:14,d:20},
 {id:'pesc',sn:'Escalera / mezanine',n:'Escalera y mezanine (Proforma)',t:'escalera',x:PX+.6,z:.6,w:4.4,d:4},
 {id:'pban',sn:'Bancos de trabajo',n:'Bancos y gabinetes de herramienta (Proforma)',t:'bancos',x:PX+.6,z:6,w:2.6,d:52},
 {id:'prol',sn:'Roladora Stölting',n:'Roladora de placa Stölting',t:'roladora',x:PX+8.4,z:5,w:7,d:5},
 {id:'pcor',sn:'Mesa de corte CNC',n:'Mesa de corte CNC (plasma / oxicorte)',t:'mesacorte',x:PX+8,z:12.5,w:6.6,d:11},
 {id:'ptor',sn:'Torno grande',n:'Torno grande (Proforma)',t:'tornog',x:PX+8,z:26,w:3.6,d:20},
 {id:'ppai',sn:'Pailería y soldadura',n:'Área de pailería y soldadura (Proforma)',t:'paileria',x:PX+18,z:20,w:12,d:16},
 {id:'cont',sn:'Contabilidad',n:'Contabilidad (edificio amarillo) y lockers',t:'edificio',x:0.6,z:0.6,w:5.6,d:3.8},
 {id:'alm',sn:'Almacén barra y tubo',n:'Almacén barra y tubo · material de recuperación',t:'almacen',x:6.4,z:0.6,w:7.6,d:3},
 {id:'sol',sn:'Soldadura',n:'Área de soldadura',t:'soldadura',x:0.6,z:4.6,w:6.6,d:7.6},
 {id:'cmh',sn:'Haas VF-3YT',n:'Centro de maquinado Haas VF-3YT · Área de maquinado 5 CNC',t:'cnc',x:0.9,z:13,w:6,d:5.6},
 {id:'tcnc',sn:'Torno CNC',n:'Torno CNC Microcut · Área de maquinado 5 CNC',t:'tornocnc',x:0.9,z:19.8,w:6,d:5.4},
 {id:'tc1',sn:'Torno grande',n:'Torno convencional grande · Área de maquinado 6',t:'torno',x:4.2,z:27.6,w:2.2,d:7.4},
 {id:'tc2',sn:'Torno 2',n:'Torno convencional 2',t:'torno',x:0.9,z:37,w:2,d:7},
 {id:'tc3',sn:'Torno 3',n:'Torno convencional 3',t:'torno',x:3.6,z:37.4,w:2,d:6.6},
 {id:'acil',sn:'Reparación y armado · Zona 1',n:'Reparación y armado de cilindros · Zona 1',t:'armado',x:0.6,z:45.6,w:6.8,d:9.6},
 {id:'cas',sn:'Caseta',n:'Caseta de vigilancia',t:'caseta',x:31,z:5,w:4,d:5.6},
 {id:'tc4',sn:'Torno 4',n:'Torno convencional 4',t:'torno',x:31.6,z:12.8,w:2.4,d:7.6},
 {id:'arm',sn:'Reparación y armado · Zona 2',n:'Reparación y armado de cilindros · Zona 2',t:'armado',x:31,z:22,w:4.4,d:8.4},
 {id:'hon',sn:'Honeadora',n:'Honeadora 3 m',t:'honeadora',x:33,z:31.6,w:1.8,d:8.4},
 {id:'man',sn:'Mandriladora',n:'Mandriladora Ceruti AB55',t:'mandriladora',x:24.6,z:25.4,w:5.2,d:5.4},
 {id:'fre',sn:'Fresadora Zeus',n:'Fresadora Zeus',t:'fresadora',x:23.8,z:34.6,w:3.6,d:4.2},
 {id:'tc5',sn:'Torno 5',n:'Torno convencional 5',t:'torno',x:28.6,z:35.8,w:1.8,d:6.4},
 {id:'tc6',sn:'Torno 6',n:'Torno convencional 6',t:'torno',x:25.6,z:42.6,w:1.8,d:6.4},
 {id:'tc7',sn:'Torno 7',n:'Torno convencional 7',t:'torno',x:30,z:42.6,w:1.8,d:6.4},
 {id:'aeq1',prensa:1,sn:'Armado equipos 1',n:'Armado de equipos 1',t:'armadoeq',x:17,z:49.6,w:8.8,d:6},
 {id:'aeq2',sn:'Armado equipos 2',n:'Armado de equipos 2',t:'armadoeq',x:26,z:49.6,w:9.6,d:6},
 {id:'ofi',sn:'Oficinas (planta alta)',n:'Oficinas administrativas e Ingeniería (planta alta)',t:'oficina',x:8.6,z:47.4,w:8.4,d:8.4},
 {id:'ctl',sn:'Control de taller',n:'Control de taller',t:'cuarto',x:8.8,z:47.6,w:3.4,d:2.6},
 {id:'mq1',sn:'Maquinado 1',n:'Área de maquinado 1 (taladro, fresadora y tornos chicos)',t:'maq1',x:12.4,z:47.6,w:4.4,d:4},
 {id:'tal',sn:'Taladro radial',n:'Taladro radial 50/1000',t:'taladro',x:8.8,z:50.4,w:3.4,d:2.4},
 {id:'ains',sn:'Almacén insumos',n:'Almacén de insumos y consumibles',t:'cuarto',x:8.8,z:53,w:3.4,d:2.8},
 {id:'aher',sn:'Herramientas y refacciones',n:'Almacén de herramientas y refacciones',t:'cuarto',x:12.4,z:51.8,w:4.4,d:4},
 {id:'aeje',sn:'Armado de ejes',n:'Armado de ejes',t:'ejes',x:18,z:33,w:5.2,d:7},
 {id:'herc',sn:'Almacén Hércules',n:'Almacén Refaccionaria Hércules (resguardo)',t:'jaula',x:32.4,z:40.6,w:3.4,d:3.4},
 {id:'comp',sn:'Compresores',n:'Compresores',t:'compresor',x:11.6,z:43.6,w:1.8,d:2.6},
 {id:'sier',sn:'Sierra cinta',n:'Sierra cinta',t:'sierra',x:13.8,z:43.6,w:2.2,d:2.6},
];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let actual=null;
if(!document.getElementById('mp-css')){const st=document.createElement('style');st.id='mp-css';st.textContent='.mp{position:relative;height:calc(100vh - 230px);min-height:460px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#0E1014}.mp canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none}.mp-lb{position:absolute;inset:0;pointer-events:none;overflow:hidden}.mp-l{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;font-size:.68rem;font-weight:600;color:#E5E7EB;background:rgba(14,16,20,.6);border-left:3px solid var(--c);border-radius:6px;padding:2px 7px;pointer-events:none;transition:opacity .15s}.mp-l.gris{border-left-color:#6B7280;color:#B4BAC4}.mp-l.sel{background:rgba(14,16,20,.92);outline:1px solid var(--c);font-size:.75rem}.mp.mov .mp-l{opacity:0}.mp-top{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;pointer-events:none}.mp-top>*{pointer-events:auto}.mp-seg{display:inline-flex;background:rgba(23,26,32,.9);border:1px solid var(--line);border-radius:10px;padding:3px}.mp-seg button,.mp-b{border:0;background:none;color:var(--tx2);font:inherit;font-weight:600;font-size:.8rem;padding:7px 11px;border-radius:8px;min-height:34px;cursor:pointer}.mp-b{background:rgba(23,26,32,.9);border:1px solid var(--line)}.mp-seg button.on,.mp-b.on{background:var(--or);color:#111}.mp-leg{display:flex;gap:10px;flex-wrap:wrap;font-size:.72rem;color:var(--tx2);background:rgba(23,26,32,.85);padding:7px 10px;border-radius:10px;pointer-events:none}.mp-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px}.mp-sum{position:absolute;left:10px;bottom:10px;display:flex;gap:10px;flex-wrap:wrap;max-width:calc(100% - 200px);font-size:.75rem;color:var(--tx2);background:rgba(23,26,32,.85);padding:6px 10px;border-radius:10px;pointer-events:none}.mp-sum b{font-size:1rem}.mp-nav{position:absolute;right:10px;bottom:10px;display:grid;grid-template-columns:repeat(4,38px);gap:6px}.mp-nav button{width:38px;height:38px;border-radius:10px;border:1px solid var(--line2);background:rgba(23,26,32,.92);color:var(--tx);font-size:1rem;cursor:pointer;padding:0}.mp-nav button:active{background:var(--or);color:#111}.mp-pad{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,38px);grid-template-areas:". u ." "l h r" ". d .";gap:6px;justify-content:center}.mp-pad [data-n=up]{grid-area:u}.mp-pad [data-n=lf]{grid-area:l}.mp-pad [data-n=home]{grid-area:h}.mp-pad [data-n=rt]{grid-area:r}.mp-pad [data-n=dn]{grid-area:d}.mp-pn{position:absolute;top:58px;right:10px;width:min(320px,calc(100% - 20px));max-height:calc(100% - 68px);overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;transform:translateX(115%);transition:transform .22s;z-index:2}.mp-pn.on{transform:none}.mp-pn h3{margin:10px 0 6px;font-size:1.1rem;padding-right:30px}.mp-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:9px;border:1px solid var(--line);background:var(--card2);color:var(--tx);cursor:pointer}.mp-st{display:inline-flex;gap:6px;align-items:center;font-size:.78rem;font-weight:600;background:var(--card2);padding:3px 9px;border-radius:999px}.mp-st i{width:8px;height:8px;border-radius:50%;background:var(--c)}.mp-k{color:var(--tx3);font-size:.72rem;font-weight:700;text-transform:uppercase;margin:12px 0 4px}.mp-d{color:var(--tx2);font-size:.85rem}.mp-job{background:var(--card2);border-radius:10px;padding:10px}.mp-job p{margin:4px 0 0;color:var(--tx2);font-size:.85rem}@media(max-width:700px){.mp{height:calc(100vh - 190px);min-height:420px}.mp-leg{display:none}.mp-sum{max-width:calc(100% - 150px);font-size:.7rem}.mp-nav{grid-template-columns:repeat(4,32px);gap:5px}.mp-nav button{width:32px;height:32px}.mp-pad{grid-template-columns:repeat(3,32px)}.mp-pn{top:auto;bottom:0;right:0;left:0;width:auto;max-height:58%;border-radius:14px 14px 0 0;transform:translateY(110%)}}';document.head.appendChild(st)}
function render(cont,opts){
 if(actual)actual.destroy();
 opts=opts||{};VI='todo';
 cont.innerHTML='<div class="mp"><canvas></canvas><div class="mp-lb"></div>'+
  '<div class="mp-top"><div class="mp-seg" data-g="n"><button class="on" data-n2="todo">Todo</button><button data-n2="oleo">Oleohidráulica</button><button data-n2="prof">Proforma</button></div><div class="mp-seg" data-g="v"><button class="on" data-v="3d">3D</button><button data-v="top">Planta</button></div>'+
  '<button class="mp-b on" data-k="nom">Nombres</button>'+
  '<div class="mp-leg"><span><i style="background:#22C55E"></i>Sin trabajo</span><span><i style="background:#EF4444"></i>Con trabajo</span><span><i style="background:#EAB308"></i>Por terminar</span></div></div>'+
  '<div class="mp-sum"></div>'+
  '<div class="mp-nav"><button data-n="zin" aria-label="Acercar">+</button><button data-n="zout" aria-label="Alejar">−</button><button data-n="rl" aria-label="Girar izquierda">⟲</button><button data-n="rr" aria-label="Girar derecha">⟳</button>'+
  '<div class="mp-pad"><button data-n="up" aria-label="Adelante">▲</button><button data-n="lf" aria-label="Izquierda">◀</button><button data-n="home" aria-label="Centrar">⌂</button><button data-n="rt" aria-label="Derecha">▶</button><button data-n="dn" aria-label="Atrás">▼</button></div></div>'+
  '<aside class="mp-pn"><button class="mp-x" aria-label="Cerrar">✕</button><div class="mp-pc"></div></aside></div>';
 const box0=cont.querySelector('.mp'),cv=box0.querySelector('canvas'),L=box0.querySelector('.mp-lb'),pn=box0.querySelector('.mp-pn'),pc=box0.querySelector('.mp-pc');
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=THREE.SRGBColorSpace;
 const S=new THREE.Scene();S.background=new THREE.Color('#0E1014');S.fog=new THREE.Fog('#0E1014',150,300);
 const C=new THREE.PerspectiveCamera(40,1,.5,400);
 const O=new OrbitControls(C,cv);O.enableDamping=true;O.maxPolarAngle=Math.PI*.48;O.minDistance=6;O.maxDistance=260;O.target.set(VIS.todo.cx,0,VIS.todo.cz);O.screenSpacePanning=false;
 O.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};O.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.PAN};
 S.add(new THREE.HemisphereLight('#dfe7ff','#3a3226',1.15));const sun=new THREE.DirectionalLight('#fff',1.6);sun.position.set(-20,40,-10);S.add(sun);const fill=new THREE.DirectionalLight('#ffd9b0',.5);fill.position.set(40,25,70);S.add(fill);
 const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7,metalness:.15});
 const box=(w,h,d,c,x,y,z,p=S)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='string'?mat(c):c);m.position.set(x,y,z);p.add(m);return m};
 const cyl=(r,h,c,x,y,z,ax,p=S)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),(c&&typeof c==='object')?c:mat(c||'#c9ced4'));m.position.set(x,y,z);if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;p.add(m);return m};
 // nave
 box(W+2,.2,D+2,'#5b5f66',W/2,-.1,D/2);
 const yl=(x1,z1,x2,z2)=>{const l=Math.hypot(x2-x1,z2-z1);box(x2===x1?.14:l,.02,z2===z1?.14:l,'#E0B21B',(x1+x2)/2,.02,(z1+z2)/2)};
 yl(8.4,4.2,29.5,4.2);yl(10.9,6.6,29.5,6.6);yl(8.4,4.2,8.4,D);yl(10.9,6.6,10.9,D);
 const wm=mat('#8d939b');wm.transparent=true;wm.opacity=.55;
 box(W+.4,1.6,.25,wm,W/2,.8,0);box(W+.4,1.6,.25,wm,W/2,.8,D);box(.25,1.6,D,wm,0,.8,D/2);box(.25,1.6,D,wm,W,.8,D/2);
 box(13,.08,.5,'#FF7900',W-7.5,.05,-.3);
 box(PW+2,.2,PD+2,'#575b62',PX+PW/2,-.1,PD/2);box(PW+.4,1.6,.25,wm,PX+PW/2,.8,0);box(PW+.4,1.6,.25,wm,PX+PW/2,.8,PD);box(.25,1.6,PD,wm,PX,.8,PD/2);box(.25,1.6,PD,wm,PX+PW,.8,PD/2);
 for(let z=0;z<=PD;z+=8){[PX,PX+PW].forEach(x=>box(.35,7,.35,'#6e747c',x,3.5,z))}
 // Proforma: pasillo junto al muro izquierdo, vía de máquinas, rieles de la grúa viajera
 [[PX+3.6,2],[PX+5.6,2]].forEach(l=>box(.14,.02,PD-4,'#E0B21B',l[0],.02,PD/2));
 box(.25,.03,PD-6,'#2a2c30',PX+7,.03,PD/2);
 [PX+16.5,PX+31].forEach(x=>{box(.22,.05,PD-8,'#30333a',x,.03,PD/2)});
 const gv=new THREE.Group();S.add(gv);
 [PX+16.5,PX+31].forEach(x=>{box(.5,7,.5,'#F2A900',x,3.5,-1.4,gv);box(.5,7,.5,'#F2A900',x,3.5,1.4,gv);box(.8,.6,3.6,'#1d1d1d',x,.3,0,gv);box(.5,.5,3.2,'#F2A900',x,3.8,0,gv)});
 box(15,.8,.6,'#F2A900',PX+23.75,7,-1,gv);box(15,.8,.6,'#F2A900',PX+23.75,7,1,gv);const gvc=box(1.6,.9,2.4,'#555',PX+23.75,6.3,0,gv);
 gv.position.z=30;
 const gp=new THREE.Group();S.add(gp);[PX+3,PX+16].forEach(x=>{box(.5,7.5,.5,'#E07A10',x,3.75,PD-12,gp)});box(13.5,.8,.8,'#E07A10',PX+9.5,7.6,PD-12,gp);

 for(let z=0;z<=D;z+=8){[0,W].forEach(x=>box(.3,5,.3,'#6e747c',x,2.5,z))}
 [0.45,7.75].forEach(x=>box(.18,.04,15,'#30333a',x,.03,19.6));
 const gan=new THREE.Group();S.add(gan);
 [0.45,7.75].forEach(x=>{box(.4,5.2,.4,'#F2A900',x,2.6,-1.3,gan);box(.4,5.2,.4,'#F2A900',x,2.6,1.3,gan);box(.6,.5,3.2,'#1d1d1d',x,.25,0,gan);box(.62,.3,3.2,'#F2A900',x,.55,0,gan)});
 box(7.9,.6,.5,'#F2A900',4.1,5.2,-.9,gan);box(7.9,.6,.5,'#F2A900',4.1,5.2,.9,gan);box(1.2,.7,2,'#555',4.1,4.6,0,gan);gan.position.z=19;
 const jib=(x,z,r)=>{cyl(.18,5.5,'#F2A900',x,2.75,z);const a=box(4.5,.3,.3,'#F2A900',x+2.25*Math.cos(r),5.2,z+2.25*Math.sin(r));a.rotation.y=-r};
 [[0.5,8.4,0],[0.5,31,0],[0.5,40.5,0],[0.5,50.5,0],[35.5,16.6,Math.PI],[35.5,26,Math.PI],[35.5,36,Math.PI],[30.6,28,Math.PI],[28.1,34.4,Math.PI],[33.4,45.8,Math.PI],[21.4,55.5,-Math.PI/2],[30.8,55.5,-Math.PI/2]].forEach(j=>jib(...j));
 [[PX+.5,22,0],[PX+.5,44,0],[PX+PW-.5,16,Math.PI],[PX+PW-.5,32,Math.PI],[PX+PW-.5,48,Math.PI],[PX+PW-.5,64,Math.PI],[PX+PW-.5,80,Math.PI]].forEach(j=>jib(...j));
 const VERDE='#6F9A84',VERDEO='#4E7563',BLANCO='#E7E9EC',GRIS='#9AA0A8';
 const spin=[];
 // ---- máquinas con detalle y movimiento (cada una agrega su animación a ANIM) ----
 const ANIM=[];let fase=0;
 const vidrio=()=>{const m=new THREE.MeshStandardMaterial({color:'#9fc7e8',roughness:.1,metalness:.1,transparent:true,opacity:.28});return m};
 const metal=c=>new THREE.MeshStandardMaterial({color:c||'#c9ced4',roughness:.35,metalness:.75});
 const grupo=(p,x,y,z)=>{const q=new THREE.Group();q.position.set(x||0,y||0,z||0);p.add(q);return q};
 function chuck(p,r,eje){ // chuck de 3 mordazas; eje 'z' o 'x'
  const q=grupo(p);cyl(r,r*.55,null,0,0,0,eje,q).material=metal('#aeb4bb');
  for(let k=0;k<3;k++){const a=k*Math.PI*2/3,j=box(eje==='z'?r*.28:r*.6,r*.28,eje==='z'?r*.6:r*.28,'#6f757d',0,0,0,q);
   if(eje==='z'){j.position.set(Math.cos(a)*r*.6,Math.sin(a)*r*.6,r*.35)}else{j.position.set(r*.35,Math.cos(a)*r*.6,Math.sin(a)*r*.6)}}
  return q}
 function torno(g,w,d){
  const L=Math.max(w,d),q=grupo(g);if(d<w)q.rotation.y=Math.PI/2;const f=(fase+=1.3);
  const H=1.45,z0=-L/2;
  box(1.0,.8,1.1,VERDEO,0,.4,z0+.75,q);box(.9,.8,.9,VERDEO,0,.4,L/2-.6,q);   // pedestales
  box(1.25,.1,L-1.4,'#2b2f36',0,.5,0,q);                                     // charola de rebaba
  box(.85,.3,L-.2,VERDE,0,.95,0,q);                                          // bancada
  [-.3,.3].forEach(x=>box(.14,.06,L-.4,metal('#d5d9de'),x,1.13,0,q));        // guías
  box(1.25,1.05,1.35,VERDE,0,1.45,z0+.7,q);box(1.3,.1,1.4,VERDEO,0,2.02,z0+.7,q); // cabezal
  for(let i=0;i<3;i++){cyl(.035,.3,'#1d1f23',.62,1.25+i*.25,z0+.6,'x',q);const b=new THREE.Mesh(new THREE.SphereGeometry(.06,10,8),mat('#1d1f23'));b.position.set(.78,1.25+i*.25,z0+.6);q.add(b)}
  box(.02,.18,.3,'#e8e8e8',.64,1.75,z0+.95,q);                               // placa
  const sp=grupo(q,0,H,z0+1.45);chuck(sp,.36,'z');                          // husillo
  const pz=Math.min(L*.5,L-3.2);const pieza=cyl(.11,pz,null,0,0,.2+pz/2,'z',sp);pieza.material=metal('#dfe3e7');
  const tz=L/2-1.25;box(.6,.5,.75,VERDE,0,1.42,tz,q);box(.5,.25,.6,VERDEO,0,1.12,tz,q);  // contrapunto
  cyl(.07,.55,metal(),0,H,tz-.55,'z',q);cyl(.025,.25,'#1d1f23',0,H,tz+.5,'z',q);
  cyl(.025,L-1.6,metal('#8e949b'),.46,.82,0,'z',q);cyl(.02,L-1.6,metal('#8e949b'),.46,.7,0,'z',q); // barras
  box(.04,.55,L*.55,'#5f656d',-.52,1.45,-L*.05,q);                           // guarda trasera
  const car=grupo(q,0,0,0);                                                  // carro
  box(.95,.16,.75,VERDEO,0,1.24,0,car);box(.18,.6,.75,VERDE,.5,.95,0,car);
  cyl(.12,.04,'#1d1f23',.62,1.0,-.15,'x',car);cyl(.08,.04,'#1d1f23',.62,.85,.2,'x',car);
  box(.55,.1,.4,metal('#9aa0a8'),.05,1.37,0,car);const tp=box(.22,.2,.22,'#2b2f36',.22,1.52,0,car);
  box(.2,.035,.035,'#f2c200',.1,1.47,0,car);
  const zA=z0+1.45+.45,zB=z0+1.45+pz-.05;
  ANIM.push(t=>{sp.rotation.z+=.22;car.position.z=zA+(zB-zA)*(.5+.5*Math.sin(t/2600+f))});
 }
 function tornocnc(g,w,d){
  const L=Math.max(w,d)*.78,P=Math.min(w,d)*.48,q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=1.1);const B='#E6E8EB',G='#c3c7cc';
  box(L,.65,P,G,0,.33,0,q);box(L,.1,P,'#2b2f36',0,.7,0,q);
  box(L,1.55,.08,B,0,1.45,-P/2+.04,q);box(L+.04,.14,P+.04,B,0,2.27,0,q);[-1,1].forEach(s=>box(.08,1.55,P,B,s*L/2,1.45,0,q));
  box(L*.32,1.55,.08,B,L*.34,1.45,P/2-.04,q);                                 // frente fijo
  const pu=grupo(q,0,0,0);box(L*.6,1.2,.04,vidrio(),-L*.18,1.5,P/2-.02,pu);box(L*.6,.12,.06,B,-L*.18,2.14,P/2-.02,pu);box(L*.6,.12,.06,B,-L*.18,.86,P/2-.02,pu);
  box(.05,.5,.05,'#2b2f36',L*.1,1.5,P/2+.03,pu);                              // jaladera
  box(L*.9,.04,.02,'#1f6fd1',0,2.18,P/2+.02,q);                               // franja de marca
  const pe=grupo(q,L/2-.32,1.5,P/2+.12);box(.5,.82,.12,'#24272c',0,0,0,pe);box(.36,.26,.01,'#4fa3e0',0,.2,.07,pe);for(let i=0;i<6;i++)box(.06,.04,.01,'#cfd3d8',-.15+i*.06,-.12,.07,pe);
  [['#e23a3a',2.45],['#f2b500',2.55],['#2fb34a',2.65]].forEach(c=>cyl(.06,.1,c[0],L/2-.3,c[1],-P/2+.3,null,q));cyl(.02,.25,'#555',L/2-.3,2.32,-P/2+.3,null,q);
  box(.6,.7,.55,'#9aa0a8',-L/2+.45,1.3,-.05,q);                              // cabezal interior
  const sp=grupo(q,-L/2+.82,1.3,-.05);chuck(sp,.28,'x');const pz=cyl(.08,.9,null,.55,0,0,'x',sp);pz.material=metal('#dfe3e7');
  const tu=grupo(q,0,1.52,-.38);const disco=grupo(tu);cyl(.24,.2,'#6f757d',0,0,0,'z',disco);for(let k=0;k<8;k++){const a=k*Math.PI/4;box(.06,.1,.06,'#f2c200',Math.cos(a)*.27,Math.sin(a)*.27,.12,disco)}
  ANIM.push(t=>{sp.rotation.x+=.3;tu.position.x=-L*.12+L*.18*(.5+.5*Math.sin(t/1700+f));tu.position.z=-.38+.08*Math.sin(t/900+f);if(((t/2500+f)|0)%2===0)disco.rotation.z+=.02;pu.position.x=-L*.12*(.5+.5*Math.sin(t/7000+f))});
 }
 function cnc(g,w,d){ // centro de maquinado vertical Haas VF-3YT
  const L=Math.max(w,d)*.82,P=Math.min(w,d)*.62,q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=.9);const B='#D9DCE0';
  box(L,.6,P,'#bfc3c8',0,.3,0,q);box(L,2.2,.1,B,0,1.7,-P/2+.05,q);box(L+.04,.16,P+.04,B,0,2.85,0,q);[-1,1].forEach(s=>box(.1,2.2,P,B,s*L/2,1.7,0,q));
  [-1,1].forEach(s=>{box(L*.42,1.5,.04,vidrio(),s*L*.22,1.75,P/2-.02,q);box(L*.42,.12,.07,'#2b2f36',s*L*.22,2.55,P/2-.02,q);box(L*.42,.12,.07,'#2b2f36',s*L*.22,.98,P/2-.02,q);box(.05,.6,.05,'#2b2f36',s*.12,1.75,P/2+.04,q)});
  box(L*.6,.1,.03,'#d42b2b',0,2.75,P/2+.03,q);                                // franja roja
  box(.9,2.1,.7,'#3a3e45',0,1.75,-P/2+.5,q);                                  // columna
  const hd=grupo(q,0,2.2,-P/2+.95);box(.55,.7,.6,'#2f3338',0,0,0,hd);const hu=grupo(hd,0,-.45,.05);cyl(.08,.35,metal(),0,0,0,null,hu);cyl(.05,.25,'#f2c200',0,-.25,0,null,hu);
  const mesa=grupo(q,0,0,.1);box(L*.62,.14,.75,metal('#9aa0a8'),0,1.05,0,mesa);for(let i=-1;i<=1;i++)box(L*.6,.02,.04,'#2b2f36',0,1.13,i*.22,mesa);box(.5,.18,.3,'#3a6ea5',0,1.2,0,mesa);box(.35,.22,.25,metal('#c9ced4'),0,1.36,0,mesa);
  const car=grupo(q,-L/2-.12,2.15,-.1);const cd=grupo(car);cyl(.5,.18,'#2b2f36',0,0,0,'x',cd);for(let k=0;k<12;k++){const a=k*Math.PI/6;box(.12,.08,.08,'#d5d9de',-.1,Math.cos(a)*.45,Math.sin(a)*.45,cd)}
  const pe=grupo(q,L/2+.15,1.6,P/2-.1);box(.1,1,.6,'#24272c',0,0,0,pe);box(.01,.32,.44,'#4fa3e0',.06,.18,0,pe);
  [['#e23a3a',3.05],['#f2b500',3.15],['#2fb34a',3.25]].forEach(c=>cyl(.06,.1,c[0],L/2-.3,c[1],-P/2+.3,null,q));
  ANIM.push(t=>{mesa.position.x=Math.sin(t/2100+f)*L*.18;mesa.position.z=.1+Math.sin(t/3300+f)*.12;hd.position.y=2.2+Math.sin(t/1500+f)*.2;hu.rotation.y+=.5;if(((t/3000+f)|0)%3===0)cd.rotation.x+=.03});
 }
 function fresadora(g,w,d){ // fresadora universal de rodilla (Zeus)
  const q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=.7),T=Math.max(w,d)*.62;
  box(1.4,.18,1.7,VERDEO,0,.09,-.1,q);box(1.0,2.05,1.0,VERDE,0,1.2,-.55,q);
  box(.7,.4,1.9,VERDE,0,2.4,-.15,q);                                           // carnero
  const cab=grupo(q,0,1.95,.68);box(.5,.62,.5,VERDE,0,0,0,cab);cyl(.18,.35,VERDEO,0,.42,0,null,cab);cyl(.12,.25,'#2b2f36',0,.7,-.05,null,cab);
  const hu=grupo(cab,0,-.42,0);cyl(.06,.25,metal(),0,0,0,null,hu);cyl(.14,.08,'#b0b4ba',0,-.16,0,null,hu);for(let k=0;k<4;k++){const a=k*Math.PI/2;box(.05,.08,.05,'#f2c200',Math.cos(a)*.14,-.16,Math.sin(a)*.14,hu)}
  const rod=grupo(q,0,0,0);box(.85,.75,.95,VERDE,0,.95,.25,rod);cyl(.05,.75,metal('#8e949b'),0,.4,.45,null,q);  // rodilla y tornillo
  box(.75,.12,.85,VERDEO,0,1.38,.3,rod);                                       // silla
  const me=grupo(rod,0,0,0);box(T,.13,.56,metal('#9aa0a8'),0,1.51,.32,me);for(let i=-1;i<=1;i++)box(T*.97,.02,.04,'#2b2f36',0,1.58,.32+i*.15,me);
  [-1,1].forEach(s=>{cyl(.13,.03,'#c9ced4',s*(T/2+.06),1.51,.32,'x',me);cyl(.02,.12,'#1d1f23',s*(T/2+.1),1.58,.38,'x',me)});
  box(.36,.16,.26,'#3a6ea5',0,1.65,.32,me);box(.25,.15,.18,metal('#c9ced4'),0,1.78,.32,me);   // prensa y pieza
  const dro=grupo(q,.75,2.0,.35);box(.42,.32,.08,'#1f2328',0,0,0,dro);box(.34,.22,.01,'#33d17a',0,0,.05,dro);
  ANIM.push(t=>{me.position.x=Math.sin(t/2300+f)*T*.28;rod.position.y=.05*Math.sin(t/5000+f);hu.rotation.y+=.45});
 }
 function mandriladora(g,w,d){ // mandriladora horizontal Ceruti AB55
  const q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=.5);const W2=Math.max(w,d),P2=Math.min(w,d),zc=-P2*.28;
  box(W2*.92,.28,1.3,VERDEO,0,.14,zc,q);[-.4,.4].forEach(z=>box(W2*.9,.05,.16,metal('#d5d9de'),0,.31,zc+z,q));   // bancada de columna
  const col=grupo(q,0,0,0);box(1.25,3.7,1.1,VERDE,0,2.15,zc,col);box(1.35,.15,1.2,VERDEO,0,4.05,zc,col);
  for(let i=0;i<6;i++)box(.1,.1,.1,'#e8e8e8',.66,.6+i*.5,zc-.3,col);       // escala
  const cab=grupo(col,0,2,zc+.6);box(1.45,.95,1.0,VERDE,0,0,0,cab);box(.4,.5,.1,'#1f2328',.45,.15,.52,cab);
  const ari=grupo(cab,0,-.05,.5);const barra=cyl(.13,1.4,null,0,0,.7,'z',ari);barra.material=metal('#cfd4d9');cyl(.2,.22,'#6f757d',0,0,0,'z',ari);cyl(.07,.25,'#f2c200',0,0,1.5,'z',ari);
  box(W2*.55,.45,1.9,VERDEO,W2*.05,.23,P2*.22,q);                             // bancada de mesa
  const me=grupo(q,W2*.05,.62,P2*.22);box(1.9,.24,1.7,metal('#9aa0a8'),0,0,0,me);const gi=grupo(me,0,.18,0);cyl(.75,.12,metal('#b8bdc4'),0,0,0,null,gi);
  box(1.0,.75,.75,'#5f7484',0,.45,0,gi);box(.4,.12,.76,'#2b2f36',0,.88,0,gi);
  const con=grupo(q,W2*.44,0,zc+.85);box(.55,1.45,.45,'#2b2f36',0,.73,0,con);box(.45,.3,.02,'#4fa3e0',0,1.15,.23,con);
  box(.9,.08,.9,'#7d838b',-.95,2.4,zc+.3,col);                                  // plataforma del operador
  ANIM.push(t=>{col.position.x=Math.sin(t/6000+f)*W2*.12;cab.position.y=2+Math.sin(t/3800+f)*.6;ari.rotation.z+=.18;ari.position.z=.5+(.5+.5*Math.sin(t/2600+f))*.45;gi.rotation.y=Math.sin(t/9000+f)*.6});
 }
 function honeadora(g,w,d){ // honeadora de 3 m: la barra entra y sale del tubo girando
  const L=Math.max(w,d),q=grupo(g);if(d<w)q.rotation.y=Math.PI/2;const f=(fase+=.8);
  box(w*.72,.75,L*.96,VERDEO,0,.38,0,q);box(w*.6,.08,L*.9,metal('#d5d9de'),0,.79,0,q);
  [-.1,.25].forEach(z=>box(.55,.45,.25,VERDE,0,1.05,L*z,q));
  const tubo=cyl(.27,L*.48,null,0,1.3,L*.12,'z',q);tubo.material=metal('#8e949b');
  const car=grupo(q,0,0,0);box(.75,.75,.9,VERDE,0,1.25,-L*.38,car);box(.6,.2,.6,VERDEO,0,1.72,-L*.38,car);
  const br=grupo(car,0,1.3,-L*.38+.45);cyl(.07,L*.42,metal('#cfd4d9'),0,0,L*.21,'z',br);cyl(.11,.18,'#b0b4ba',0,0,L*.42,'z',br);
  const pe=grupo(q,w*.36,1.0,-L*.3);box(.08,.9,.5,'#24272c',0,0,0,pe);box(.01,.3,.36,'#4fa3e0',.05,.15,0,pe);
  ANIM.push(t=>{br.rotation.z+=.25;car.position.z=(.5+.5*Math.sin(t/1800+f))*L*.36});
 }
 function soldadura(g,w,d){for(let i=0;i<3;i++){const z=-d/2+1.3+i*2.5;const c=mat('#C0262D');c.transparent=true;c.opacity=.8;box(.06,1.9,2.2,c,-w*.05,.95,z,g);box(2.2,1.9,.06,c,-w*.05+1.1,.95,z-1.1,g);box(1,.9,.6,'#3a3e45',-w*.3,.45,z,g);cyl(.18,1.3,'#3f8a4f',-w*.42,.65,z+.6,null,g)}}
 function armado(g,w,d){box(w*.4,.9,d*.45,'#B26A1D',-w*.25,.45,-d*.2,g);box(w*.4,.9,d*.25,'#B26A1D',-w*.25,.45,d*.25,g);cyl(.35,d*.4,'#b8bcc2',w*.15,.7,0,'z',g)}
 function armadoeq(g,w,d,prensa){const pr=(x)=>{box(.35,3.2,.35,'#F2A900',x-1,1.6,-.6,g);box(.35,3.2,.35,'#F2A900',x+1,1.6,-.6,g);box(2.4,.7,.7,'#F2A900',x,3.2,-.6,g);box(1.3,.9,.9,'#F2A900',x,3.9,-.6,g);cyl(.25,1.2,'#c9cdd2',x,2.3,-.6,null,g);box(2.4,.4,1.3,'#3a3e45',x,.2,-.6,g)};if(prensa)pr(-w*.15);else{box(w*.35,1.8,.5,'#C98A2A',-w*.2,.9,-d*.3,g);box(1.6,.9,1,'#7c5a2a',w*.2,.45,-d*.2,g)}
  box(w*.8,1.8,.4,'#C98A2A',0,.9,d*.38,g);box(w*.75,.9,1,'#7c5a2a',0,.45,d*.22,g)}
 function almacen(g,w,d){for(let i=0;i<4;i++){const x=-w/2+1.6+i*3.2;box(2.6,.08,1.8,'#444a52',x,.6,0,g);box(2.6,.08,1.8,'#444a52',x,1.4,0,g);for(let k=0;k<6;k++)cyl(.06,2.4,k%2?'#aeb4bb':'#8e949b',x-.9+k*.35,.7+(k%2)*.8,0,'x',g)}}
 function caseta(g,w,d){box(w*.8,2.6,d*.7,'#E4E6EA',0,1.3,0,g);box(w*.82,.2,d*.75,'#FF7900',0,2.7,0,g);box(w*.5,.8,.05,'#7fb2d9',0,1.6,-d*.35-.03,g)}
 function oficina(g,w,d){const om=mat('#E9EAEC');om.transparent=true;om.opacity=.35;const sl=mat('#cfd2d6');sl.transparent=true;sl.opacity=.25;box(w,.3,d,sl,0,3.2,0,g);box(w,2.6,d,om,0,4.6,0,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(c=>box(.35,3.2,.35,'#cfd2d6',c[0]*(w/2-.2),1.6,c[1]*(d/2-.2),g));for(let i=0;i<3;i++)box(1.6,.9,.05,'#5d7c99',-w/2+1.6+i*2.4,4.7,-d/2-.03,g);box(2.4,2.4,.05,'#3a3e45',w*.25,1.2,-d/2-.03,g)}
 function edificio(g,w,d){box(w,5,d,'#D9B22A',0,2.5,0,g);box(w*.5,.1,1.2,'#2b2f36',w*.15,2.6,d/2+.6,g);for(let i=0;i<5;i++)box(1,.12,.4,'#2b2f36',-w*.3+i*.25,.3+i*.5,d/2+.3,g);box(1.2,1.8,.4,'#8d939b',-w*.35,.9,d/2+.25,g)}
 function cuarto(g,w,d){const c=mat('#E9EAEC');box(w,.9,.08,c,0,.45,-d/2,g);box(.08,.9,d,c,-w/2,.45,0,g);box(.08,.9,d,c,w/2,.45,0,g);const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat('#6E9C84'));f.rotation.x=-Math.PI/2;f.position.y=.025;g.add(f);box(w*.6,1.2,.4,'#3a3e45',0,.6,-d/2+.4,g)}
 function maq1(g,w,d){cuarto(g,w,d);box(.6,1.8,.6,'#c8c2a8',-w*.3,.9,-d*.2,g);box(.9,.2,.5,GRIS,-w*.3,1.0,-d*.2+.4,g);box(.6,.9,1.6,'#3d4fa8',w*.2,.45,0,g);box(.6,.9,1.4,'#8d939b',w*.2,.45,d*.3,g)}
 function taladro(g,w,d){cuarto(g,w,d);box(1,1,1,GRIS,0,.5,0,g);cyl(.15,2.4,GRIS,-.3,1.2,-.3,null,g);box(1.6,.4,.4,'#c8c2a8',.3,2.1,-.3,g)}
 function ejes(g,w,d){const r=box(.5,.5,d*.8,'#C0262D',-w*.15,.6,0,g);r.rotation.x=.12;box(.4,.4,d*.4,'#C0262D',w*.2,.4,-d*.15,g);for(let i=0;i<4;i++)box(1.2,.15,.8,'#F2C200',w*.25,.1+i*.17,d*.3,g);cyl(.3,2.4,'#b8bcc2',-w*.35,.35,d*.25,'z',g)}
 function jaula(g,w,d){const c=new THREE.MeshBasicMaterial({color:'#aab2bc',wireframe:true});box(w,2.4,d,c,0,1.2,0,g);box(w*.7,1.4,.6,'#444a52',0,.7,-d*.25,g)}
 function compresor(g,w,d){cyl(.45,1.8,'#3b82c4',0,.9,-.5,null,g);cyl(.45,1.8,'#3b82c4',0,.9,.6,null,g)}
 function sierra(g,w,d){box(1.6,.7,.8,VERDE,0,.35,0,g);const a=box(1.4,.5,.2,VERDEO,0,1,0,g);a.rotation.z=.4}
 function nave(g,w,d){}
 function mesacorte(g,w,d){const L=Math.max(w,d),A=Math.min(w,d),q=grupo(g);if(w>d)q.rotation.y=Math.PI/2;const f=(fase+=.6);
  box(A*.85,.75,L*.9,'#1f2226',0,.38,0,q);for(let i=0;i<10;i++)box(A*.8,.04,.06,'#5a5e64',0,.78,-L*.4+i*L*.09,q);
  [-1,1].forEach(s=>box(.25,.2,L*.95,'#2b2f36',s*A*.45,.85,0,q));
  const pu=grupo(q,0,0,0);box(A*.95,.35,.4,'#2b2f36',0,1.5,0,pu);[-1,1].forEach(s=>box(.3,.8,.5,'#2b2f36',s*A*.45,1.15,0,pu));
  const an=grupo(pu,0,0,0);box(.3,.5,.3,'#c9ced4',0,1.3,.25,an);const ch=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),new THREE.MeshBasicMaterial({color:'#7fd7ff'}));ch.position.set(0,.86,.25);an.add(ch);
  const con=grupo(q,A*.55,0,-L*.4);box(.6,1.3,.4,'#24272c',0,.65,0,con);box(.45,.3,.02,'#4fa3e0',0,1.05,.21,con);
  ANIM.push(t=>{pu.position.z=Math.sin(t/3000+f)*L*.38;an.position.x=Math.sin(t/1100+f)*A*.35;ch.visible=((t/150)|0)%3>0});
 }
 function tornog(g,w,d){const s=1.9,q=grupo(g);q.scale.setScalar(s);torno(q,w/s,d/s)}
 function roladora(g,w,d){const L=Math.max(w,d),A=Math.min(w,d),q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=.4);const V='#3f8a57';
  box(L*.8,.9,A*.6,V,0,.45,0,q);const rs=[];[[-.35,1.35],[.35,1.35],[0,1.85]].forEach(r=>{const rr=grupo(q,0,r[1],r[0]*A*.6);cyl(.28,L*.75,metal('#b8bdc4'),0,0,0,'x',rr);rs.push(rr)});
  const fr=grupo(q,L*.42,0,0);box(.6,1.8,A*.7,V,0,.9,0,fr);[-1,1].forEach(z=>{const p=box(.3,3.6,.3,V,0,2.4,z*A*.25,fr);p.rotation.x=-z*.25});box(.5,.4,.5,V,0,4.1,0,fr);
  box(.4,1.2,A*.5,'#2d6b45',-L*.42,.9,0,q);box(.02,.25,.6,'#e8e8e8',L*.42+.31,1.2,0,q);
  ANIM.push(t=>{rs.forEach((r,i)=>r.rotation.x+=(i===2?-.02:.02)*Math.sin(t/4000+f))});
 }
 function bancos(g,w,d){const n=Math.floor(Math.max(w,d)/3.2);for(let i=0;i<n;i++){const z=-d/2+1.6+i*3.2;if(i%3===0)box(w*.7,1.4,.9,'#c4362f',0,.7,z,g);else box(w*.7,.9,1.6,'#5f656d',0,.45,z,g)}}
 function paileria(g,w,d){for(let i=0;i<5;i++)box(3+i%2,.08+i*.05,1.6,'#4a4e55',-w*.25+i*.4,.05+i*.08,-d*.3,g);[-1,1].forEach(s=>{box(1.8,1.8,.06,'#c0262d',w*.15+s*1.2,.9,d*.05,g)});box(3,.8,1.4,'#7c5a2a',w*.2,.4,d*.3,g);cyl(.18,1.3,'#3f8a4f',-w*.3,.65,d*.25,null,g);for(let i=0;i<3;i++)box(2.4,.12,.6,'#8d939b',w*.05,.2+i*.14,-d*.05,g)}
 function escalera(g,w,d){for(let i=0;i<10;i++)box(w*.5,.12,.45,'#cfd3d8',-w*.2,.25+i*.35,-d/2+.3+i*.33,g);box(w,.15,d*.35,'#cfd3d8',0,3.6,d*.3,g);box(.05,1,d,'#e8e8e8',w*.05,3.9,0,g)}
const F={nave,mesacorte,tornog,roladora,bancos,paileria,escalera,edificio,cuarto,maq1,taladro,ejes,jaula,compresor,sierra,torno,tornocnc,cnc,fresadora,mandriladora,honeadora,soldadura,armado,armadoeq,almacen,caseta,oficina};
 // construir
 const items=[];
 M.forEach(m0=>{const m=Object.assign({},m0);const est=(opts.estado&&opts.estado[m.id])||{st:'libre'};m.st=est.st;m.info=est;
  const g=new THREE.Group();g.position.set(m.x+m.w/2,0,m.z+m.d/2);S.add(g);const col=ST[m.st][1];
  if(!SIN.includes(m.t)){const pad=new THREE.Mesh(new THREE.PlaneGeometry(m.w,m.d),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.24}));pad.rotation.x=-Math.PI/2;pad.position.y=.03;g.add(pad);
   const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(m.w,.01,m.d)),new THREE.LineBasicMaterial({color:col}));e.position.y=.04;g.add(e);m.pad=pad}
  F[m.t](g,m.w,m.d,m.prensa);
  const hit=new THREE.Mesh(new THREE.BoxGeometry(m.w,3,m.d),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=m.t==='oficina'?4.6:1.5;hit.userData.m=m;g.add(hit);m.hit=hit;
  const el=document.createElement('div');el.className='mp-l'+(SIN.includes(m.t)?' gris':'');el.style.setProperty('--c',col);el.textContent=m.sn;L.appendChild(el);m.el=el;
  const hgt={nave:1.2,mesacorte:2.2,tornog:4.2,roladora:4.6,bancos:1.8,paileria:2.2,escalera:4.4,oficina:6.2,caseta:3.2,almacen:2.2,armadoeq:4.4,mandriladora:4,cnc:3.4,cuarto:1.4,maq1:2.2,taladro:2.6,edificio:5.6,jaula:2.8,compresor:2.2,sierra:1.6,ejes:1.6}[m.t]||2.8;
  m.lp=new THREE.Vector3(m.x+m.w/2,hgt,m.z+m.d/2);items.push(m)});
 // resumen
 const cnt={libre:0,ocupada:0,termina:0};items.filter(m=>m.pad).forEach(m=>cnt[m.st]++);
 box0.querySelector('.mp-sum').innerHTML=[['ocupada','con trabajo'],['termina','por terminar'],['libre','sin trabajo']].map(k=>'<span><b style="color:'+ST[k[0]][1]+'">'+cnt[k[0]]+'</b> '+k[1]+'</span>').join('');
 // etiquetas (no reciben clics: no estorban para moverse)
 const v=new THREE.Vector3();let nombres=true,moviendo=false;
 function etiquetas(){const Wd=cv.clientWidth,Hd=cv.clientHeight,done=[];
  items.slice().sort((a,b)=>(a===SEL?-1:b===SEL?1:0)||(a.pad?0:1)-(b.pad?0:1)).forEach(m=>{const el=m.el;
   if(!nombres&&m!==SEL){el.style.display='none';return}el.style.display='';
   v.copy(m.lp).project(C);if(v.z>1){el.style.visibility='hidden';return}
   const x=(v.x+1)/2*Wd,y=(1-v.y)/2*Hd;el.style.left=x+'px';el.style.top=y+'px';
   const w=el.offsetWidth,h=el.offsetHeight,r={l:x-w/2,t:y-h,r:x+w/2,b:y};
   const hit=done.some(q=>r.l<q.r+3&&r.r>q.l-3&&r.t<q.b+2&&r.b>q.t-2);el.style.visibility=hit&&m!==SEL?'hidden':'';if(!hit)done.push(r)});
 }
 O.addEventListener('start',()=>{moviendo=true;box0.classList.add('mov')});
 O.addEventListener('end',()=>{moviendo=false;box0.classList.remove('mov')});
 // panel
 let SEL=null;
 function abrir(m){if(SEL)SEL.el.classList.remove('sel');SEL=m;m.el.classList.add('sel');const c=ST[m.st][1],i=m.info||{};
  pc.innerHTML='<span class="mp-st" style="--c:'+c+'"><i></i>'+ST[m.st][0]+'</span><h3>'+esc(m.n)+'</h3>'+
   (i.ot?'<div class="mp-k">Trabajo</div><div class="mp-job"><b>OT '+esc(i.ot)+'</b>'+(i.cli?' · '+esc(i.cli):'')+(i.desc?'<p>'+esc(i.desc)+'</p>':'')+(i.ent?'<p>Entrega: '+esc(i.ent)+'</p>':'')+'</div>':
    '<p class="mp-d">'+(m.t==='nave'?'Las máquinas de Proforma se agregarán en cuanto tengamos sus fotos o video.':m.pad?'Sin trabajo asignado.':'Área de apoyo.')+'</p>')+
   (i.quien?'<div class="mp-k">Quién</div><div>'+esc(i.quien)+'</div>':'')+
   (m.pad&&!i.ot?'<p class="mp-d" style="margin-top:14px">Cuando se asignen las OT a cada máquina, aquí aparecerá el trabajo, quién lo hace y su fecha de entrega.</p>':'');
  pn.classList.add('on')}
 box0.querySelector('.mp-x').onclick=()=>{pn.classList.remove('on');if(SEL)SEL.el.classList.remove('sel');SEL=null};
 const rc=new THREE.Raycaster(),mp=new THREE.Vector2();let down=null;
 cv.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
 cv.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;const r=cv.getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(mp,C);
  const h=rc.intersectObjects(items.map(m=>m.hit))[0];if(h)abrir(h.object.userData.m)});
 // vistas y movimiento
 let anim=null;
 function pos(t){const a=cv.clientWidth/Math.max(1,cv.clientHeight),v=VIS[VI],k=(a<1?Math.min(1.7,1/a*.78):(a>1.25?.78:1))*(a<1&&VI==='todo'?1.35:v.s);return t==='top'?[v.cx,(a<1?78:92)*Math.max(1,k*.85),v.cz+.01]:[v.cx+v.ox*k*.8,48*k,v.cz+D/2+44*k]}
 function centro(){return new THREE.Vector3(VIS[VI].cx,0,VIS[VI].cz)}
 let VT='3d';
 function ir(to,tg){const fp=C.position.clone(),ft=O.target.clone(),t0=performance.now();anim=n=>{const k=Math.min(1,(n-t0)/600),e=k<.5?2*k*k:1-(-2*k+2)**2/2;C.position.lerpVectors(fp,to,e);O.target.lerpVectors(ft,tg,e);if(k>=1)anim=null}}
 box0.querySelector('[data-g=v]').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b));VT=b.dataset.v;ir(new THREE.Vector3(...pos(VT)),centro())};
 box0.querySelector('[data-g=n]').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b));VI=b.dataset.n2;ir(new THREE.Vector3(...pos(VT)),centro())};
 box0.querySelector('[data-k=nom]').onclick=e=>{nombres=!nombres;e.currentTarget.classList.toggle('on',nombres)};
 function mover(dx,dz){const f=new THREE.Vector3();C.getWorldDirection(f);f.y=0;f.normalize();const r=new THREE.Vector3(-f.z,0,f.x);const d=f.multiplyScalar(dz).add(r.multiplyScalar(dx));const s=C.position.distanceTo(O.target)*.12;d.multiplyScalar(s);
  ir(C.position.clone().add(d),O.target.clone().add(d))}
 function girar(a){const off=C.position.clone().sub(O.target);off.applyAxisAngle(new THREE.Vector3(0,1,0),a);ir(O.target.clone().add(off),O.target.clone())}
 function zoom(f){const off=C.position.clone().sub(O.target).multiplyScalar(f);if(off.length()<O.minDistance||off.length()>O.maxDistance)return;ir(O.target.clone().add(off),O.target.clone())}
 box0.querySelector('.mp-nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;({up:()=>mover(0,1),dn:()=>mover(0,-1),lf:()=>mover(-1,0),rt:()=>mover(1,0),rl:()=>girar(.35),rr:()=>girar(-.35),zin:()=>zoom(.75),zout:()=>zoom(1.3),home:()=>ir(new THREE.Vector3(...pos(VT)),centro())})[b.dataset.n]()};
 cv.tabIndex=0;cv.addEventListener('keydown',e=>{const k={ArrowUp:()=>mover(0,1),ArrowDown:()=>mover(0,-1),ArrowLeft:()=>mover(-1,0),ArrowRight:()=>mover(1,0)}[e.key];if(k){e.preventDefault();k()}});
 // tamaño
 function size(){const w=box0.clientWidth,h=box0.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.fov=w<700?55:40;C.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(box0);size();C.position.set(...pos('3d'));
 // bucle (se detiene solo al salir de la pestaña)
 let raf=0,vivo=true;
 function frame(n){if(!vivo)return;if(!box0.isConnected){destroy();return}raf=requestAnimationFrame(frame);if(document.hidden)return;
  if(anim)anim(n);O.update();ANIM.forEach(fn=>fn(n));gv.position.z=40+Math.sin(n/7000)*28;gan.position.z=19.6+Math.sin(n/4000)*5.2;
  items.forEach(m=>{if(m.st==='termina'&&m.pad)m.pad.material.opacity=.18+.16*(1+Math.sin(n/260))});
  R.render(S,C);if(!moviendo)etiquetas()}
 function destroy(){vivo=false;cancelAnimationFrame(raf);ro.disconnect();O.dispose();R.dispose();S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});if(actual&&actual.box0===box0)actual=null}
 raf=requestAnimationFrame(frame);
 actual={box0,destroy,ver:(p,t)=>{C.position.set(...p);O.target.set(...t);O.update()},abrir:id=>abrir(items.find(m=>m.id===id)),vista:t=>{C.position.set(...pos(t));O.target.copy(centro())},frame:()=>{O.update();R.render(S,C);etiquetas()}};
 return actual;
}
window.MAPA={render,maquinas:()=>M.map(m=>({id:m.id,nombre:m.n,corto:m.sn,tipo:m.t}))};
window.dispatchEvent(new Event('mapa-listo'));
