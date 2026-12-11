/* Mapa 3D de la planta de Oleohidráulica (intranet · Ingeniería)
   Verde = sin trabajo · Rojo = con trabajo · Amarillo = por terminar.
   Las máquinas y áreas se definen en M; el estado vendrá de las OT asignadas. */
import * as THREE from './three/three.module.min.js';
import {OrbitControls} from './three/OrbitControls.js';
const ST={libre:['Sin trabajo','#22C55E'],ocupada:['Con trabajo','#EF4444'],termina:['Por terminar','#EAB308']};
const SIN=['almacen','caseta','oficina','edificio','cuarto','jaula','compresor'];
const M=[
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
const W=36,D=56;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let actual=null;
if(!document.getElementById('mp-css')){const st=document.createElement('style');st.id='mp-css';st.textContent='.mp{position:relative;height:calc(100vh - 230px);min-height:460px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#0E1014}.mp canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none}.mp-lb{position:absolute;inset:0;pointer-events:none;overflow:hidden}.mp-l{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;font-size:.68rem;font-weight:600;color:#E5E7EB;background:rgba(14,16,20,.6);border-left:3px solid var(--c);border-radius:6px;padding:2px 7px;pointer-events:none;transition:opacity .15s}.mp-l.gris{border-left-color:#6B7280;color:#B4BAC4}.mp-l.sel{background:rgba(14,16,20,.92);outline:1px solid var(--c);font-size:.75rem}.mp.mov .mp-l{opacity:0}.mp-top{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;pointer-events:none}.mp-top>*{pointer-events:auto}.mp-seg{display:inline-flex;background:rgba(23,26,32,.9);border:1px solid var(--line);border-radius:10px;padding:3px}.mp-seg button,.mp-b{border:0;background:none;color:var(--tx2);font:inherit;font-weight:600;font-size:.8rem;padding:7px 11px;border-radius:8px;min-height:34px;cursor:pointer}.mp-b{background:rgba(23,26,32,.9);border:1px solid var(--line)}.mp-seg button.on,.mp-b.on{background:var(--or);color:#111}.mp-leg{display:flex;gap:10px;flex-wrap:wrap;font-size:.72rem;color:var(--tx2);background:rgba(23,26,32,.85);padding:7px 10px;border-radius:10px;pointer-events:none}.mp-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px}.mp-sum{position:absolute;left:10px;bottom:10px;display:flex;gap:10px;flex-wrap:wrap;max-width:calc(100% - 200px);font-size:.75rem;color:var(--tx2);background:rgba(23,26,32,.85);padding:6px 10px;border-radius:10px;pointer-events:none}.mp-sum b{font-size:1rem}.mp-nav{position:absolute;right:10px;bottom:10px;display:grid;grid-template-columns:repeat(4,38px);gap:6px}.mp-nav button{width:38px;height:38px;border-radius:10px;border:1px solid var(--line2);background:rgba(23,26,32,.92);color:var(--tx);font-size:1rem;cursor:pointer;padding:0}.mp-nav button:active{background:var(--or);color:#111}.mp-pad{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,38px);grid-template-areas:". u ." "l h r" ". d .";gap:6px;justify-content:center}.mp-pad [data-n=up]{grid-area:u}.mp-pad [data-n=lf]{grid-area:l}.mp-pad [data-n=home]{grid-area:h}.mp-pad [data-n=rt]{grid-area:r}.mp-pad [data-n=dn]{grid-area:d}.mp-pn{position:absolute;top:58px;right:10px;width:min(320px,calc(100% - 20px));max-height:calc(100% - 68px);overflow:auto;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;transform:translateX(115%);transition:transform .22s;z-index:2}.mp-pn.on{transform:none}.mp-pn h3{margin:10px 0 6px;font-size:1.1rem;padding-right:30px}.mp-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:9px;border:1px solid var(--line);background:var(--card2);color:var(--tx);cursor:pointer}.mp-st{display:inline-flex;gap:6px;align-items:center;font-size:.78rem;font-weight:600;background:var(--card2);padding:3px 9px;border-radius:999px}.mp-st i{width:8px;height:8px;border-radius:50%;background:var(--c)}.mp-k{color:var(--tx3);font-size:.72rem;font-weight:700;text-transform:uppercase;margin:12px 0 4px}.mp-d{color:var(--tx2);font-size:.85rem}.mp-job{background:var(--card2);border-radius:10px;padding:10px}.mp-job p{margin:4px 0 0;color:var(--tx2);font-size:.85rem}@media(max-width:700px){.mp{height:calc(100vh - 190px);min-height:420px}.mp-leg{display:none}.mp-sum{max-width:calc(100% - 150px);font-size:.7rem}.mp-nav{grid-template-columns:repeat(4,32px);gap:5px}.mp-nav button{width:32px;height:32px}.mp-pad{grid-template-columns:repeat(3,32px)}.mp-pn{top:auto;bottom:0;right:0;left:0;width:auto;max-height:58%;border-radius:14px 14px 0 0;transform:translateY(110%)}}';document.head.appendChild(st)}
function render(cont,opts){
 if(actual)actual.destroy();
 opts=opts||{};
 cont.innerHTML='<div class="mp"><canvas></canvas><div class="mp-lb"></div>'+
  '<div class="mp-top"><div class="mp-seg" data-g="v"><button class="on" data-v="3d">3D</button><button data-v="top">Planta</button></div>'+
  '<button class="mp-b on" data-k="nom">Nombres</button>'+
  '<div class="mp-leg"><span><i style="background:#22C55E"></i>Sin trabajo</span><span><i style="background:#EF4444"></i>Con trabajo</span><span><i style="background:#EAB308"></i>Por terminar</span></div></div>'+
  '<div class="mp-sum"></div>'+
  '<div class="mp-nav"><button data-n="zin" aria-label="Acercar">+</button><button data-n="zout" aria-label="Alejar">−</button><button data-n="rl" aria-label="Girar izquierda">⟲</button><button data-n="rr" aria-label="Girar derecha">⟳</button>'+
  '<div class="mp-pad"><button data-n="up" aria-label="Adelante">▲</button><button data-n="lf" aria-label="Izquierda">◀</button><button data-n="home" aria-label="Centrar">⌂</button><button data-n="rt" aria-label="Derecha">▶</button><button data-n="dn" aria-label="Atrás">▼</button></div></div>'+
  '<aside class="mp-pn"><button class="mp-x" aria-label="Cerrar">✕</button><div class="mp-pc"></div></aside></div>';
 const box0=cont.querySelector('.mp'),cv=box0.querySelector('canvas'),L=box0.querySelector('.mp-lb'),pn=box0.querySelector('.mp-pn'),pc=box0.querySelector('.mp-pc');
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=THREE.SRGBColorSpace;
 const S=new THREE.Scene();S.background=new THREE.Color('#0E1014');S.fog=new THREE.Fog('#0E1014',110,220);
 const C=new THREE.PerspectiveCamera(40,1,.5,400);
 const O=new OrbitControls(C,cv);O.enableDamping=true;O.maxPolarAngle=Math.PI*.48;O.minDistance=6;O.maxDistance=150;O.target.set(W/2,0,D/2);O.screenSpacePanning=false;
 O.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};O.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.PAN};
 S.add(new THREE.HemisphereLight('#dfe7ff','#3a3226',1.15));const sun=new THREE.DirectionalLight('#fff',1.6);sun.position.set(-20,40,-10);S.add(sun);const fill=new THREE.DirectionalLight('#ffd9b0',.5);fill.position.set(40,25,70);S.add(fill);
 const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7,metalness:.15});
 const box=(w,h,d,c,x,y,z,p=S)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='string'?mat(c):c);m.position.set(x,y,z);p.add(m);return m};
 const cyl=(r,h,c,x,y,z,ax,p=S)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),mat(c));m.position.set(x,y,z);if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;p.add(m);return m};
 // nave
 box(W+2,.2,D+2,'#5b5f66',W/2,-.1,D/2);
 const yl=(x1,z1,x2,z2)=>{const l=Math.hypot(x2-x1,z2-z1);box(x2===x1?.14:l,.02,z2===z1?.14:l,'#E0B21B',(x1+x2)/2,.02,(z1+z2)/2)};
 yl(8.4,4.2,29.5,4.2);yl(10.9,6.6,29.5,6.6);yl(8.4,4.2,8.4,D);yl(10.9,6.6,10.9,D);
 const wm=mat('#8d939b');wm.transparent=true;wm.opacity=.55;
 box(W+.4,1.6,.25,wm,W/2,.8,0);box(W+.4,1.6,.25,wm,W/2,.8,D);box(.25,1.6,D,wm,0,.8,D/2);box(.25,1.6,D,wm,W,.8,D/2);
 box(13,.08,.5,'#FF7900',W-7.5,.05,-.3);
 for(let z=0;z<=D;z+=8){[0,W].forEach(x=>box(.3,5,.3,'#6e747c',x,2.5,z))}
 [0.45,7.75].forEach(x=>box(.18,.04,15,'#30333a',x,.03,19.6));
 const gan=new THREE.Group();S.add(gan);
 [0.45,7.75].forEach(x=>{box(.4,5.2,.4,'#F2A900',x,2.6,-1.3,gan);box(.4,5.2,.4,'#F2A900',x,2.6,1.3,gan);box(.6,.5,3.2,'#1d1d1d',x,.25,0,gan);box(.62,.3,3.2,'#F2A900',x,.55,0,gan)});
 box(7.9,.6,.5,'#F2A900',4.1,5.2,-.9,gan);box(7.9,.6,.5,'#F2A900',4.1,5.2,.9,gan);box(1.2,.7,2,'#555',4.1,4.6,0,gan);gan.position.z=19;
 const jib=(x,z,r)=>{cyl(.18,5.5,'#F2A900',x,2.75,z);const a=box(4.5,.3,.3,'#F2A900',x+2.25*Math.cos(r),5.2,z+2.25*Math.sin(r));a.rotation.y=-r};
 [[0.5,8.4,0],[0.5,31,0],[0.5,40.5,0],[0.5,50.5,0],[35.5,16.6,Math.PI],[35.5,26,Math.PI],[35.5,36,Math.PI],[30.6,28,Math.PI],[28.1,34.4,Math.PI],[33.4,45.8,Math.PI],[21.4,55.5,-Math.PI/2],[30.8,55.5,-Math.PI/2]].forEach(j=>jib(...j));
 const VERDE='#6F9A84',VERDEO='#4E7563',BLANCO='#E7E9EC',GRIS='#9AA0A8';
 const spin=[];
 function torno(g,w,d){const L=Math.max(w,d),al=d>w;const q=new THREE.Group();g.add(q);if(!al)q.rotation.y=Math.PI/2;
  box(1.2,.9,L,VERDEO,0,.45,0,q);box(1.3,.25,L*.98,VERDE,0,1.0,0,q);box(1.5,1.4,1.4,VERDE,0,1.5,-L/2+.8,q);
  const ch=cyl(.45,.3,'#c9cdd2',0,1.45,-L/2+1.65,'z',q);spin.push(ch);box(.7,.6,.8,VERDE,0,1.35,L/2-.6,q);box(.5,.35,.5,GRIS,.1,1.3,0,q);
  cyl(.08,L-2.6,'#c9cdd2',0,1.45,.1,'z',q)}
 function tornocnc(g,w,d){box(w*.9,2,d*.75,BLANCO,0,1,0,g);box(w*.5,1.1,.05,'#7fb2d9',-.2,1.25,d*.375+.03,g);box(.8,1.4,.4,'#2b2f36',w*.42,1.3,d*.36,g);box(w*.9,.2,d*.75,'#c8ccd1',0,2.1,0,g)}
 function cnc(g,w,d){box(w*.85,2.6,d*.7,'#D9DCE0',0,1.3,0,g);box(w*.5,1.3,.05,'#7fb2d9',0,1.4,d*.35+.03,g);box(w*.85,.4,d*.7,'#3a3e45',0,2.8,0,g);box(1,1.6,.5,'#2b2f36',w*.4,1.4,d*.35,g)}
 function fresadora(g,w,d){box(1.6,2.6,1.4,VERDE,0,1.3,-d*.25,g);box(w*.85,.3,1.2,GRIS,0,1.1,d*.05,g);box(1.2,.8,1,VERDEO,0,.5,d*.05,g);box(1.1,.6,1.6,VERDE,0,2.4,d*.05,g)}
 function mandriladora(g,w,d){box(1.8,3.6,1.6,VERDE,-w*.3,1.8,0,g);box(w*.9,.4,d*.6,VERDEO,.3,.2,0,g);box(2.4,.4,2.4,GRIS,.6,.6,0,g);box(1.4,.9,1.2,VERDE,-w*.3+1.1,2.2,0,g);cyl(.18,1.2,'#c9cdd2',-w*.3+1.9,2.2,0,'x',g)}
 function honeadora(g,w,d){box(w*.8,.8,d*.95,VERDEO,0,.4,0,g);box(w*.6,.3,d*.9,GRIS,0,.95,0,g);box(w*.9,1.6,1.2,VERDE,0,1.1,-d*.42,g)}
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
 const F={edificio,cuarto,maq1,taladro,ejes,jaula,compresor,sierra,torno,tornocnc,cnc,fresadora,mandriladora,honeadora,soldadura,armado,armadoeq,almacen,caseta,oficina};
 // construir
 const items=[];
 M.forEach(m0=>{const m=Object.assign({},m0);const est=(opts.estado&&opts.estado[m.id])||{st:'libre'};m.st=est.st;m.info=est;
  const g=new THREE.Group();g.position.set(m.x+m.w/2,0,m.z+m.d/2);S.add(g);const col=ST[m.st][1];
  if(!SIN.includes(m.t)){const pad=new THREE.Mesh(new THREE.PlaneGeometry(m.w,m.d),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.24}));pad.rotation.x=-Math.PI/2;pad.position.y=.03;g.add(pad);
   const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(m.w,.01,m.d)),new THREE.LineBasicMaterial({color:col}));e.position.y=.04;g.add(e);m.pad=pad}
  F[m.t](g,m.w,m.d,m.prensa);
  const hit=new THREE.Mesh(new THREE.BoxGeometry(m.w,3,m.d),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=m.t==='oficina'?4.6:1.5;hit.userData.m=m;g.add(hit);m.hit=hit;
  const el=document.createElement('div');el.className='mp-l'+(SIN.includes(m.t)?' gris':'');el.style.setProperty('--c',col);el.textContent=m.sn;L.appendChild(el);m.el=el;
  const hgt={oficina:6.2,caseta:3.2,almacen:2.2,armadoeq:4.4,mandriladora:4,cnc:3.4,cuarto:1.4,maq1:2.2,taladro:2.6,edificio:5.6,jaula:2.8,compresor:2.2,sierra:1.6,ejes:1.6}[m.t]||2.8;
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
    '<p class="mp-d">'+(m.pad?'Sin trabajo asignado.':'Área de apoyo.')+'</p>')+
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
 function pos(t){const a=cv.clientWidth/Math.max(1,cv.clientHeight),k=a<1?Math.min(1.7,1/a*.78):(a>1.25?.78:1);return t==='top'?[W/2,(a<1?78:92)*Math.max(1,k*.85),D/2+.01]:[W/2+24*k*.8,48*k,D+44*k]}
 function ir(to,tg){const fp=C.position.clone(),ft=O.target.clone(),t0=performance.now();anim=n=>{const k=Math.min(1,(n-t0)/600),e=k<.5?2*k*k:1-(-2*k+2)**2/2;C.position.lerpVectors(fp,to,e);O.target.lerpVectors(ft,tg,e);if(k>=1)anim=null}}
 box0.querySelector('[data-g=v]').onclick=e=>{const b=e.target.closest('button');if(!b)return;[...b.parentNode.children].forEach(x=>x.classList.toggle('on',x===b));ir(new THREE.Vector3(...pos(b.dataset.v)),new THREE.Vector3(W/2,0,D/2))};
 box0.querySelector('[data-k=nom]').onclick=e=>{nombres=!nombres;e.currentTarget.classList.toggle('on',nombres)};
 function mover(dx,dz){const f=new THREE.Vector3();C.getWorldDirection(f);f.y=0;f.normalize();const r=new THREE.Vector3(-f.z,0,f.x);const d=f.multiplyScalar(dz).add(r.multiplyScalar(dx));const s=C.position.distanceTo(O.target)*.12;d.multiplyScalar(s);
  ir(C.position.clone().add(d),O.target.clone().add(d))}
 function girar(a){const off=C.position.clone().sub(O.target);off.applyAxisAngle(new THREE.Vector3(0,1,0),a);ir(O.target.clone().add(off),O.target.clone())}
 function zoom(f){const off=C.position.clone().sub(O.target).multiplyScalar(f);if(off.length()<O.minDistance||off.length()>O.maxDistance)return;ir(O.target.clone().add(off),O.target.clone())}
 box0.querySelector('.mp-nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;({up:()=>mover(0,1),dn:()=>mover(0,-1),lf:()=>mover(-1,0),rt:()=>mover(1,0),rl:()=>girar(.35),rr:()=>girar(-.35),zin:()=>zoom(.75),zout:()=>zoom(1.3),home:()=>ir(new THREE.Vector3(...pos('3d')),new THREE.Vector3(W/2,0,D/2))})[b.dataset.n]()};
 cv.tabIndex=0;cv.addEventListener('keydown',e=>{const k={ArrowUp:()=>mover(0,1),ArrowDown:()=>mover(0,-1),ArrowLeft:()=>mover(-1,0),ArrowRight:()=>mover(1,0)}[e.key];if(k){e.preventDefault();k()}});
 // tamaño
 function size(){const w=box0.clientWidth,h=box0.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.fov=w<700?55:40;C.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(box0);size();C.position.set(...pos('3d'));
 // bucle (se detiene solo al salir de la pestaña)
 let raf=0,vivo=true;
 function frame(n){if(!vivo)return;if(!box0.isConnected){destroy();return}raf=requestAnimationFrame(frame);if(document.hidden)return;
  if(anim)anim(n);O.update();spin.forEach(s=>s.rotation.y+=.08);gan.position.z=19.6+Math.sin(n/4000)*5.2;
  items.forEach(m=>{if(m.st==='termina'&&m.pad)m.pad.material.opacity=.18+.16*(1+Math.sin(n/260))});
  R.render(S,C);if(!moviendo)etiquetas()}
 function destroy(){vivo=false;cancelAnimationFrame(raf);ro.disconnect();O.dispose();R.dispose();S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});if(actual&&actual.box0===box0)actual=null}
 raf=requestAnimationFrame(frame);
 actual={box0,destroy,abrir:id=>abrir(items.find(m=>m.id===id)),vista:t=>{C.position.set(...pos(t));O.target.set(W/2,0,D/2)},frame:()=>{O.update();R.render(S,C);etiquetas()}};
 return actual;
}
window.MAPA={render,maquinas:()=>M.map(m=>({id:m.id,nombre:m.n,corto:m.sn,tipo:m.t}))};
window.dispatchEvent(new Event('mapa-listo'));
