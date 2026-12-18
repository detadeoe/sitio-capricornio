/* Mapa 3D de la planta de Oleohidráulica (intranet · Ingeniería)
   Verde = con trabajo · Rojo = sin trabajo · Amarillo = por terminar.
   Las máquinas y áreas se definen en M; el estado vendrá de las OT asignadas. */
import * as THREE from './three/three.module.min.js';
import {OrbitControls} from './three/OrbitControls.js';
const ST={libre:['Sin trabajo','#EF4444'],ocupada:['Con trabajo','#22C55E'],termina:['Por terminar','#EAB308']};
const SIN=['nave','ofip','rack','bancos','escalera','almacen','caseta','oficina','edificio','cuarto','jaula','compresor','estac'];
const W=36,D=56,PW=44,PD=110,PX=W+1; // nave Proforma: entrando por la caseta queda a la izquierda de Oleohidráulica (medidas aproximadas)
const VIS={todo:{cx:(PX+PW)/2,cz:PD/2,s:2.5,ox:6},oleo:{cx:W/2,cz:(D+18)/2,s:1.15,ox:24},prof:{cx:PX+PW/2,cz:PD/2,s:2.6,ox:10}};let VI='todo';
const M=[
 {id:'parm',sn:'Área de armado',n:'Área de armado (enfrente de la caseta)',t:'armadop',x:PX+2,z:1,w:14,d:18},
 {id:'ptor',rot:1,sn:'Torno largo',n:'Torno largo',t:'tornog',x:PX+2,z:22,w:3.8,d:28},
 {id:'pfre',sn:'Fresadora Titán',n:'Fresadora / mandrinadora Titán · mesa para ~35 t',t:'fresatitan',x:PX+6.3,z:29,w:9.4,d:11},
 {id:'pdor',sn:'Torno Dortmund',n:'Torno Dortmund (Deutschland) · plato de 5 m de diámetro',t:'tornodort',x:PX+3,z:51,w:12,d:16},
 {id:'pcor',sn:'Pantógrafo negro',n:'Pantógrafo CNC de plasma / oxicorte · un cabezal (negro)',t:'mesacorte',x:PX+2,z:67,w:9,d:12},
 {id:'prol',sn:'Roladora Stölting',n:'Roladora Stölting de 4 rodillos · 1" de capacidad (verde)',t:'roladora',x:PX+2.5,z:80,w:9,d:5},
 {id:'pdob3',sn:'Dobladora 3',n:'Dobladora 3 · SACMA (verde) · un tercio del tamaño de la 1',t:'dobladora',c:'#4f8a5e',s:.5,x:PX+3.5,z:85.5,w:2.6,d:4.2},
 {id:'pdob',sn:'Dobladora 1',n:'Dobladora 1 (azul, la más grande)',t:'dobladora',s:1.15,x:PX+2.5,z:90.5,w:4.4,d:11.2},
 {id:'pdob2',sn:'Dobladora 2',n:'Dobladora 2 (crema y verde) · un tercio del tamaño de la 1',t:'dobladora',c:'#d9cfae',s:.5,x:PX+9.4,z:95.5,w:2.6,d:4.2},
 {id:'prolc',sn:'Roladora chica',n:'Roladora chica manual de 3 rodillos con rodillos para perfil (amarilla)',t:'roladorach',x:PX+8.2,z:89.6,w:4.6,d:2.4},
 {id:'pflow',sn:'Chorro de agua Flow',n:'Corte por chorro de agua a alta presión (Flow)',t:'corteagua',x:PX+2,z:102,w:11,d:7.5},
 {id:'ppin',sn:'Área de pintura',n:'Área de pintura',t:'pintura',x:PX+30,z:1,w:13,d:12},
 {id:'pm5',sn:'Área de producción 5',n:'Área de producción 5 · mesa de trabajo · responsable por asignar',t:'mesa',x:PX+30,z:15.5,w:12,d:8},
 {id:'pm4',sn:'Área de producción 4',n:'Área de producción 4 · mesa de trabajo · responsable por asignar',t:'mesa',x:PX+30,z:27,w:12,d:8},
 {id:'parc',sn:'Arco sumergido',n:'Soldadura por arco sumergido · recubrimiento de ruedas y rodillos (Lincoln, fundente Stoody)',t:'arcosum',x:PX+30,z:38.5,w:12,d:10},
 {id:'pm3',sn:'Área de producción 3',n:'Área de producción 3 · mesa de trabajo · responsable por asignar',t:'mesa',x:PX+30,z:52,w:12,d:8},
 {id:'pm2',sn:'Área de producción 2',n:'Área de producción 2 · mesa de trabajo · responsable por asignar',t:'mesa',x:PX+30,z:72,w:12,d:8},
 {id:'pm1',sn:'Área de producción 1',n:'Área de producción 1 · mesa de trabajo · responsable por asignar',t:'mesa',x:PX+30,z:81.5,w:12,d:8.5},
 {id:'pkoi',sn:'Pantógrafo rojo',n:'Pantógrafo CNC Koike · doble cabezal (2 oxicorte y 1 plasma, 12" de corte)',t:'mesacorte',x:PX+30,z:91,w:11,d:16,roja:1},
 {id:'alm',sn:'Almacén barra y tubo',n:'Almacén barra y tubo · material de recuperación',t:'almacen',x:0.6,z:0.6,w:13.4,d:3.4},
 {id:'sol',sn:'Soldadura',n:'Área de soldadura',t:'soldadura',x:0.6,z:4.6,w:6.6,d:7.6},
 {id:'cmh',sn:'Haas VF-3YT',n:'Centro de maquinado Haas VF-3YT · Área de maquinado 5 CNC',t:'cnc',x:0.9,z:13,w:5.6,d:6},
 {id:'tcnc',sn:'Torno CNC',n:'Torno CNC Microcut · Área de maquinado 5 CNC',t:'tornocnc',x:0.9,z:19.8,w:5.4,d:6},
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
 {id:'aeje',sn:'Armado de ejes',n:'Armado de ejes',t:'ejes',x:18,z:33,w:5.2,d:7},
 {id:'herc',sn:'Almacén Hércules',n:'Almacén Refaccionaria Hércules (resguardo)',t:'jaula',x:32.4,z:40.6,w:3.4,d:3.4},
 {id:'m1f1',sn:'Maquinado 1 · Fresadora 1',n:'Área de maquinado 1 · fresadora vertical 1',t:'fresadora',x:2,z:58,w:3,d:3},
 {id:'m1f2',sn:'Maquinado 1 · Fresadora 2',n:'Área de maquinado 1 · fresadora vertical 2',t:'fresadora',x:6,z:58,w:3,d:3},
 {id:'m1f3',sn:'Maquinado 1 · Fresadora 3',n:'Área de maquinado 1 · fresadora vertical 3',t:'fresadora',x:10,z:58,w:3,d:3},
 {id:'m1t1',sn:'Maquinado 1 · Torno 1',n:'Área de maquinado 1 · torno chico 1',t:'torno',s:.72,x:2.2,z:63.5,w:1.6,d:4.6},
 {id:'m1t2',sn:'Maquinado 1 · Torno 2',n:'Área de maquinado 1 · torno chico 2',t:'torno',s:.72,x:6.2,z:63.5,w:1.6,d:4.6},
 {id:'m1t3',sn:'Maquinado 1 · Torno 3',n:'Área de maquinado 1 · torno chico 3',t:'torno',s:.72,x:10.2,z:63.5,w:1.6,d:4.6},
 {id:'tal',sn:'Taladro radial',n:'Taladro radial 50/1000 · Área de maquinado 1',t:'taladro',x:14,z:58.5,w:3.4,d:2.6},
 {id:'ains',sn:'Almacén de insumos',n:'Almacén de insumos y consumibles',t:'cuarto',x:20,z:57,w:6.5,d:6},
 {id:'aher',sn:'Herramientas y refacciones',n:'Almacén de herramientas y refacciones',t:'cuarto',x:27,z:57,w:8.4,d:6},
 {id:'ctl',sn:'Control de taller',n:'Control de taller',t:'cuarto',x:20,z:64,w:6.5,d:5},
 {id:'ban',sn:'Baños',n:'Baños',t:'cuarto',x:27,z:64,w:8.4,d:5},
 {id:'comp',sn:'Compresores',n:'Compresores',t:'compresor',x:11.6,z:43.6,w:1.8,d:2.6},
];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let actual=null;
if(!document.getElementById('mp-css')){const st=document.createElement('style');st.id='mp-css';st.textContent='.mp{position:relative;height:calc(100vh - 230px);min-height:460px;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:#0E1014}.mp canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none}.mp-lb{position:absolute;inset:0;pointer-events:none;overflow:hidden}.mp-l{position:absolute;transform:translate(-50%,-100%);white-space:nowrap;font-size:.68rem;font-weight:600;color:#E5E7EB;background:rgba(14,16,20,.6);border-left:3px solid var(--c);border-radius:6px;padding:2px 7px;pointer-events:none;transition:opacity .15s}.mp-l.gris{border-left-color:#6B7280;color:#B4BAC4}.mp-l.sel{background:rgba(14,16,20,.92);outline:1px solid var(--c);font-size:.75rem}.mp.mov .mp-l{opacity:0}.mp-top{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;pointer-events:none}.mp-top>*{pointer-events:auto}.mp-seg{display:inline-flex;background:rgba(23,26,32,.9);border:1px solid var(--line);border-radius:10px;padding:3px}.mp-seg button,.mp-b{border:0;background:none;color:var(--tx2);font:inherit;font-weight:600;font-size:.8rem;padding:7px 11px;border-radius:8px;min-height:34px;cursor:pointer}.mp-b{background:rgba(23,26,32,.9);border:1px solid var(--line)}.mp-seg button.on,.mp-b.on{background:var(--or);color:#111}.mp-leg{display:flex;gap:10px;flex-wrap:wrap;font-size:.72rem;color:var(--tx2);background:rgba(23,26,32,.85);padding:7px 10px;border-radius:10px;pointer-events:none}.mp-leg i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:4px}.mp-sum{position:absolute;left:10px;bottom:10px;display:flex;gap:10px;flex-wrap:wrap;max-width:calc(100% - 200px);font-size:.75rem;color:var(--tx2);background:rgba(23,26,32,.85);padding:6px 10px;border-radius:10px;pointer-events:none}.mp-sum b{font-size:1rem}.mp-nav{position:absolute;right:10px;bottom:10px;display:grid;grid-template-columns:repeat(4,38px);gap:6px}.mp-nav button{width:38px;height:38px;border-radius:10px;border:1px solid var(--line2);background:rgba(23,26,32,.92);color:var(--tx);font-size:1rem;cursor:pointer;padding:0}.mp-nav button:active{background:var(--or);color:#111}.mp-pad{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,38px);grid-template-areas:". u ." "l h r" ". d .";gap:6px;justify-content:center}.mp-pad [data-n=up]{grid-area:u}.mp-pad [data-n=lf]{grid-area:l}.mp-pad [data-n=home]{grid-area:h}.mp-pad [data-n=rt]{grid-area:r}.mp-pad [data-n=dn]{grid-area:d}.mp-pn{position:absolute;top:58px;right:10px;width:min(236px,calc(100% - 20px));max-height:calc(100% - 200px);overflow:auto;background:color-mix(in srgb,var(--card) 88%,transparent);backdrop-filter:blur(6px);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:.84rem;transform:translateX(115%);transition:transform .22s;z-index:2}.mp-pn.on{transform:none}.mp-cl{display:block;width:100%;margin-top:8px;padding:6px;border-radius:8px;font-size:13px!important;border:1px solid var(--line2);background:var(--card2);color:var(--tx);font-weight:700;font-size:15px;cursor:pointer}.mp-x{min-width:40px;min-height:40px}.mp-pn h3{margin:6px 0 2px;font-size:.92rem;line-height:1.25;padding-right:26px}.mp-x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:9px;border:1px solid var(--line);background:var(--card2);color:var(--tx);cursor:pointer}.mp-st{display:inline-flex;gap:6px;align-items:center;font-size:.78rem;font-weight:600;background:var(--card2);padding:3px 9px;border-radius:999px}.mp-st i{width:8px;height:8px;border-radius:50%;background:var(--c)}.mp-k{color:var(--tx3);font-size:.66rem;font-weight:700;text-transform:uppercase;margin:7px 0 2px}.mp-d{color:var(--tx2);font-size:.85rem}.mp-job{background:var(--card2);border-radius:8px;padding:6px 8px}.mp-job p{margin:2px 0 0;color:var(--tx2);font-size:.85rem}@media(max-width:700px){.mp{height:calc(100vh - 190px);min-height:420px}.mp-leg{display:none}.mp-sum{max-width:calc(100% - 150px);font-size:.7rem}.mp-nav{grid-template-columns:repeat(4,32px);gap:5px}.mp-nav button{width:32px;height:32px}.mp-pad{grid-template-columns:repeat(3,32px)}.mp-pn{top:auto;bottom:0;right:0;left:0;width:auto;max-height:32%;border-radius:12px 12px 0 0;transform:translateY(110%)}}';document.head.appendChild(st)}
function render(cont,opts){
 if(actual)actual.destroy();
 opts=opts||{};VI='todo';
 cont.innerHTML='<div class="mp"><canvas></canvas><div class="mp-lb"></div>'+
  '<div class="mp-top"><div class="mp-seg" data-g="n"><button class="on" data-n2="todo">Todo</button><button data-n2="oleo">Oleohidráulica</button><button data-n2="prof">Proforma</button></div><div class="mp-seg" data-g="v"><button class="on" data-v="3d">3D</button><button data-v="top">Planta</button></div>'+
  '<button class="mp-b on" data-k="nom">Nombres</button>'+
  '<div class="mp-leg"><span><i style="background:#22C55E"></i>Con trabajo</span><span><i style="background:#EF4444"></i>Sin trabajo</span><span><i style="background:#EAB308"></i>Por terminar</span></div></div>'+
  '<div class="mp-sum"></div>'+
  '<div class="mp-nav"><button data-n="zin" aria-label="Acercar">+</button><button data-n="zout" aria-label="Alejar">−</button><button data-n="rl" aria-label="Girar izquierda">⟲</button><button data-n="rr" aria-label="Girar derecha">⟳</button>'+
  '<div class="mp-pad"><button data-n="up" aria-label="Adelante">▲</button><button data-n="lf" aria-label="Izquierda">◀</button><button data-n="home" aria-label="Centrar">⌂</button><button data-n="rt" aria-label="Derecha">▶</button><button data-n="dn" aria-label="Atrás">▼</button></div></div>'+
  '<div class="mp-pn"><button class="mp-x" aria-label="Cerrar">✕</button><div class="mp-pc"></div></div></div>';
 const box0=cont.querySelector('.mp'),cv=box0.querySelector('canvas'),L=box0.querySelector('.mp-lb'),pn=box0.querySelector('.mp-pn'),pc=box0.querySelector('.mp-pc');
 const R=new THREE.WebGLRenderer({canvas:cv,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputColorSpace=THREE.SRGBColorSpace;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.1;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
 const S=new THREE.Scene();S.background=new THREE.Color('#0E1014');S.fog=new THREE.Fog('#0E1014',150,300);
 const C=new THREE.PerspectiveCamera(40,1,.5,400);
 const O=new OrbitControls(C,cv);O.enableDamping=true;O.maxPolarAngle=Math.PI*.48;O.minDistance=2.5;O.maxDistance=260;O.target.set(VIS.todo.cx,0,VIS.todo.cz);O.screenSpacePanning=false;
 O.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN};O.mouseButtons={LEFT:THREE.MOUSE.ROTATE,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.PAN};
 S.add(new THREE.HemisphereLight('#dfe7ff','#3a3226',.75));const sun=new THREE.DirectionalLight('#fff',1.6);{const cx=(PX+PW)/2,cz=PD/2;sun.position.set(cx-35,70,cz-45);sun.target.position.set(cx,0,cz);S.add(sun.target);sun.castShadow=true;const sm=innerWidth<700?1024:2048;sun.shadow.mapSize.set(sm,sm);const sc=sun.shadow.camera;sc.left=-80;sc.right=80;sc.top=80;sc.bottom=-80;sc.near=10;sc.far=220;sun.shadow.bias=-.0004;sun.shadow.normalBias=.04}S.add(sun);const fill=new THREE.DirectionalLight('#ffd9b0',.5);fill.position.set(40,25,70);S.add(fill);
 {const pm=new THREE.PMREMGenerator(R),es=new THREE.Scene();es.background=new THREE.Color('#5d6570');for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(60,4),new THREE.MeshBasicMaterial({color:'#ffffff'}));l.position.set(0,20,-25+i*10);l.rotation.x=Math.PI/2;es.add(l)}const fl=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.MeshBasicMaterial({color:'#3a3d42'}));fl.rotation.x=-Math.PI/2;fl.position.y=-5;es.add(fl);S.environment=pm.fromScene(es,.03).texture;pm.dispose()}
 const piso=(w,d,c)=>{const k=document.createElement('canvas');k.width=k.height=512;const x=k.getContext('2d');x.fillStyle=c;x.fillRect(0,0,512,512);for(let i=0;i<9000;i++){const v=Math.random();x.fillStyle=v<.5?'rgba(0,0,0,'+(Math.random()*.07)+')':'rgba(255,255,255,'+(Math.random()*.05)+')';x.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*3,1+Math.random()*3)}for(let i=0;i<14;i++){x.fillStyle='rgba(20,18,14,'+(.04+Math.random()*.07)+')';x.beginPath();x.ellipse(Math.random()*512,Math.random()*512,10+Math.random()*50,6+Math.random()*30,Math.random()*3,0,7);x.fill()}x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=1.5;x.strokeRect(0,0,512,512);const tx=new THREE.CanvasTexture(k);tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(w/6,d/6);tx.anisotropy=4;return new THREE.MeshStandardMaterial({map:tx,roughness:.88,metalness:.05})};
 const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:.25,envMapIntensity:.6});
 const box=(w,h,d,c,x,y,z,p=S)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='string'?mat(c):c);m.position.set(x,y,z);p.add(m);return m};
 const cyl=(r,h,c,x,y,z,ax,p=S)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,20),(c&&typeof c==='object')?c:mat(c||'#c9ced4'));m.position.set(x,y,z);if(ax==='x')m.rotation.z=Math.PI/2;if(ax==='z')m.rotation.x=Math.PI/2;p.add(m);return m};
 // nave
 box(W+2,.2,D+2,piso(W+2,D+2,'#80838a'),W/2,-.1,D/2);
 const DA=18;box(W+.4,.2,DA,piso(W+.4,DA,'#7f9a88'),W/2,-.09,D+DA/2);   // anexo trasero (piso verde): maquinado 1, almacenes, control y baños
 {const wa=mat('#d9dcdf');wa.transparent=true;wa.opacity=.5;box(.2,2.4,DA,wa,0,1.2,D+DA/2);box(.2,2.4,DA,wa,W,1.2,D+DA/2);box(W,2.4,.2,wa,W/2,1.2,D+DA);
  box(19,.02,.12,'#E0B21B',10.5,.02,D+.6);box(16,1.2,.12,wa,27.5,.6,D+12.6);box(.12,1.2,12,wa,19.2,.6,D+6.5)}

 const yl=(x1,z1,x2,z2)=>{const l=Math.hypot(x2-x1,z2-z1);box(x2===x1?.14:l,.02,z2===z1?.14:l,'#E0B21B',(x1+x2)/2,.02,(z1+z2)/2)};
 yl(8.4,4.2,29.5,4.2);yl(10.9,6.6,29.5,6.6);yl(8.4,4.2,8.4,D);yl(10.9,6.6,10.9,D);
 const wm=mat('#8d939b');wm.transparent=true;wm.opacity=.55;
 box(W+.4,1.6,.25,wm,W/2,.8,0);box(W+.4,1.6,.25,wm,W/2,.8,D);box(.25,1.6,D,wm,0,.8,D/2);box(.25,1.6,D,wm,W,.8,D/2);
 box(13,.08,.5,'#FF7900',W-7.5,.05,-.3);
 box(PW+2,.2,PD+2,piso(PW+2,PD+2,'#7c7f85'),PX+PW/2,-.1,PD/2);box(PW+.4,1.6,.25,wm,PX+PW/2,.8,0);box(PW+.4,1.6,.25,wm,PX+PW/2,.8,PD);box(.25,1.6,PD,wm,PX,.8,PD/2);box(.25,1.6,PD,wm,PX+PW,.8,PD/2);
 const vigaI=(x,z,h)=>{box(.42,h,.05,'#7d848c',x,h/2,z-.2);box(.42,h,.05,'#7d848c',x,h/2,z+.2);box(.05,h,.4,'#6e747c',x,h/2,z);box(.6,.08,.6,'#4a4e55',x,.04,z)};
 for(let z=0;z<=PD;z+=8){[PX,PX+PW].forEach(x=>vigaI(x,z,8))}
 // Proforma: dos líneas de máquinas con sus grúas pórtico y el pasillo peatonal en medio
 [PX+16.4,PX+18.6,PX+26.4,PX+28.6].forEach(x=>box(.16,.02,PD-23,'#E0B21B',x,.02,(21+PD-2)/2));
 [PX+1.2,PX+15.8,PX+29.2,PX+43].forEach(x=>box(.25,.05,PD-4,'#30333a',x,.03,PD/2));   // rieles a piso de los pórticos
 const portico=(x1,x2,z1,z2,f)=>{const g=new THREE.Group();S.add(g);const xm=(x1+x2)/2,sp=x2-x1;
  [x1,x2].forEach((x,ii)=>{const sx=ii?-1:1;[-1,1].forEach(zz=>{const br=box(.25,2.4,.25,'#F2A900',x+sx*.75,6.4,zz*1.5,g);br.rotation.z=sx*.6});
   if(!ii){for(let r=0;r<12;r++)box(.4,.05,.05,'#F2A900',x-.45,.6+r*.55,-1.1,g);[-.25,-.65].forEach(o=>box(.05,6.8,.05,'#F2A900',x+o,3.5,-1.1,g))}
   box(.55,7.5,.55,'#F2A900',x,3.75,-1.5,g);box(.55,7.5,.55,'#F2A900',x,3.75,1.5,g);box(.9,.6,3.8,'#1d1d1d',x,.3,0,g);box(.55,.5,3.4,'#F2A900',x,4,0,g);
   for(let k=0;k<4;k++)box(.62,.5,.1,k%2?'#1d1d1d':'#F2A900',x,.85+k*.5,-1.9,g)});
  box(sp+.4,.9,.6,'#F2A900',xm,7.5,-1,g);box(sp+.4,.9,.6,'#F2A900',xm,7.5,1,g);box(3,.5,.05,'#1d1d1d',xm,7.5,-1.32,g);const c=box(1.6,.9,2.4,'#555',xm,6.8,0,g);
  const gc=cyl(.03,3.5,'#1d1f23',xm,4.6,0,null,g);const hb=new THREE.Group();hb.position.set(xm,2.7,0);g.add(hb);for(let k=0;k<4;k++)box(.62,.14,.36,k%2?'#1d1d1d':'#F2C200',0,k*.14,0,hb);const hk=new THREE.Mesh(new THREE.TorusGeometry(.14,.05,8,14,Math.PI*1.4),mat('#2b2f36'));hk.position.set(0,-.3,0);hb.add(hk);return {g,c,gc,hb,z1,z2,f,xm,sp}};
 const PG=[portico(PX+1.2,PX+15.8,4,40,0),portico(PX+1.2,PX+15.8,36,72,2),portico(PX+1.2,PX+15.8,70,106,4),portico(PX+29.2,PX+43,88,108,6)];
 const PJ=[];

 for(let z=0;z<=D;z+=8){[0,W].forEach(x=>box(.3,5,.3,'#6e747c',x,2.5,z))}
 [0.45,7.75].forEach(x=>box(.18,.04,23,'#30333a',x,.03,15.5));
 const gan=new THREE.Group();S.add(gan);
 [0.45,7.75].forEach(x=>{box(.4,5.2,.4,'#F2A900',x,2.6,-1.3,gan);box(.4,5.2,.4,'#F2A900',x,2.6,1.3,gan);box(.6,.5,3.2,'#1d1d1d',x,.25,0,gan);box(.62,.3,3.2,'#F2A900',x,.55,0,gan)});
 box(7.9,.6,.5,'#F2A900',4.1,5.2,-.9,gan);box(7.9,.6,.5,'#F2A900',4.1,5.2,.9,gan);const ganc=box(1.2,.7,2,'#555',4.1,4.6,0,gan);const ganh=new THREE.Group();ganh.position.set(4.1,2.6,0);gan.add(ganh);cyl(.03,2,'#1d1f23',0,1,0,null,ganh);for(let k=0;k<3;k++)box(.5,.12,.3,k%2?'#1d1d1d':'#F2C200',0,k*.12-.1,0,ganh);gan.position.z=15.5;
 [0.45,7.75].forEach((x,ii)=>{const sx=ii?-1:1;[-1,1].forEach(zz=>{const br=box(.2,1.8,.2,'#F2A900',x+sx*.55,4.4,zz*1.3,gan);br.rotation.z=sx*.6})});for(let r=0;r<9;r++)box(.35,.05,.05,'#F2A900',.45,.6+r*.5,-.95,gan);
 const jib=(x,z,r)=>{cyl(.18,5.5,'#F2A900',x,2.75,z);const a=box(4.5,.3,.3,'#F2A900',x+2.25*Math.cos(r),5.2,z+2.25*Math.sin(r));a.rotation.y=-r};
 [[0.5,31,0],[0.5,40.5,0],[0.5,50.5,0],[35.5,16.6,Math.PI],[35.5,26,Math.PI],[35.5,36,Math.PI],[30.6,28,Math.PI],[28.1,34.4,Math.PI],[33.4,45.8,Math.PI],[21.4,55.5,-Math.PI/2],[30.8,55.5,-Math.PI/2]].forEach(j=>jib(...j));
 [[PX+PW-.5,22,Math.PI],[PX+PW-.5,34,Math.PI],[PX+PW-.5,46,Math.PI],[PX+PW-.5,58,Math.PI],[PX+PW-.5,70,Math.PI],[PX+PW-.5,82,Math.PI]].forEach(j=>jib(...j));
 const VERDE='#6F9A84',VERDEO='#4E7563',BLANCO='#E7E9EC',GRIS='#9AA0A8';
 const spin=[];
 // ---- máquinas con detalle y movimiento (cada una agrega su animación a ANIM) ----
 const ANIM=[];let fase=0;
 const vidrio=()=>{const m=new THREE.MeshStandardMaterial({color:'#9fc7e8',roughness:.1,metalness:.1,transparent:true,opacity:.28});return m};
 const metal=c=>new THREE.MeshStandardMaterial({color:c||'#c9ced4',roughness:.35,metalness:.75});
 const grupo=(p,x,y,z)=>{const q=new THREE.Group();q.position.set(x||0,y||0,z||0);p.add(q);return q};
 // ----- vista de cada máquina: cada constructor declara hacia dónde está su frente (lado de trabajo) -----
 let CURM=null;
 function fr(q,lx,lz,tx,ty,tz,k,ky){if(CURM)CURM.fr={q,v:[lx,lz],t:[tx||0,ty==null?1.2:ty,tz||0],k:k||1,ky:ky||1}}
 // ----- piezas de detalle reutilizables -----
 function virutas(p,n,x,y,z,sx,sz,c){for(let i=0;i<n;i++){const v=new THREE.Mesh(new THREE.TorusGeometry(.025+Math.random()*.03,.007,4,10,3+Math.random()*3),metal(c||'#c9a86a'));v.position.set(x+(Math.random()-.5)*sx,y,z+(Math.random()-.5)*sz);v.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);p.add(v)}}
 function manivela(p,x,y,z,ax,r,c){const q=grupo(p,x,y,z);if(ax==='x')q.rotation.y=Math.PI/2;else if(ax==='y')q.rotation.x=-Math.PI/2;const w2=grupo(q);
  const ar=new THREE.Mesh(new THREE.TorusGeometry(r,r*.09,8,24),metal(c||'#b8bdc4'));w2.add(ar);cyl(r*.22,r*.35,metal('#9aa0a8'),0,0,0,'z',w2);
  for(let k=0;k<3;k++){const a=k*Math.PI*2/3,s=box(r*.1,r,r*.06,metal('#b8bdc4'),0,0,0,w2);s.rotation.z=a-Math.PI/2;s.position.set(Math.cos(a)*r*.5,Math.sin(a)*r*.5,0)}
  cyl(r*.08,r*.5,'#1d1f23',r*.9,0,r*.25,'z',w2);return w2}
 function palanca(p,x,y,z,len,rx,rz,c){const q=grupo(p,x,y,z);q.rotation.set(rx||0,0,rz||0);cyl(.012,len,metal('#c9ced4'),0,len/2,0,null,q);const b=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),mat(c||'#1d1f23'));b.position.y=len;q.add(b);return q}
 function gabinete(p,w2,h,d2,x,y,z,c){const q=grupo(p,x,y,z);box(w2,h,d2,c||'#c3c7cc',0,h/2,0,q);box(.01,h*.94,.012,'#555',0,h/2,d2/2+.005,q);
  [-1,1].forEach(s=>{box(.03,.12,.03,'#2b2f36',s*.06,h*.55,d2/2+.02,q)});for(let i=0;i<5;i++)box(w2*.3,.015,.01,'#555',-w2*.25,h*.15+i*.04,d2/2+.006,q);
  const lb=box(w2*.2,w2*.12,.01,'#F2C200',w2*.25,h*.8,d2/2+.006,q);return q}
 function fuelle(p,len,w2,x,y,z,ax,c){const q=grupo(p,x,y,z);if(ax==='z')q.rotation.y=Math.PI/2;const n=Math.max(3,Math.round(len/.35));for(let i=0;i<n;i++)box(len/n*.96,.06+(i%2)*.015,w2,c||'#5f656d',-len/2+(i+.5)*len/n,0,0,q);return q}
 function cadenaCab(p,len,x,y,z,ax){const q=grupo(p,x,y,z);if(ax==='y')q.rotation.z=Math.PI/2;if(ax==='z')q.rotation.y=Math.PI/2;const n=Math.round(len/.09);for(let i=0;i<n;i++)box(.07,.07,.1,'#1d1f23',-len/2+i*len/n,0,0,q);return q}
 function chispas(p,n,c){const m=new THREE.MeshBasicMaterial({color:c||'#ffb347'});const A2=[];for(let i=0;i<n;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.018,.018,.05),m);p.add(s);A2.push({m:s,a:Math.random()*6.28,v:.6+Math.random(),e:.3+Math.random()*.7})}return A2}
 function mueveChispas(A2,t,x,y,z,r,on){A2.forEach((s,i)=>{s.m.visible=on;if(!on)return;const k=((t/260*s.v)+i/A2.length)%1;s.m.position.set(x+Math.cos(s.a)*k*r,y+k*r*.5*s.e-k*k*r*.9,z+Math.sin(s.a)*k*r);s.m.rotation.y=s.a})}
 function maqSoldar(p,x,z,rot,c){const q=grupo(p,x,0,z);q.rotation.y=rot||0;const R=c||'#c0262d';box(.55,.75,.85,R,0,.45,0,q);box(.5,.04,.8,'#2b2f36',0,.84,0,q);
  [-1,1].forEach(s=>[-1,1].forEach(b2=>cyl(.07,.04,'#1d1d1d',s*.22,.07,b2*.33,'x',q)));box(.02,.3,.4,'#2b2f36',.28,.55,0,q);for(let k=0;k<3;k++)cyl(.035,.03,'#e8e8e8',.29,.62,-.12+k*.12,'x',q);
  box(.02,.1,.18,'#33d17a',.29,.45,.0,q);box(.4,.35,.55,'#3a3e45',0,1.03,0,q);cyl(.12,.1,'#9aa0a8',0,1.05,.28,'z',q);   // alimentador de alambre
  cyl(.11,1.4,'#2f6b3a',-.15,.7,-.6,null,q);cyl(.05,.12,'#9aa0a8',-.15,1.46,-.6,null,q);cyl(.03,.06,'#d5d9de',-.15,1.52,-.6,null,q);
  const cb=new THREE.Mesh(new THREE.TorusGeometry(.25,.025,6,16,Math.PI*1.3),mat('#1d1d1d'));cb.position.set(.3,.7,.25);cb.rotation.y=Math.PI/2;q.add(cb);return q}
 function bancoTrabajo(p,x,z,w2,d2,rot,c){const q=grupo(p,x,0,z);q.rotation.y=rot||0;box(w2,.08,d2,metal('#6b7077'),0,.92,0,q);[-1,1].forEach(s=>[-1,1].forEach(b2=>box(.07,.88,.07,c||'#3a6ea5',s*(w2/2-.08),.44,b2*(d2/2-.08),q)));
  box(w2-.1,.04,d2-.1,c||'#3a6ea5',0,.25,0,q);const pr=grupo(q,w2/2-.3,.96,0);box(.18,.12,.25,'#2f5f9e',0,.06,0,pr);box(.06,.16,.25,metal('#c9ced4'),-.1,.14,0,pr);box(.06,.16,.25,metal('#c9ced4'),.05,.14,0,pr);cyl(.015,.35,metal(),.15,.1,0,'x',pr);return q}
 function cajonera(p,x,z,rot,c){const q=grupo(p,x,0,z);q.rotation.y=rot||0;box(.75,1.0,.5,c||'#c0262d',0,.55,0,q);for(let i=0;i<6;i++){box(.7,.005,.01,'#2b2f36',0,.18+i*.15,.255,q);box(.25,.02,.03,'#c9ced4',0,.25+i*.15,.27,q)}
  [-1,1].forEach(s=>[-1,1].forEach(b2=>cyl(.04,.05,'#1d1d1d',s*.3,.04,b2*.18,'x',q)));box(.78,.35,.52,c||'#c0262d',0,1.25,0,q);box(.7,.01,.48,'#2b2f36',0,1.43,0,q);return q}
 function cilindroH(p,x,y,z,ax,lc,r,abierto){ // cilindro hidráulico (camisa, tapa, vástago cromado, puertos)
  const q=grupo(p,x,y,z);if(ax==='x')q.rotation.y=Math.PI/2;cyl(r,lc,metal('#6f767e'),0,0,0,'z',q);cyl(r*1.18,r*.5,metal('#555b62'),0,0,-lc/2,'z',q);cyl(r*1.12,r*.4,metal('#555b62'),0,0,lc/2,'z',q);
  [-1,1].forEach(s=>{cyl(r*.18,r*.4,metal('#c9a14a'),0,r,s*lc*.38,null,q)});
  const vz=abierto?lc/2+.6:lc/2;cyl(r*.55,lc*.9,metal('#eef1f4'),0,0,vz+lc*.45,'z',q);const oj=new THREE.Mesh(new THREE.TorusGeometry(r*.5,r*.22,8,14),metal('#555b62'));oj.position.set(0,0,vz+lc*.9+r*.5);oj.rotation.y=Math.PI/2;q.add(oj);
  const oj2=new THREE.Mesh(new THREE.TorusGeometry(r*.55,r*.24,8,14),metal('#555b62'));oj2.position.set(0,0,-lc/2-r*.55-r*.25);oj2.rotation.y=Math.PI/2;q.add(oj2);return q}
 function caballete(p,x,z,h,rot){const q=grupo(p,x,0,z);q.rotation.y=rot||0;box(.5,.06,.5,'#F2A900',0,.03,0,q);box(.08,h-.1,.08,'#F2A900',0,h/2,0,q);[-1,1].forEach(s=>{const v=box(.25,.05,.12,'#F2A900',s*.1,h,0,q);v.rotation.z=s*.6});return q}
 function chuck(p,r,eje){ // chuck de 3 mordazas; eje 'z' o 'x'
  const q=grupo(p);cyl(r,r*.55,null,0,0,0,eje,q).material=metal('#aeb4bb');
  for(let k=0;k<3;k++){const a=k*Math.PI*2/3,j=box(eje==='z'?r*.28:r*.6,r*.28,eje==='z'?r*.6:r*.28,'#6f757d',0,0,0,q);
   if(eje==='z'){j.position.set(Math.cos(a)*r*.6,Math.sin(a)*r*.6,r*.35)}else{j.position.set(r*.35,Math.cos(a)*r*.6,Math.sin(a)*r*.6)}}
  return q}
 function torno(g,w,d){
  const L=Math.max(w,d),q=grupo(g);if(d<w)q.rotation.y=Math.PI/2;const f=(fase+=1.3);
  const H=1.45,z0=-L/2;fr(q,1,-.4,0,1.2,-L*.12);
  box(1.0,.8,1.1,VERDEO,0,.4,z0+.75,q);box(.9,.8,.9,VERDEO,0,.4,L/2-.6,q);   // pedestales
  box(1.25,.1,L-1.4,'#2b2f36',0,.5,0,q);[-1,1].forEach(s=>box(.04,.18,L-1.4,'#2b2f36',s*.62,.6,0,q));   // charola de rebaba
  virutas(q,Math.round(L*7),0,.58,0,1.0,L-1.8);
  box(.85,.3,L-.2,VERDE,0,.95,0,q);                                          // bancada
  [-.3,.3].forEach(x=>box(.14,.06,L-.4,metal('#d5d9de'),x,1.13,0,q));        // guías
  box(.04,.06,L-.4,'#1d1f23',0,1.12,0,q);
  box(1.25,1.05,1.35,VERDE,0,1.45,z0+.7,q);box(1.3,.1,1.4,VERDEO,0,2.02,z0+.7,q); // cabezal
  for(let i=0;i<3;i++){palanca(q,.63,1.3+i*.22,z0+.45+i*.12,.22,0,-1.2)}
  box(.02,.18,.3,'#e8e8e8',.64,1.75,z0+.95,q);box(.02,.14,.24,'#1f2a38',.645,1.75,z0+.95,q);   // placa
  cyl(.06,.03,'#d42b2b',.65,1.85,z0+.25,'x',q);cyl(.045,.02,'#2fb34a',.65,1.66,z0+.25,'x',q);    // paro y arranque
  box(.14,.6,1.0,VERDEO,.62,.95,z0+.8,q);for(let i=0;i<4;i++)palanca(q,.7,.8+(i%2)*.28,z0+.45+i*.22,.16,0,-1.4,i%2?'#c0262d':'#1d1f23');   // caja Norton
  box(.25,1.1,.6,VERDEO,-.72,1.15,z0+.6,q);box(.5,.45,.55,'#4b5563',-.8,.55,z0+.65,q);cyl(.18,.45,'#4b5563',-.8,.55,z0+.65,'z',q);   // guarda de bandas y motor
  const sp=grupo(q,0,H,z0+1.45);chuck(sp,.36,'z');                          // husillo
  for(let k=0;k<3;k++){const a=k*Math.PI*2/3;const jw=box(.09,.16,.12,metal('#8d939b'),Math.cos(a)*.22,Math.sin(a)*.22,.38,sp);jw.rotation.z=a-Math.PI/2}
  const pz=Math.min(L*.5,L-3.2);const pieza=cyl(.11,pz,null,0,0,.2+pz/2,'z',sp);pieza.material=metal('#dfe3e7');cyl(.085,pz*.35,metal('#f4f6f8'),0,0,.2+pz*.82,'z',sp);
  const gc=new THREE.Mesh(new THREE.CylinderGeometry(.46,.46,.32,24,1,true,Math.PI/2,Math.PI),vidrio());gc.material.side=THREE.DoubleSide;gc.rotation.x=Math.PI/2;gc.position.set(0,H,z0+1.55);q.add(gc);   // guarda del chuck
  const tz=L/2-1.25;box(.6,.5,.75,VERDE,0,1.42,tz,q);box(.5,.25,.6,VERDEO,0,1.12,tz,q);  // contrapunto
  cyl(.07,.55,metal(),0,H,tz-.55,'z',q);const pt=new THREE.Mesh(new THREE.ConeGeometry(.06,.14,14),metal('#d5d9de'));pt.rotation.x=-Math.PI/2;pt.position.set(0,H,tz-.89);q.add(pt);
  manivela(q,0,H,tz+.45,'z',.13);palanca(q,.3,1.55,tz,.18,0,-.6);
  cyl(.025,L-1.6,metal('#8e949b'),.46,.82,0,'z',q);cyl(.02,L-1.6,metal('#8e949b'),.46,.7,0,'z',q);cyl(.02,L-1.6,metal('#6f757d'),.46,.6,0,'z',q); // husillo, barra y barra de arranque
  box(.04,.55,L*.55,'#5f656d',-.52,1.45,-L*.05,q);                           // guarda trasera
  const car=grupo(q,0,0,0);                                                  // carro
  box(.95,.16,.75,VERDEO,0,1.24,0,car);box(.18,.6,.75,VERDE,.5,.95,0,car);   // silla y delantal
  palanca(car,.6,1.05,-.25,.2,0,-1.0,'#c0262d');palanca(car,.6,.82,-.05,.16,0,-.9);
  manivela(car,.62,1.0,.22,'x',.16);manivela(car,.62,.85,-.28,'x',.08);
  const cr=grupo(car,0,0,0);box(.4,.08,.35,VERDEO,.05,1.36,0,cr);manivela(cr,.3,1.36,.0,'x',.06);  // carro transversal
  box(.32,.08,.28,metal('#9aa0a8'),.05,1.44,0,cr);const tp=box(.2,.18,.2,'#2b2f36',.12,1.57,0,cr);palanca(cr,.12,1.66,0,.15,0,.9);   // torreta
  box(.16,.035,.035,metal('#d4a94a'),.02,1.46,0,cr);box(.03,.03,.03,'#f2c200',-.06,1.46,0,cr);                                     // buril
  [1,2,3].forEach(k=>{const a=k*Math.PI/2;box(.04,.04,.16,'#9aa0a8',.12+Math.cos(a)*.11,1.55,Math.sin(a)*.11,cr)});
  const noz=grupo(car,-.1,1.62,.12);for(let i=0;i<7;i++){const sg=new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),mat('#2f6fb3'));sg.position.set(-.01*i,.035*i,.03*i);noz.add(sg)}
  const chorro=cyl(.008,.17,'#9fe0ff',-.05,1.53,.05,null,car);chorro.material.transparent=true;chorro.material.opacity=.6;
  const zA=z0+1.45+.45,zB=z0+1.45+pz-.05;
  for(let i=0;i<Math.max(2,Math.floor(L/2.2));i++)box(1.05,.12,.5,'#2b2f36',0,.06,z0+.9+i*(L-1.8)/Math.max(1,Math.floor(L/2.2)-1),q);   // patas niveladoras
  box(.06,.28,L-1.2,VERDEO,.44,.95,0,q);box(.06,.28,L-1.2,VERDEO,-.44,.95,0,q);                          // costillas de bancada
  box(.5,.9,1.25,VERDEO,0,1.45,z0-.05,q);                                                                // cubierta de engranes
  gabinete(q,.5,1.2,.7,-.85,.25,z0+1.7,'#c3c7cc');                                                        // gabinete eléctrico
  const lam=grupo(q,-.4,2.05,z0+1.1);cyl(.03,.9,'#2b2f36',0,.45,0,null,lam);const lc=new THREE.Mesh(new THREE.ConeGeometry(.12,.18,12,1,true),mat('#2b2f36'));lc.position.set(0,.9,.25);lc.rotation.x=-1.1;lam.add(lc);box(.03,.03,.45,'#2b2f36',0,.9,.1,lam);
  const fo=new THREE.Mesh(new THREE.CircleGeometry(.09,14),new THREE.MeshBasicMaterial({color:'#fff3c4'}));fo.position.set(0,.84,.3);fo.rotation.x=Math.PI/2-1.1;lam.add(fo);
  box(.6,.35,.5,'#3b6ea5',.45,.25,z0+1.6,q);cyl(.025,1.2,'#2b2f36',.55,.9,z0+2.2,'z',q);                 // tanque y manguera de refrigerante
  if(pz>3){const lz=z0+1.45+pz*.62;const lu=grupo(q,0,0,lz);[-1,1].forEach(x=>box(.12,.6,.18,VERDE,x*.33,1.3,0,lu));box(.8,.12,.18,VERDE,0,1.05,0,lu);
   const ar=new THREE.Mesh(new THREE.TorusGeometry(.3,.05,8,20,Math.PI),mat(VERDEO));ar.position.set(0,H,0);lu.add(ar);[0,1,2].forEach(k=>{const a=k*Math.PI/2;cyl(.025,.2,metal(),Math.cos(a)*.2,H+Math.sin(a)*.2,0,null,lu).rotation.z=a+Math.PI/2})}  // luneta
  const dro=grupo(q,.8,1.9,z0+2.1);cyl(.02,.5,'#2b2f36',0,-.25,0,null,dro);box(.05,.3,.42,'#1f2328',0,0,0,dro);box(.01,.22,.34,'#33d17a',.03,0,0,dro);
  const reb=chispas(q,16,'#d9c39a');
  ANIM.push(t=>{sp.rotation.z+=.22;const zc=zA+(zB-zA)*(.5+.5*Math.sin(t/2600+f));car.position.z=zc;cr.position.x=.02*Math.sin(t/700);
   reb.forEach((s,i)=>{const k=((t/300*s.v)+i/16)%1;s.m.position.set(.1+Math.cos(s.a)*k*.25,H-.05-k*.5+Math.sin(k*4)*.05,zc+Math.sin(s.a)*k*.2);s.m.rotation.set(t/90+i,i,0)})});
 }
 // ----- utilidades de detalle para los CNC -----
 function letrero(t,fg,bg,wd,hd,font){const k=document.createElement('canvas');k.width=512;k.height=Math.round(512*hd/wd);const x=k.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,k.width,k.height);x.fillStyle=fg;x.font=font||('900 '+Math.round(k.height*.62)+'px sans-serif');x.textAlign='center';x.textBaseline='middle';x.fillText(t,k.width/2,k.height/2+2);
  const tx=new THREE.CanvasTexture(k);tx.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.PlaneGeometry(wd,hd),new THREE.MeshStandardMaterial({map:tx,roughness:.5}))}
 function pantalla(wd,hd,tipo){const k=document.createElement('canvas');k.width=320;k.height=240;const x=k.getContext('2d');x.fillStyle='#0b1f33';x.fillRect(0,0,320,240);x.fillStyle='#1e6fb8';x.fillRect(0,0,320,26);x.fillStyle='#fff';x.font='bold 16px monospace';x.fillText(tipo==='torno'?'O1024  TORNEADO':'O2207  CAJA 3D',8,18);
  x.font='15px monospace';[['X','-124.512'],['Y','38.207'],['Z','-12.450'],['S','3500'],['F','850.0']].forEach((r,i)=>{x.fillStyle='#7fd1ff';x.fillText(r[0],14,58+i*30);x.fillStyle='#e8f6ff';x.fillText(r[1],44,58+i*30)});
  x.fillStyle='#2fb34a';x.fillRect(200,44,100,16);x.fillStyle='#0b1f33';x.font='bold 12px monospace';x.fillText('CICLO EN MARCHA',203,56);x.strokeStyle='#3d6f9a';x.strokeRect(196,80,108,130);x.strokeStyle='#7fd1ff';x.beginPath();x.moveTo(205,190);for(let i=0;i<9;i++)x.lineTo(205+i*11,190-Math.abs(Math.sin(i*.9))*90);x.stroke();
  const tx=new THREE.CanvasTexture(k);tx.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.PlaneGeometry(wd,hd),new THREE.MeshBasicMaterial({map:tx}))}
 function torre(p,x,y,z){const q=grupo(p,x,y,z);cyl(.025,.35,'#555',0,.17,0,null,q);const L=[['#e23a3a',.42],['#f2b500',.55],['#2fb34a',.68]].map(c=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.12,16),new THREE.MeshStandardMaterial({color:c[0],emissive:c[0],emissiveIntensity:.1,transparent:true,opacity:.9}));m.position.y=c[1];q.add(m);return m});cyl(.066,.02,'#2b2f36',0,.75,0,null,q);return L}
 function cortador(p,r,h,x,y,z,ax,c){const q=grupo(p,x,y,z);if(ax==='x')q.rotation.z=Math.PI/2;cyl(r,h,c||metal('#c9ced4'),0,-h/2,0,null,q);for(let i=0;i<4;i++){const e=box(r*.25,h*.9,r*.5,metal('#7b828a'),0,-h/2,0,q);e.rotation.y=i*Math.PI/4;e.position.x=Math.cos(i*Math.PI/2)*r*.75;e.position.z=Math.sin(i*Math.PI/2)*r*.75}return q}
 function portaHta(p,x,y,z,col){const q=grupo(p,x,y,z);const co=new THREE.Mesh(new THREE.CylinderGeometry(.06,.035,.12,16),metal('#d5d9de'));co.position.y=.06;q.add(co);cyl(.075,.05,metal('#9aa0a8'),0,-.025,0,null,q);cyl(.045,.12,metal('#aeb4bb'),0,-.11,0,null,q);cortador(q,.022+Math.random()*.02,.12+Math.random()*.1,0,-.17,0,null,col?mat(col):null);return q}
 function particulas(p,n,c,sz){const A2=[];for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(sz||.03,.012,.02),typeof c==='string'?metal(c):c);p.add(m);A2.push({m,a:Math.random()*6.28,v:.5+Math.random(),k:Math.random()})}return A2}
 function tornocnc(g,w,d){ // torno CNC de bancada inclinada (Microcut)
  const L=Math.max(w,d)*.8,P=Math.min(w,d)*.52,q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;fr(q,-.3,1,-.3,1.4,0,.8,.75);const f=(fase+=1.1);const B='#E7E9EC',G='#c3c7cc',N='#2b2f36',AZ='#1f6fd1',H=2.35;
  // base, zoclo y patas niveladoras
  box(L,.55,P,G,0,.32,0,q);box(L+.02,.1,P+.02,N,0,.05,0,q);[-1,1].forEach(a=>[-1,1].forEach(b2=>cyl(.06,.08,'#3a3e44',a*(L/2-.2),.04,b2*(P/2-.15),null,q)));
  // gabinete: paredes, techo con bisel, franja azul y letrero
  box(L,1.75,.06,B,0,1.45,-P/2+.03,q);[-1,1].forEach(s2=>box(.06,1.75,P,B,s2*L/2,1.45,0,q));box(L+.06,.12,P+.06,B,0,2.38,0,q);box(L+.08,.06,P+.08,'#cfd3d8',0,2.47,0,q);
  box(L*.24,1.75,.06,B,L*.38,1.45,P/2-.03,q);box(L*.24,1.75,.06,B,-L*.4,1.45,P/2-.03,q);box(L+.04,.06,.02,AZ,0,2.28,P/2+.01,q);
  const lg=letrero('MICROCUT','#ffffff','#1f6fd1',.9,.16);lg.position.set(-L*.32,2.12,P/2+.012);q.add(lg);
  const lg2=letrero('CNC','#1f6fd1','#E7E9EC',.4,.14);lg2.position.set(L*.38,2.12,P/2+.012);q.add(lg2);
  // puerta corrediza con ventana grande
  const pu=grupo(q,0,0,0);const vd=vidrio();vd.opacity=.22;box(L*.48,1.2,.03,vd,0,1.55,P/2+.02,pu);box(L*.5,.14,.07,B,0,2.2,P/2+.02,pu);box(L*.5,.2,.07,B,0,.9,P/2+.02,pu);[-1,1].forEach(s2=>box(.07,1.4,.07,B,s2*L*.245,1.55,P/2+.02,pu));
  box(.05,.65,.06,N,L*.2,1.55,P/2+.09,pu);box(.04,.04,.08,N,L*.2,1.85,P/2+.06,pu);box(.04,.04,.08,N,L*.2,1.25,P/2+.06,pu);
  // bancada inclinada (45°) con guías y cubiertas
  const bi=grupo(q,0,1.05,-P*.12);bi.rotation.x=-.75;box(L*.9,.25,.8,'#4a4f56',0,0,0,bi);[-.25,.25].forEach(z=>box(L*.88,.06,.08,metal('#d5d9de'),0,.15,z,bi));for(let i=0;i<10;i++)box(L*.05,.04,.7,'#3a3e44',-L*.4+i*L*.09,.18,0,bi);
  // cabezal y chuck hidráulico de 3 mordazas
  const cz=-.02,cy=1.38;box(.75,.95,.7,'#8d939b',-L/2+.48,1.3,-.08,q);box(.78,.08,.72,'#6f757d',-L/2+.48,1.8,-.08,q);cyl(.24,.2,'#6f757d',-L/2+.9,cy,cz,'x',q);
  const sp=grupo(q,-L/2+1.02,cy,cz);
  {const cu=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.24,32),metal('#aeb4bb'));cu.rotation.z=Math.PI/2;sp.add(cu);
   const fr=new THREE.Mesh(new THREE.CylinderGeometry(.31,.31,.04,32),metal('#8d939b'));fr.rotation.z=Math.PI/2;fr.position.x=.13;sp.add(fr);
   for(let k=0;k<6;k++){const a2=k*Math.PI/3;const t2=cyl(.018,.03,'#2b2f36',.15,Math.cos(a2)*.25,Math.sin(a2)*.25,'x',sp)}
   for(let k=0;k<3;k++){const a2=k*Math.PI*2/3;const j=grupo(sp,0,0,0);j.rotation.x=a2;box(.1,.18,.11,'#5f656d',.17,.17,0,j);box(.12,.1,.1,metal('#c9ced4'),.26,.12,0,j);for(let r=0;r<4;r++)box(.125,.012,.102,'#3a3e44',.26,.07+r*.03,0,j)}
   const pieza=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,1.15,28),metal('#e3e7eb'));pieza.rotation.z=Math.PI/2;pieza.position.x=.75;sp.add(pieza);
   const esc=new THREE.Mesh(new THREE.CylinderGeometry(.078,.078,.35,28),metal('#f4f6f8'));esc.rotation.z=Math.PI/2;esc.position.x=1.1;sp.add(esc)}
  // contrapunto
  const ct=grupo(q,L/2-.75,0,0);box(.45,.55,.5,'#8d939b',0,1.25,-.08,ct);cyl(.07,.3,metal(),-.3,cy,cz,'x',ct);const pt=new THREE.Mesh(new THREE.ConeGeometry(.06,.12,16),metal('#d5d9de'));pt.rotation.z=Math.PI/2;pt.position.set(-.5,cy,cz);ct.add(pt);
  // carro y torreta de 12 estaciones con herramientas
  const car=grupo(q,0,0,0);box(.6,.35,.55,'#5f656d',0,1.25,-.38,car);const tu=grupo(car,0,1.62,-.42);const ds=grupo(tu);
  {const dd=new THREE.Mesh(new THREE.CylinderGeometry(.3,.3,.22,12),metal('#8d939b'));dd.rotation.x=Math.PI/2;ds.add(dd);
   for(let k=0;k<12;k++){const a2=k*Math.PI/6,h2=grupo(ds,Math.cos(a2)*.3,Math.sin(a2)*.3,.02);h2.rotation.z=a2;box(.1,.08,.12,'#3a3e44',.04,0,0,h2);
    if(k%3===0){box(.14,.05,.05,metal('#c9ced4'),.14,0,.04,h2);box(.03,.03,.03,'#f2b705',.22,0,.04,h2)}else if(k%3===1){cyl(.025,.22,metal('#b7bcc2'),.18,0,.04,'x',h2)}else{cyl(.018,.18,metal('#d4a94a'),.16,0,.04,'x',h2)}}}
  // refrigerante, rebaba en espiral, luz interior
  const ref=cyl(.012,.35,'#9fe0ff',0,1.95,-.15,null,car);ref.rotation.x=.5;ref.material.transparent=true;ref.material.opacity=.6;
  const reb=particulas(q,18,'#d9c39a',.05);
  box(L*.9,.05,P*.8,'#1d1f23',0,.62,0,q);for(let i=0;i<22;i++){const c2=new THREE.Mesh(new THREE.TorusGeometry(.04,.008,4,10),metal('#c9a86a'));c2.position.set(-L*.35+Math.random()*L*.7,.67,(Math.random()-.5)*P*.6);c2.rotation.set(Math.random()*3,Math.random()*3,0);q.add(c2)}
  const luz=new THREE.Mesh(new THREE.PlaneGeometry(L*.6,.1),new THREE.MeshBasicMaterial({color:'#fff6d8'}));luz.rotation.x=Math.PI/2;luz.position.set(0,2.29,0);q.add(luz);const pl=new THREE.PointLight('#fff4dc',.9,4,1.6);pl.position.set(0,2,0);q.add(pl);
  // consola Fanuc con pantalla, teclado, paro de emergencia y volante
  const pe=grupo(q,L*.38,1.55,P/2+.1);box(.55,.9,.1,'#24272c',0,0,0,pe);const sc=pantalla(.42,.3,'torno');sc.position.set(0,.2,.051);pe.add(sc);
  for(let r=0;r<4;r++)for(let c=0;c<8;c++)box(.04,.03,.012,r===3&&c<2?(c?'#e23a3a':'#2fb34a'):'#cfd3d8',-.19+c*.054,-.12-r*.05,.055,pe);cyl(.04,.03,'#d42b2b',.21,-.32,.06,'z',pe);cyl(.05,.03,'#1d1d1d',-.17,-.33,.06,'z',pe);
  // transportador de rebaba, bote, unidad hidráulica y torre de luces
  const tr=grupo(q,L/2+.35,0,-.1);box(.55,.4,P*.6,'#5f656d',0,.3,0,tr);const tb=box(.5,.6,.5,AZ,.55,.3,0,tr);for(let i=0;i<8;i++){const c2=new THREE.Mesh(new THREE.TorusGeometry(.04,.008,4,10),metal('#c9a86a'));c2.position.set(.55+(Math.random()-.5)*.3,.62,(Math.random()-.5)*.3);tr.add(c2)}
  box(.5,.6,.5,'#3a6ea5',-L/2+.35,.3,-P/2-.3,q);cyl(.12,.35,'#3a6ea5',-L/2+.35,.75,-P/2-.3,null,q);
  const LT=torre(q,L/2-.25,2.5,-P/2+.25);
  ANIM.push(t=>{const ciclo=(t/14000+f)%1;sp.rotation.x+=.35;
   const zc=-L*.05+L*.2*(.5+.5*Math.sin(t/2200+f));car.position.x=zc;car.position.z=.05*Math.sin(t/900+f)+.06;
   if(ciclo>.92){ds.rotation.z+=.04}const corta=ciclo<.88;ref.visible=corta;LT[2].material.emissiveIntensity=corta?1.2:.1;LT[1].material.emissiveIntensity=corta?.1:1.2;
   pu.position.x=ciclo>.88?-L*.15*Math.min(1,(ciclo-.88)/.04):0;
   reb.forEach((p,i)=>{p.m.visible=corta;const k=((t/420*p.v)+i/18)%1;p.m.position.set(zc+.0-k*.2,cy-.05-k*.55,cz+Math.sin(p.a+k*6)*.12*k);p.m.rotation.set(t/90+i,k*5,i)})});
 }
 function cnc(g,w,d){ // centro de maquinado vertical Haas VF-3YT
  const L=Math.max(w,d)*.82,P=Math.min(w,d)*.62,q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;fr(q,.25,1,0,1.6,0,.8,.75);const f=(fase+=.9);const B='#DCDFE3',N='#2b2f36',R='#C8102E',H=2.9;
  // base, zoclo, patas
  box(L,.6,P,'#c4c8cd',0,.35,0,q);box(L+.02,.1,P+.02,N,0,.05,0,q);[-1,1].forEach(a=>[-1,1].forEach(b2=>cyl(.07,.08,'#3a3e44',a*(L/2-.2),.04,b2*(P/2-.15),null,q)));
  // gabinete con techo, franja roja y letrero HAAS
  box(L,2.25,.07,B,0,1.75,-P/2+.035,q);[-1,1].forEach(s2=>{box(.07,2.25,P,B,s2*L/2,1.75,0,q);box(.02,.9,P*.5,vidrio(),s2*(L/2+.03),2.1,0,q)});box(L+.06,.14,P+.06,B,0,2.92,0,q);box(L+.1,.06,P+.1,'#c9ccd1',0,3.01,0,q);
  box(L+.02,.12,.02,R,0,2.78,P/2+.01,q);const hl=letrero('HAAS','#ffffff',R,.9,.26);hl.position.set(-L*.3,2.55,P/2+.012);q.add(hl);const ml=letrero('VF-3YT','#2b2f36','#DCDFE3',.6,.16);ml.position.set(L*.3,2.55,P/2+.012);q.add(ml);
  // puertas corredizas dobles con ventanas
  const pts=[-1,1].map(s2=>{const p2=grupo(q,0,0,0);const vd=vidrio();vd.opacity=.2;box(L*.4,1.35,.03,vd,s2*L*.22,1.72,P/2+.02,p2);box(L*.42,.14,.08,N,s2*L*.22,2.45,P/2+.02,p2);box(L*.42,.18,.08,N,s2*L*.22,1,P/2+.02,p2);[-1,1].forEach(e=>box(.07,1.6,.08,N,s2*L*.22+e*L*.205,1.72,P/2+.02,p2));box(.05,.7,.05,'#9aa0a8',s2*.16,1.72,P/2+.1,p2);return p2});
  // columna con guías lineales, motor del eje Z
  box(1.1,2.2,.75,'#3a3e45',0,1.75,-P/2+.48,q);[-.35,.35].forEach(x=>box(.08,1.9,.08,metal('#d5d9de'),x,1.75,-P/2+.88,q));box(.5,.4,.5,'#2b2f36',0,2.75,-P/2+.48,q);cyl(.15,.3,'#4b5563',0,2.6,-P/2+.48,null,q);
  // cabezal del husillo, portaherramienta CAT40 y cortador
  const hd=grupo(q,0,2.49,-P/2+.98);box(.62,.7,.55,'#2f3338',0,0,0,hd);box(.64,.1,.57,R,0,.36,0,hd);box(.5,.35,.3,'#3a3e45',0,.15,-.3,hd);
  const hu=grupo(hd,0,-.48,.05);cyl(.14,.16,metal('#8d939b'),0,0,0,null,hu);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.1,.06,.16,20),metal('#d5d9de'));ch.position.y=-.16;hu.add(ch);cyl(.11,.04,metal('#9aa0a8'),0,-.1,0,null,hu);
  const fcor=cortador(hu,.04,.22,0,-.24,0,null,metal('#e1c178'));
  // boquillas articuladas (Loc-Line) apuntando al cortador
  [-1,1].forEach(s2=>{let p2=grupo(hd,s2*.22,-.28,.18);for(let i=0;i<6;i++){const sg=new THREE.Mesh(new THREE.SphereGeometry(.028,8,6),mat('#2f6fb3'));sg.position.set(s2*-.025*i,-.04*i,.0);p2.add(sg)}});
  const chorro=[-1,1].map(s2=>{const c2=cyl(.01,.25,'#9fe0ff',s2*.12,-.55,.18,null,hd);c2.rotation.z=s2*.5;c2.material.transparent=true;c2.material.opacity=.6;return c2});
  // mesa con ranuras en T, montura (saddle), cubiertas telescópicas, 2 prensas y piezas
  const sad=grupo(q,0,0,0);box(L*.45,.2,.95,'#4a4f56',0,.92,0,sad);for(let i=0;i<5;i++){box(L*.45,.04,.06,'#6f757d',0,.96,-.62-i*.06,sad);box(L*.45,.04,.06,'#6f757d',0,.96,.62+i*.06,sad)}
  const mesa=grupo(sad,0,0,0);box(L*.66,.14,.78,metal('#9aa0a8'),0,1.09,0,mesa);for(let i=-1;i<=1;i++)box(L*.64,.03,.05,N,0,1.165,i*.22,mesa);
  [-1,1].forEach(s2=>{const v=grupo(mesa,s2*L*.16,1.17,0);box(.5,.14,.3,'#2f5fa8',0,.07,0,v);box(.12,.18,.3,metal('#c9ced4'),-.19,.2,0,v);const mo=box(.12,.18,.3,metal('#c9ced4'),.08,.2,0,v);cyl(.025,.25,metal(),.32,.1,0,'x',v);box(.04,.2,.04,N,.45,.1,0,v);
   box(.18,.16,.26,metal('#e3e7eb'),-.04,.27,0,v);box(.1,.05,.14,'#7d858f',-.04,.35,0,v)});
  // cambiador de herramientas lateral (24 posiciones) con brazo doble
  const atc=grupo(q,-L/2-.32,2.3,-.15);box(.55,1.3,1.35,B,0,0,0,atc);box(.56,.08,1.36,R,0,.6,0,atc);const cd=grupo(atc,.12,0,0);
  {const dd=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,.08,32),metal('#5f656d'));dd.rotation.z=Math.PI/2;cd.add(dd);for(let k=0;k<24;k++){const a2=k*Math.PI/12;const ph=grupo(cd,.04,Math.cos(a2)*.42,Math.sin(a2)*.42);ph.rotation.z=-Math.PI/2;portaHta(ph,0,0,0,k%4===0?'#e1c178':null)}}
  const brazo=grupo(q,-L/2+.15,2.05,-P/2+.98);box(.7,.06,.1,'#5f656d',0,0,0,brazo);
  // consola Haas en brazo giratorio con pantalla, teclado, volante y paro
  const pe=grupo(q,L/2+.12,1.65,P/2-.05);pe.rotation.y=-.55;box(.12,1.15,.78,'#24272c',0,0,0,pe);const sc=pantalla(.55,.4,'cnc');sc.rotation.y=Math.PI/2;sc.position.set(.065,.22,0);pe.add(sc);
  for(let r=0;r<5;r++)for(let c=0;c<10;c++)box(.012,.035,.045,r===4&&c<2?(c?'#e23a3a':'#2fb34a'):'#cfd3d8',.065,-.12-r*.055,-.3+c*.063,pe);const vol=cyl(.07,.03,'#1d1d1d',.075,-.46,.27,'x',pe);cyl(.06,.035,'#d42b2b',.075,-.46,-.27,'x',pe);
  cyl(.04,1.1,'#5f656d',L/2+.12,1.65,P/2-.05-.5,null,q);
  // transportador de rebaba, carro de rebaba, tanque de refrigerante, unidad de aire
  const tr=grupo(q,L/2+.45,0,-P*.15);box(.75,.45,P*.55,'#5f656d',0,.42,0,tr);const ct=grupo(tr,.65,0,.1);box(.6,.55,.55,'#2f6fb3',0,.35,0,ct);[-1,1].forEach(a=>[-1,1].forEach(b2=>cyl(.06,.05,'#1d1d1d',a*.24,.06,b2*.22,'x',ct)));for(let i=0;i<10;i++){const c2=new THREE.Mesh(new THREE.TorusGeometry(.035,.008,4,10),metal('#c9a86a'));c2.position.set((Math.random()-.5)*.4,.65,(Math.random()-.5)*.4);ct.add(c2)}
  box(.9,.55,.7,'#2f6fb3',-L/2+.55,.3,P/2+.45,q);cyl(.1,.3,'#4b5563',-L/2+.4,.7,P/2+.45,null,q);box(.25,.35,.12,'#9aa0a8',L/2+.05,1.2,-P/2+.2,q);
  const luz=new THREE.Mesh(new THREE.PlaneGeometry(L*.6,.12),new THREE.MeshBasicMaterial({color:'#fff6d8'}));luz.rotation.x=Math.PI/2;luz.position.set(0,2.83,0);q.add(luz);const pl=new THREE.PointLight('#fff4dc',1,4.5,1.6);pl.position.set(0,2.4,.2);q.add(pl);
  const reb=particulas(q,22,'#d8d2c6',.035);const LT=torre(q,L/2-.3,3.04,-P/2+.3);
  ANIM.push(t=>{const ciclo=(t/20000+f)%1,cambio=ciclo>.9;
   sad.position.z=Math.sin(t/3100+f)*.12;mesa.position.x=Math.sin(t/2300+f)*L*.14;
   hd.position.y=cambio?2.49+.15*Math.sin(Math.min(1,(ciclo-.9)/.05)*Math.PI/2):2.49-.1*Math.abs(Math.sin(t/800+f));hu.rotation.y+=cambio?0:.6;
   if(cambio){cd.rotation.x+=.05;brazo.rotation.y=Math.sin((ciclo-.9)/.1*Math.PI)*Math.PI}else brazo.rotation.y=0;
   const corta=!cambio;chorro.forEach(c2=>c2.visible=corta);LT[2].material.emissiveIntensity=corta?1.2:.1;LT[1].material.emissiveIntensity=cambio?1.2:.1;pl.intensity=corta?1.1:.6;
   vol.rotation.x=t/700;
   const tx=mesa.position.x,ty=1.6,tz=sad.position.z+0;reb.forEach((p,i)=>{p.m.visible=corta;const k=((t/380*p.v)+i/22)%1;p.m.position.set(tx*.0+Math.cos(p.a)*k*.6,ty-k*.4+Math.sin(k*3)*.2-k*k*.4,-P/2+1.03+Math.sin(p.a)*k*.5);p.m.rotation.set(t/80+i,i,t/60)})});
 }
 function fresadora(g,w,d){ // fresadora de torreta (Zeus y las del área de maquinado 1)
  const q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=.7),T=Math.min(Math.max(w,d)*.62,2.2);fr(q,.35,1,0,1.55,.25,.9,.85);
  box(1.25,.2,1.7,VERDEO,0,.1,-.15,q);box(1.2,.06,.5,'#3a6ea5',0,.23,.5,q);                       // base y tanque de refrigerante
  box(.85,1.95,.85,VERDE,0,1.15,-.62,q);[-1,1].forEach(s=>{for(let i=0;i<3;i++)box(.02,1.7,.06,VERDEO,s*.43,1.1,-.85+i*.22,q)});   // columna con costillas
  box(.5,1.5,.04,metal('#c9ced4'),0,1.05,-.18,q);                                                   // cola de milano
  gabinete(q,.35,.5,.2,-.55,1.1,-.65,'#c3c7cc');cyl(.05,.04,'#d42b2b',-.55,1.45,-.53,'z',q);
  const rod=grupo(q,0,0,0);box(.72,.62,.72,VERDE,0,.85,.15,rod);manivela(rod,0,.72,.53,'z',.1);palanca(rod,.37,.95,.3,.14,0,-1.2);   // rodilla con manivela
  cyl(.045,.7,metal('#8e949b'),0,.45,.35,null,q);
  box(.62,.14,.62,VERDEO,0,1.23,.2,rod);manivela(rod,0,1.22,.55,'z',.08);                          // silla con volante Y
  const me=grupo(rod,0,0,0);box(T,.12,.44,metal('#9aa0a8'),0,1.36,.2,me);for(let i=-1;i<=1;i++)box(T*.97,.02,.045,'#2b2f36',0,1.425,.2+i*.13,me);   // mesa con ranuras en T
  [-1,1].forEach(s=>{manivela(me,s*(T/2+.08),1.36,.2,'x',.1);box(.05,.06,.06,'#c0262d',s*T*.3,1.36,.43,me)});
  box(.22,.2,.2,'#2b2f36',-T/2-.02,1.27,.38,me);                                                   // avance automático
  const vi=grupo(me,0,1.43,.2);box(.5,.08,.24,'#2f5f9e',0,.04,0,vi);box(.08,.14,.24,'#2f5f9e',-.2,.15,0,vi);const mj=box(.08,.14,.24,'#2f5f9e',.06,.15,0,vi);
  cyl(.015,.25,metal(),.3,.1,0,'x',vi);box(.04,.04,.18,metal(),.43,.1,0,vi);                       // prensa y su manija
  box(.24,.12,.2,metal('#e3e7eb'),-.07,.2,0,vi);virutas(vi,14,-.07,.27,0,.25,.2,'#d8d2c6');       // pieza
  cyl(.38,.12,VERDEO,0,2.19,-.62,null,q);box(.5,.3,1.25,VERDE,0,2.4,-.3,q);box(.45,.06,1.2,metal('#c9ced4'),0,2.56,-.3,q);   // torreta y carnero
  const cab=grupo(q,0,0,.22);box(.34,.42,.4,VERDE,0,2.08,0,cab);box(.3,.25,.32,VERDEO,0,2.36,0,cab);cyl(.14,.38,'#6b7280',0,2.68,.02,null,cab);cyl(.09,.06,'#2b2f36',0,2.9,.02,null,cab);  // cabeza, poleas, motor
  cyl(.02,.1,metal(),0,2.96,.0,null,cab);                                                           // tirante
  const lv=grupo(cab,.19,2.03,0);for(let k=0;k<3;k++){const a=k*Math.PI*2/3,r2=box(.02,.22,.02,metal('#c9ced4'),Math.cos(a)*.1,Math.sin(a)*.1,0,lv);r2.rotation.z=a-Math.PI/2;r2.position.x+=.02}   // palanca de la pluma
  manivela(cab,-.2,1.96,0,'x',.06);
  const hu=grupo(cab,0,1.95,0);cyl(.07,.12,metal('#c9ced4'),0,0,0,null,hu);cyl(.045,.06,metal('#8d939b'),0,-.09,0,null,hu);cortador(hu,.035,.14,0,-.12,0,null,metal('#e1c178'));   // pluma, boquilla y cortador
  const dro=grupo(q,.6,2.0,.25);cyl(.02,.35,'#2b2f36',-.15,-.1,0,'x',dro);box(.06,.28,.38,'#1f2328',0,0,0,dro);box(.01,.2,.3,'#33d17a',.035,0,0,dro);
  const lam=grupo(q,-.3,2.3,-.15);cyl(.02,.5,'#2b2f36',0,.0,.25,'z',lam);const lc=new THREE.Mesh(new THREE.ConeGeometry(.09,.12,12,1,true),mat('#2b2f36'));lc.position.set(0,-.05,.5);lc.rotation.x=Math.PI;lam.add(lc);
  const noz=grupo(cab,.12,1.85,.1);for(let i=0;i<6;i++){const sg=new THREE.Mesh(new THREE.SphereGeometry(.02,8,6),mat('#2f6fb3'));sg.position.set(-.012*i,-.02*i,-.012*i);noz.add(sg)}
  const ch=chispas(q,14,'#d8d2c6');
  ANIM.push(t=>{const x=Math.sin(t/2300+f)*.12;me.position.x=x;hu.rotation.y+=.5;lv.rotation.z=Math.sin(t/3000)*.1;mueveChispas(ch,t,-.07+x,1.68,.22,.25,true)});
 }
 function mandriladora(g,w,d){ // Ceruti AB55: mandriladora de mesa, compacta; la barra entra al barreno de la pieza sin atravesarla
  const q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=.5);const V='#5d8a76',VO='#3f6a58',NG='#1d1f23';
  const X=Math.max(w,d)*.85,Z=Math.min(w,d)*.85,zc=-Z*.32,Y0=1.2;
  fr(q,1,.6,0,1.2,-.1,.85,.8);
  // bancada de la columna (eje X) con guías y fuelles
  box(X*.9,.36,1.1,VO,0,.18,zc,q);[-.3,.3].forEach(z=>box(X*.88,.05,.12,metal('#d5d9de'),0,.39,zc+z,q));
  const col=grupo(q,0,0,zc);fuelle(q,X*.3,.9,-X*.28,.42,zc,'x');fuelle(q,X*.3,.9,X*.28,.42,zc,'x');
  box(1.0,.22,1.05,V,0,.5,0,col);box(.9,2.5,.8,V,0,1.86,-.05,col);[-1,1].forEach(s=>{for(let i=0;i<4;i++)box(.03,2.3,.05,VO,s*.46,1.86,-.38+i*.22,col)});
  box(.95,.12,.85,VO,0,3.16,-.05,col);box(.42,.26,.42,NG,0,3.35,-.1,col);cyl(.16,.38,'#6b7280',0,3.62,-.1,null,col);   // motor del eje Y
  [-.28,.28].forEach(x=>box(.08,2.3,.05,metal('#d5d9de'),x,1.9,.37,col));cadenaCab(col,2.2,.5,1.8,.1,'y');
  const lg=letrero('CERUTI','#ffffff',VO,.6,.14);lg.position.set(.455,2.7,-.05);lg.rotation.y=Math.PI/2;col.add(lg);
  for(let i=0;i<10;i++)box(.012,.006,.08,'#e8e8e8',.456,.9+i*.2,.25,col);
  // cabezal (eje Y): carcasa con aletas, brida, motor principal y la barra (eje W)
  const cab=grupo(col,0,Y0,.4);box(.9,.7,.55,V,0,0,.18,cab);for(let i=0;i<6;i++)box(.86,.03,.04,VO,0,.36,-.04+i*.09,cab);
  box(.45,.4,.45,'#6b7280',0,.55,-.05,cab);cyl(.27,.1,metal('#8d939b'),0,0,.5,'z',cab);for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(.02,.03,NG,Math.cos(a)*.22,Math.sin(a)*.22,.56,'z',cab)}
  box(.25,.18,.02,'#1f2a38',.3,.18,.46,cab);
  const bar=grupo(cab,0,0,.55);const rot=grupo(bar);cyl(.08,1.15,metal('#e9ecef'),0,0,.57,'z',rot);box(.012,.012,1.05,NG,0,.08,.55,rot);
  cyl(.065,.12,metal('#9aa0a8'),0,0,1.13,'z',rot);box(.05,.035,.06,'#f2c200',.07,0,1.12,rot);      // portainserto y inserto
  // mesa: base, silla (Z), carro (X) y mesa giratoria con ranuras en T
  box(X*.5,.5,Z*.5,VO,0,.25,Z*.2,q);[-.45,.45].forEach(x=>box(.1,.05,Z*.48,metal('#d5d9de'),x,.52,Z*.2,q));
  const sil=grupo(q,0,0,Z*.2);box(1.5,.2,1.25,V,0,.62,0,sil);manivela(sil,.8,.62,.3,'x',.12);manivela(sil,0,.62,.68,'z',.12);
  const mes=grupo(sil,0,0,0);box(1.25,.16,1.25,metal('#9aa0a8'),0,.8,0,mes);for(let i=-2;i<=2;i++)box(1.22,.02,.04,NG,0,.885,i*.24,mes);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.6,.02,6,40),metal('#d5d9de'));ring.rotation.x=Math.PI/2;ring.position.y=.75;mes.add(ring);
  for(let k=0;k<24;k++){const a=k*Math.PI/12;box(.005,.03,.02,NG,Math.cos(a)*.63,.75,Math.sin(a)*.63,mes)}
  // pieza: cuerpo de cilindro de fundición con barreno hacia el husillo, sujeta con bridas
  const pz=grupo(mes,0,.89,0);box(.72,.55,.55,'#6f7880',0,.275,.05,pz);cyl(.25,.12,metal('#7b848c'),0,.31,-.28,'z',pz);
  const bo=cyl(.11,.14,NG,0,.31,-.285,'z',pz);cyl(.05,.08,metal('#c9a14a'),.2,.58,.1,null,pz);cyl(.05,.08,metal('#c9a14a'),-.2,.58,.1,null,pz);
  [-1,1].forEach(s=>{box(.12,.05,.38,'#3a3e44',s*.45,.33,.05,pz);cyl(.022,.4,metal(),s*.45,.15,-.1,null,pz);cyl(.035,.03,metal('#c9a14a'),s*.45,.37,-.1,null,pz);box(.1,.2,.1,'#3a3e44',s*.45,.1,.2,pz)});
  // consola colgante, gabinete, unidad hidráulica, refrigerante y charola
  const pe=grupo(col,.5,3.0,.2);box(.9,.06,.06,'#5f656d',.45,0,0,pe);cyl(.03,.7,'#5f656d',.9,-.35,0,null,pe);const cn=grupo(pe,.9,-.95,.1);cn.rotation.y=.7;
  box(.45,.55,.1,'#24272c',0,0,0,cn);const sc=pantalla(.36,.22,'cnc');sc.position.set(0,.1,.051);cn.add(sc);for(let r=0;r<3;r++)for(let c=0;c<6;c++)box(.04,.025,.012,'#cfd3d8',-.13+c*.052,-.1-r*.045,.055,cn);
  cyl(.035,.02,'#d42b2b',.17,-.22,.06,'z',cn);manivela(cn,-.13,-.22,.07,'z',.04,'#1d1d1d');
  gabinete(q,1.0,1.9,.5,-X*.38,0,zc-.85,'#c3c7cc');box(.6,.55,.45,'#2f6fb3',X*.38,.28,zc-.6,q);cyl(.1,.3,'#4b5563',X*.38,.7,zc-.6,null,q);
  box(.5,.4,.4,'#3a6ea5',X*.36,.2,Z*.42,q);box(X*.52,.06,.15,'#2b2f36',0,.56,Z*.2+Z*.26,q);virutas(q,22,0,.6,Z*.2+Z*.27,1.2,.12,'#b9b3a6');
  const noz=grupo(cab,.25,.25,.6);for(let i=0;i<7;i++){const sg=new THREE.Mesh(new THREE.SphereGeometry(.022,8,6),mat('#2f6fb3'));sg.position.set(-.025*i,-.02*i,.07*i);noz.add(sg)}
  const ch=chispas(q,18,'#cfc8b8');const luz=new THREE.PointLight('#fff4dc',.6,3,1.6);luz.position.set(.6,1.8,0);q.add(luz);
  // ciclo: avanza la barra dentro del barreno (sin atravesar), sale, la mesa gira un poco y repite
  ANIM.push(t=>{rot.rotation.z+=.28;const c=(t/9000+f)%1;const ent=c<.75?Math.min(1,c/.15):Math.max(0,1-(c-.75)/.1);bar.position.z=-.28+.34*ent;
   mes.rotation.y=c>.85?Math.sin((c-.85)/.15*Math.PI)*.15:0;const tipZ=zc+.4+.55+bar.position.z+1.15;mueveChispas(ch,t,0,Y0,Math.min(tipZ,Z*.2-.34)-.02,.22,ent>.6&&c<.75)});
 }
 function honeadora(g,w,d){ // honeadora horizontal de 3 m: la barra con piedras entra y sale de la camisa girando
  const L=Math.max(w,d),q=grupo(g);if(d<w)q.rotation.y=Math.PI/2;const f=(fase+=.8);fr(q,-1,-.1,0,1.1,0,.8,.8);
  const A='#3d6f9a',AO='#2c5277';
  box(1.0,.8,L*.97,AO,0,.4,0,q);box(1.15,.08,L*.97,'#2b2f36',0,.84,0,q);[-1,1].forEach(s=>box(.04,.15,L*.97,'#2b2f36',s*.56,.92,0,q));
  const ac=new THREE.Mesh(new THREE.PlaneGeometry(1.05,L*.9),new THREE.MeshStandardMaterial({color:'#3b3320',roughness:.15,metalness:.3}));ac.rotation.x=-Math.PI/2;ac.position.y=.885;q.add(ac);
  [-.3,.3].forEach(x=>box(.1,.06,L*.55,metal('#d5d9de'),x,.92,-L*.2,q));
  for(let i=0;i<Math.floor(L/.5);i++)box(.01,.04,.01,'#e8e8e8',.51,.8,-L/2+.25+i*.5,q);[-.25,.15].forEach(z=>box(.04,.06,.08,'#c0262d',.52,.8,L*z,q));   // regla y topes
  const zt0=-L*.08,lt=L*.52,zt1=zt0+lt;                                   // camisa del cilindro
  const tb=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,lt,28,1,true),metal('#8e949b'));tb.material.side=THREE.DoubleSide;tb.rotation.x=Math.PI/2;tb.position.set(0,1.3,zt0+lt/2);q.add(tb);
  const tbi=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,lt-.02,28,1,true),metal('#e3e7eb'));tbi.material.side=THREE.BackSide;tbi.rotation.x=Math.PI/2;tbi.position.copy(tb.position);q.add(tbi);
  [zt0,zt1].forEach(z=>{const r=new THREE.Mesh(new THREE.RingGeometry(.19,.22,28),metal('#6f767e'));r.position.set(0,1.3,z);q.add(r)});
  [zt0+.3,zt0+lt*.5,zt1-.3].forEach((z,i)=>{const s=grupo(q,0,0,z);box(.7,.3,.3,A,0,1.0,0,s);[-1,1].forEach(k=>{const v=box(.22,.06,.28,A,k*.15,1.12,0,s);v.rotation.z=k*.7});
   const ab=new THREE.Mesh(new THREE.TorusGeometry(.26,.04,8,20,Math.PI),metal('#6f767e'));ab.position.set(0,1.3,0);s.add(ab);[-1,1].forEach(k=>cyl(.03,.12,metal('#c9a14a'),k*.27,1.3,0,null,s))});
  const car=grupo(q,0,0,0),cz=-L/2+.7;box(.75,.7,.9,A,0,1.27,cz,car);box(.6,.18,.8,AO,0,1.71,cz,car);cyl(.2,.5,'#6b7280',0,1.95,cz-.1,null,car);box(.12,.5,.6,AO,.42,1.4,cz,car);  // carro de carrera con motor
  box(.8,.1,.95,AO,0,.98,cz,car);cyl(.12,.15,metal('#8d939b'),0,1.3,cz+.5,'z',car);
  const br=grupo(car,0,1.3,cz+.57);const lb=zt0+.4-(cz+.57);cyl(.05,lb,metal('#cfd4d9'),0,0,lb/2,'z',br);const uj=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),metal('#8d939b'));uj.position.z=.4;br.add(uj);
  const hd=grupo(br,0,0,lb);cyl(.14,.4,metal('#9aa0a8'),0,0,.2,'z',hd);for(let k=0;k<4;k++){const a=k*Math.PI/2;box(.04,.04,.34,'#7a6a58',Math.cos(a)*.15,Math.sin(a)*.15,.2,hd)}
  box(.08,.08,1.4,'#1d1f23',.4,1.0,cz+.6,q);cadenaCab(q,L*.25,.48,1.05,-L*.3,'z');
  const tq=grupo(q,.78,0,L*.2);box(.32,.7,1.4,'#5f656d',0,.35,0,tq);cyl(.09,.45,'#9aa0a8',0,.92,.4,null,tq);cyl(.12,.3,'#3b6ea5',0,.85,-.35,null,tq);cyl(.025,1.1,'#1d1f23',.25,.9,0,'z',tq);  // tanque de aceite, filtro y bomba
  gabinete(q,.5,1.8,.35,.7,0,-L*.42,'#c3c7cc');
  const pe=grupo(q,-.75,1.55,-L*.3);cyl(.025,1.0,'#5f656d',0,-.5,0,null,pe);box(.08,.5,.42,'#24272c',0,.15,0,pe);const sc=pantalla(.32,.2,'torno');sc.rotation.y=-Math.PI/2;sc.position.set(-.045,.25,0);pe.add(sc);cyl(.03,.02,'#d42b2b',-.045,0,.12,'x',pe);
  const nz=cyl(.01,.3,'#c9a14a',0,1.5,zt0-.15,null,q);
  ANIM.push(t=>{br.rotation.z+=.3;const c=.5+.5*Math.sin(t/1500+f);car.position.z=c*Math.min(lt-.8,L*.36)});
 }
 function soldadura(g,w,d){const f=(fase+=.6); // área de soldadura: un solo lugar grande, cerrado con cortinas
  const c=mat('#C0262D');c.transparent=true;c.opacity=.7;const x0=-w*.42,x1=w*.42,z0=-d*.44,z1=d*.44;
  const cort=(ax,bx,az,bz)=>{const L=Math.hypot(bx-ax,bz-az),q=grupo(g,(ax+bx)/2,0,(az+bz)/2);q.rotation.y=-Math.atan2(bz-az,bx-ax);box(L,1.85,.04,c,0,1.1,0,q);box(L,.04,.04,'#6b7077',0,2.05,0,q)};
  cort(x0,x1,z0,z0);cort(x0,x1,z1,z1);cort(x1,x1,z0,-.9);cort(x1,x1,.9,z1);
  [[x0,z0],[x1,z0],[x0,z1],[x1,z1],[x1,-.9],[x1,.9]].forEach(([x,z])=>{cyl(.03,2.1,'#6b7077',x,1.05,z,null,g);box(.3,.03,.3,'#6b7077',x,.015,z,g)});
  // mesa de soldar grande con perforaciones y la pieza
  const mx=-w*.05;box(2.6,.1,1.4,metal('#5f656d'),mx,.9,0,g);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.08,.86,.08,'#3a3e44',mx+a*1.2,.43,b*.6,g)));box(2.4,.05,1.2,'#3a3e44',mx,.25,0,g);
  for(let a=0;a<12;a++)for(let b=0;b<6;b++)cyl(.022,.102,'#1d1f23',mx-1.1+a*.2,.9,-.5+b*.2,null,g);
  const pz=grupo(g,mx,.95,0);box(1.8,.02,.9,metal('#7b848c'),0,.0,0,pz);[-1,1].forEach(s2=>box(1.8,.25,.02,metal('#7b848c'),0,.13,s2*.4,pz));for(let i=0;i<4;i++)box(.02,.25,.8,metal('#8d939b'),-.75+i*.5,.13,0,pz);
  cyl(.15,1.2,metal('#6f767e'),mx,1.2,-.9,'x',g);[-1,1].forEach(s2=>caballete(g,mx+s2*.5,-.9,1.0));
  [-1,1].forEach(s2=>{box(.05,.3,.05,'#c0262d',mx+s2*.9,1.05,.55,g);box(.2,.04,.05,'#c0262d',mx+s2*.9,1.18,.55,g)});
  maqSoldar(g,x0+.5,-d*.25,Math.PI/2);maqSoldar(g,x0+.5,d*.2,Math.PI/2,'#2f5f9e');
  [-.6,-.3,0,.3].forEach((z,i)=>{cyl(.11,1.4,i%2?'#9aa0a8':'#2f6b3a',x0+.2,.7,d*.35+z*.0+i*.25-.3,null,g)});box(.06,.06,1.1,'#6b7077',x0+.32,1.1,d*.35-.05,g);
  [[-1.0,-1],[.9,1]].forEach(([dx,s2])=>{const ex=grupo(g,x0+.1,2.0,dx);ex.rotation.y=s2>0?.5:-.4;box(.8,.08,.08,'#F2B705',.4,0,0,ex);const e2=grupo(ex,.8,0,0);e2.rotation.z=-.6;box(.6,.07,.07,'#F2B705',.3,0,0,e2);
   const ho=new THREE.Mesh(new THREE.ConeGeometry(.2,.22,14,1,true),mat('#F2B705'));ho.material.side=THREE.DoubleSide;ho.position.set(.62,-.08,0);e2.add(ho)});
  bancoTrabajo(g,x1-.6,-d*.3,1.4,.6,Math.PI/2);cajonera(g,x1-.6,d*.3,-Math.PI/2);box(.2,.25,.06,'#1d1f23',mx+1.1,1.08,-.55,g);box(.3,.08,.1,'#2b6fb3',mx-.9,1.0,.4,g);
  const P=[[mx+.3,1.1,.42],[mx-.5,1.1,-.42]].map(([x,y,z],i)=>{const pl=new THREE.PointLight('#bfe3ff',0,3.5,1.6);pl.position.set(x,y+.25,z);g.add(pl);const ar=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),new THREE.MeshBasicMaterial({color:'#eaf6ff'}));ar.position.set(x,y,z);g.add(ar);return{pl,ar,ch:chispas(g,14,'#ffb347'),x,y,z,i}});
  ANIM.push(t=>P.forEach(b=>{const on=((t/2300+b.i*.45+f)%1)<.6;b.pl.intensity=on?1.1+Math.random()*.9:0;b.ar.visible=on;mueveChispas(b.ch,t,b.x,b.y,b.z,.3,on)}));
 }
 function armado(g,w,d){ // reparación y armado de cilindros hidráulicos
  const f=(fase+=.5),ab=w>5;
  bancoTrabajo(g,-w*.3,-d*.3,2.2,.8,Math.PI/2);bancoTrabajo(g,-w*.3,d*.05,2.2,.8,Math.PI/2);
  for(let i=0;i<5;i++){const o=new THREE.Mesh(new THREE.TorusGeometry(.06+i*.01,.012,6,16),mat(i%2?'#1d1d1d':'#2f5f9e'));o.rotation.x=Math.PI/2;o.position.set(-w*.3-.1,.97,-d*.3-.5+i*.18);g.add(o)}
  cyl(.12,.25,metal('#8d939b'),-w*.3,1.06,-d*.3+.3,null,g);cyl(.18,.12,metal('#6f767e'),-w*.3+.05,1.0,d*.05-.4,null,g);
  // cilindro desarmado sobre caballetes: camisa, vástago con pistón y tapa
  const zc=ab?-d*.05:-d*.12;[-1,1].forEach(s=>caballete(g,w*.1,zc+s*.9,.85));cyl(.2,2.4,metal('#6f767e'),w*.1,1.05,zc,'z',g);cyl(.24,.2,metal('#555b62'),w*.1,1.05,zc-1.2,'z',g);
  const tb=new THREE.Mesh(new THREE.RingGeometry(.15,.2,24),metal('#3a3e44'));tb.position.set(w*.1,1.05,zc+1.205);g.add(tb);
  [-1,1].forEach(s=>caballete(g,w*.1+(ab?1.3:.9),zc+s*.9,.75));cyl(.09,2.6,metal('#eef1f4'),w*.1+(ab?1.3:.9),.9,zc,'z',g);cyl(.19,.18,metal('#3a3e44'),w*.1+(ab?1.3:.9),.9,zc-1.2,'z',g);
  // cilindro en prueba con la unidad hidráulica: el vástago sale y entra
  const zp=ab?d*.32:d*.3;const cp=grupo(g,w*.05,0,zp);[-1,1].forEach(s=>box(.12,.5,.12,'#F2A900',s*.7,.25,0,cp));box(1.8,.08,.35,'#F2A900',0,.52,0,cp);
  cyl(.16,1.3,metal('#6f767e'),-.15,.72,0,'x',cp);cyl(.2,.15,metal('#555b62'),-.8,.72,0,'x',cp);const va=grupo(cp,0,0,0);cyl(.07,1.0,metal('#eef1f4'),.5,.72,0,'x',va);cyl(.1,.12,metal('#555b62'),1.0,.72,0,'x',va);
  const uh=grupo(g,-w*.3,0,zp);box(.8,.6,.6,'#2f5f9e',0,.3,0,uh);cyl(.16,.45,'#4b5563',0,.82,.05,'x',uh);box(.25,.25,.25,'#2b2f36',.25,.82,.05,uh);
  const ga=grupo(uh,-.2,.95,.31);const di=new THREE.Mesh(new THREE.CircleGeometry(.09,20),mat('#f4f4f4'));ga.add(di);const ag=box(.006,.08,.004,'#c0262d',0,.035,.004,ga);ag.geometry.translate(0,0,0);
  const ma=new THREE.Mesh(new THREE.TorusGeometry(.4,.025,6,16,Math.PI),mat('#1d1d1d'));ma.position.set(.35,.5,.0);ma.rotation.set(0,Math.PI/2,Math.PI/2);uh.add(ma);
  cajonera(g,w*.38,-d*.42,0);if(ab){cajonera(g,w*.38,-d*.42+.85,0,'#2f5f9e');box(.9,1.8,.4,'#6b7077',w*.38,.9,d*.42,g);for(let i=0;i<4;i++)box(.86,.03,.38,'#2b2f36',w*.38,.4+i*.45,d*.42,g)}
  ANIM.push(t=>{const k=.5+.5*Math.sin(t/2200+f);va.position.x=k*.55;ga.rotation.z=-k*2.2});
 }
 function armadoeq(g,w,d,prensa){const f=(fase+=.6);
  if(prensa){const pq=grupo(g,-w*.15,0,-.6),Y='#F2A900';[-1,1].forEach(s=>{box(.3,3.2,.35,Y,s*1.0,1.6,0,pq);box(.32,.1,.5,'#3a3e44',s*1.0,.05,0,pq)});box(2.4,.55,.55,Y,0,3.1,0,pq);box(2.2,.35,.55,Y,0,.9,0,pq);
   for(let i=0;i<6;i++)cyl(.04,.6,'#1d1f23',-.9+i*.36,.9,0,null,pq);cyl(.25,.7,'#555b62',0,3.6,0,null,pq);const ram=grupo(pq,0,0,0);cyl(.12,.9,metal('#eef1f4'),0,2.5,0,null,ram);box(.4,.12,.4,metal('#8d939b'),0,2.03,0,ram);
   cyl(.28,.3,metal('#6f767e'),0,1.23,0,null,pq);const ga=grupo(pq,1.3,1.6,.3);box(.5,.6,.4,'#2f5f9e',0,-1.3,0,ga);const di=new THREE.Mesh(new THREE.CircleGeometry(.09,20),mat('#f4f4f4'));di.position.set(0,0,.01);ga.add(di);const ag=box(.006,.08,.004,'#c0262d',0,.035,.015,ga);palanca(pq,1.45,.6,.2,.4,0,-.4,'#c0262d');
   ANIM.push(t=>{const k=Math.max(0,Math.sin(t/1800+f));ram.position.y=-.6*k;ag.rotation.z=-k*2})}
  else{const eq=grupo(g,-w*.2,0,-d*.25);box(1.8,.15,1.0,'#3a3e44',0,.08,0,eq);box(1.0,.7,.8,'#2f6b3a',-.2,.5,0,eq);cyl(.35,.2,'#2f6b3a',.4,.5,0,'x',eq);cyl(.08,.6,metal('#c9ced4'),.75,.5,0,'x',eq);
   for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(.025,.22,metal(),.4,.5+Math.cos(a)*.28,Math.sin(a)*.28,'x',eq)}cyl(.28,.6,'#5f656d',-.2,1.1,0,null,eq);
   const gr=grupo(g,w*.15,0,-d*.25);box(.1,2.4,.1,'#F2A900',0,1.2,0,gr);box(1.4,.1,.1,'#F2A900',-.6,2.35,0,gr);box(1.3,.08,.08,'#F2A900',-.1,.05,.35,gr);box(1.3,.08,.08,'#F2A900',-.1,.05,-.35,gr);
   cyl(.015,.9,'#2b2f36',-1.2,1.9,0,null,gr);const hk=new THREE.Mesh(new THREE.TorusGeometry(.07,.025,6,12,Math.PI*1.4),mat('#2b2f36'));hk.position.set(-1.2,1.4,0);gr.add(hk);
   ANIM.push(t=>{eq.children[3]&&(eq.children[3].rotation.x+=.05)})}
  bancoTrabajo(g,0,d*.32,w*.75,.8,0,'#7c5a2a');for(let i=0;i<4;i++)box(.3,.15,.25,i%2?'#6f767e':'#2f5f9e',-w*.3+i*.6,1.04,d*.32,g);cajonera(g,w*.42,d*.32-.9,Math.PI);
  box(w*.8,1.8,.12,'#6b7077',0,.9,d*.47,g);for(let i=0;i<10;i++)box(.05,.3,.05,'#2b2f36',-w*.35+i*w*.08,1.3,d*.45,g);   // tablero de herramientas
 }
 function almacen(g,w,d){const nb=Math.max(2,Math.floor(w/2.6));const cols=['#8e949b','#aeb4bb','#6f757d','#b9a27d','#5f656d','#c9ced4'];
  for(let i=0;i<nb;i++){const x=-w/2+1.3+i*(w-2.6)/(nb-1),q=grupo(g,x,0,0);
   [-1,1].forEach(s=>{const p=box(.12,2.6,.12,'#F2A900',s*1.05,1.2,-d*.3,q);p.rotation.x=-.35;box(.12,.12,d*.7,'#F2A900',s*1.05,.06,0,q)});box(2.2,.12,.12,'#F2A900',0,2.35,-d*.45,q);box(2.2,.12,.12,'#F2A900',0,.25,d*.3,q);
   for(let k=0;k<22;k++){const r=.035+((k*7)%5)*.018,len=2.4+((k*3)%4)*.3,xx=-.95+(k%11)*.19,zz=(k<11?.15:-.15);const t=cyl(r,len,cols[(k+i)%cols.length],xx,len*.45,zz,null,q);t.material.metalness=.7;t.material.roughness=.35;t.rotation.x=-.42-(k%3)*.04;t.position.z=zz+len*.18}}}
 function caseta(g,w,d){box(w*.8,2.6,d*.7,'#E4E6EA',0,1.3,0,g);box(w*.82,.2,d*.75,'#FF7900',0,2.7,0,g);box(w*.5,.8,.05,'#7fb2d9',0,1.6,-d*.35-.03,g)}
 function oficina(g,w,d){const om=mat('#E9EAEC');om.transparent=true;om.opacity=.35;const sl=mat('#cfd2d6');sl.transparent=true;sl.opacity=.25;box(w,.3,d,sl,0,3.2,0,g);box(w,2.6,d,om,0,4.6,0,g);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(c=>box(.35,3.2,.35,'#cfd2d6',c[0]*(w/2-.2),1.6,c[1]*(d/2-.2),g));for(let i=0;i<3;i++)box(1.6,.9,.05,'#5d7c99',-w/2+1.6+i*2.4,4.7,-d/2-.03,g);box(2.4,2.4,.05,'#3a3e45',w*.25,1.2,-d/2-.03,g)}
 function edificio(g,w,d){box(w,5,d,'#D9B22A',0,2.5,0,g);box(w*.5,.1,1.2,'#2b2f36',w*.15,2.6,d/2+.6,g);for(let i=0;i<5;i++)box(1,.12,.4,'#2b2f36',-w*.3+i*.25,.3+i*.5,d/2+.3,g);box(1.2,1.8,.4,'#8d939b',-w*.35,.9,d/2+.25,g)}
 function cuarto(g,w,d){const c=mat('#E9EAEC');box(w,.9,.08,c,0,.45,-d/2,g);box(.08,.9,d,c,-w/2,.45,0,g);box(.08,.9,d,c,w/2,.45,0,g);const f=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat('#6E9C84'));f.rotation.x=-Math.PI/2;f.position.y=.025;g.add(f);box(w*.6,1.2,.4,'#3a3e45',0,.6,-d/2+.4,g)}
 function maq1(g,w,d){cuarto(g,w,d);box(.6,1.8,.6,'#c8c2a8',-w*.3,.9,-d*.2,g);box(.9,.2,.5,GRIS,-w*.3,1.0,-d*.2+.4,g);box(.6,.9,1.6,'#3d4fa8',w*.2,.45,0,g);box(.6,.9,1.4,'#8d939b',w*.2,.45,d*.3,g)}
 function taladro(g,w,d){ // taladro radial 50/1000
  const q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const f=(fase+=.6),L=Math.max(w,d),P=Math.min(w,d);const cx=-L*.36,hx=L*.12;fr(q,.25,1,hx-.3,1.2,.1,.85,.85);
  box(L*.9,.3,P*.78,VERDEO,0,.15,0,q);for(let i=-1;i<=1;i++)box(L*.5,.02,.05,'#1d1f23',L*.12,.31,i*.3,q);box(L*.9,.06,.05,'#1d1f23',0,.31,P*.39,q);
  cyl(.3,.25,VERDE,cx,.42,0,null,q);cyl(.21,2.6,VERDE,cx,1.75,0,null,q);cyl(.15,.25,metal('#c9ced4'),cx,3.15,0,null,q);box(.35,.35,.35,VERDE,cx,3.4,0,q);cyl(.13,.4,'#6b7280',cx,3.75,0,null,q);   // columna y motor de elevación
  cyl(.035,2.4,metal('#8e949b'),cx-.28,1.8,0,null,q);gabinete(q,.4,.6,.25,cx-.05,.7,-.38,'#c3c7cc');
  const arm=grupo(q,cx,0,0);box(.6,.55,.6,VERDE,0,2.45,0,arm);box(L*.68,.34,.38,VERDE,L*.36,2.45,0,arm);box(L*.62,.06,.03,metal('#d5d9de'),L*.37,2.5,.2,arm);box(L*.62,.06,.03,metal('#d5d9de'),L*.37,2.35,.2,arm);
  palanca(arm,.3,2.6,.3,.2,1.2,0,'#c0262d');
  const head=grupo(arm,hx-cx,0,0);box(.55,.75,.55,VERDE,0,2.3,.2,head);cyl(.15,.42,'#6b7280',0,2.9,.15,null,head);cyl(.1,.06,'#2b2f36',0,3.12,.15,null,head);
  for(let i=0;i<3;i++)palanca(head,-.2+i*.12,2.15,.48,.15,1.3,0,i===1?'#c0262d':'#1d1f23');
  const cab=grupo(head,.3,2.2,.25);for(let k=0;k<3;k++){const r2=cyl(.015,.35,metal('#c9ced4'),0,0,0,null,cab);r2.rotation.x=k*Math.PI*2/3;r2.position.set(.05,Math.cos(k*Math.PI*2/3)*.17,Math.sin(k*Math.PI*2/3)*.17);const b=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),mat('#1d1f23'));b.position.set(.05,Math.cos(k*Math.PI*2/3)*.34,Math.sin(k*Math.PI*2/3)*.34);cab.add(b)}
  const qu=grupo(head,0,0,.25);cyl(.07,.4,metal('#c9ced4'),0,1.78,0,null,qu);const sp=grupo(qu,0,1.55,0);cyl(.055,.12,metal('#9aa0a8'),0,0,0,null,sp);cyl(.02,.36,metal('#d4a94a'),0,-.24,0,null,sp);
  const mc=grupo(q,hx,0,.25);box(.9,.55,.75,VERDE,0,.58,0,mc);for(let i=-1;i<=1;i++)box(.88,.02,.04,'#1d1f23',0,.86,i*.22,mc);
  cyl(.34,.08,metal('#8d939b'),0,.9,0,null,mc);for(let k=0;k<8;k++){const a=k*Math.PI/4;cyl(.035,.082,'#1d1f23',Math.cos(a)*.24,.905,Math.sin(a)*.24,null,mc)}cyl(.1,.082,'#1d1f23',0,.905,0,null,mc);
  [-1,1].forEach(s=>{box(.1,.04,.3,'#3a3e44',s*.38,.96,0,mc);cyl(.02,.2,metal(),s*.42,.94,0,null,mc)});
  virutas(q,18,hx,.34,.25,1.0,.9,'#c9a86a');const noz=cyl(.008,.25,'#9fe0ff',.12,1.1,.32,null,q);noz.material.transparent=true;noz.material.opacity=.5;
  const ch=chispas(q,12,'#d8c08a');
  ANIM.push(t=>{sp.rotation.y+=.5;const c=(t/4000+f)%1;qu.position.y=c<.7?-.24*Math.min(1,c/.6):-.24*(1-(c-.7)/.3);cab.rotation.x=qu.position.y*6;mueveChispas(ch,t,hx,.95,.25,.18,c>.35&&c<.7)});
 }
 function ejes(g,w,d){const f=(fase+=.5);
  [[-w*.25,-d*.2,3.6,.18],[w*.15,-d*.05,4.4,.14],[-w*.2,d*.3,2.8,.22]].forEach(([x,z,l,r],i)=>{[-1,1].forEach(s=>caballete(g,x,z+s*l*.35,.8));cyl(r,l,metal(i===1?'#eef1f4':'#aeb4bb'),x,.8+r*.6,z,'z',g);
   cyl(r*1.6,.25,metal('#6f767e'),x,.8+r*.6,z-l*.38,'z',g);const rod=new THREE.Mesh(new THREE.TorusGeometry(r*1.3,r*.35,8,16),metal('#8d939b'));rod.position.set(x,.8+r*.6,z+l*.3);g.add(rod)});
  bancoTrabajo(g,w*.3,d*.3,1.6,.7,Math.PI/2);const ex=grupo(g,w*.3,1.0,d*.3-.4);[-1,0,1].forEach(k=>{const a=box(.03,.35,.03,'#c0262d',k*.12,.1,0,ex);a.rotation.z=k*.3});box(.3,.05,.05,'#c0262d',0,.28,0,ex);
  box(.25,.08,.15,'#1d1f23',w*.3,1.0,d*.3+.3,g);cyl(.07,.04,metal('#c9ced4'),w*.3,1.06,d*.3+.3,null,g);cajonera(g,w*.35,-d*.4,0);
  const rg=g.children[g.children.length-1];
 }
 function jaula(g,w,d){const c=new THREE.MeshBasicMaterial({color:'#aab2bc',wireframe:true});box(w,2.4,d,c,0,1.2,0,g);box(w*.7,1.4,.6,'#444a52',0,.7,-d*.25,g)}
 function compresor(g,w,d){const q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;const L=Math.max(w,d);fr(q,0,1,0,.8,0,.9,.9);
  cyl(.38,L*.8,'#2f5f9e',0,.55,-.1,'x',q);[-1,1].forEach(s=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.38,16,10),mat('#2f5f9e'));e.scale.x=.4;e.position.set(s*L*.4,.55,-.1);q.add(e);box(.08,.25,.5,'#3a3e44',s*L*.3,.12,-.1,q)});
  const cb=grupo(q,-.3,0,-.1);box(.4,.3,.35,'#4b5563',0,1.05,0,cb);for(let i=0;i<5;i++)box(.42,.02,.37,'#3a3e44',0,1.22+i*.04,0,cb);cyl(.18,.45,'#6b7280',.6,1.05,0,'x',q);box(.12,.45,.5,'#c0262d',.25,1.05,.05,q);
  const ga=new THREE.Mesh(new THREE.CircleGeometry(.07,16),mat('#f4f4f4'));ga.position.set(-.7,.9,.2);q.add(ga);cyl(.02,.6,metal('#c9a14a'),-.7,1.1,-.1,null,q);
  cyl(.3,1.6,'#2f5f9e',0,.8,.75,null,q);cyl(.025,.8,metal('#c9a14a'),.0,1.7,.45,'z',q);
 }
 function sierra(g,w,d){box(1.6,.7,.8,VERDE,0,.35,0,g);const a=box(1.4,.5,.2,VERDEO,0,1,0,g);a.rotation.z=.4}
 function ofip(g,w,d){const c=mat('#D7DADF');box(w,3,d,c,0,1.5,0,g);box(w,.25,d,'#9aa0a8',0,3.1,0,g);const v=vidrio();for(let i=0;i<Math.floor(w/2.4);i++){box(1.6,1,.06,v,-w/2+1.4+i*2.4,1.9,d/2+.04,g);box(1.6,.9,.06,v,-w/2+1.4+i*2.4,4.3,d/2+.04,g)}
  const up=mat('#E9EAEC');up.transparent=true;up.opacity=.55;box(w*.7,2.2,d*.8,up,-w*.12,4.3,0,g);box(w,.08,.06,'#e8e8e8',0,4,d/2,g);box(w,.9,.04,'#e8e8e8',0,3.65,d/2,g)}
 function rack(g,w,d){box(w,.1,d,'#F2A900',0,.5,0,g);box(w,.1,d,'#F2A900',0,1.2,0,g);for(let z=-d/2+.5;z<d/2;z+=2.5)box(w,1.4,.12,'#F2A900',0,.7,z,g);
  for(let k=0;k<7;k++){cyl(.07,d*.95,k%2?'#8e949b':'#5f656d',-w*.35+k*w*.11,.62,0,'z',g);cyl(.06,d*.9,k%2?'#aeb4bb':'#6f757d',-w*.3+k*w*.1,1.3,0,'z',g)}}
 function corteagua(g,w,d){const L=Math.max(w,d),A=Math.min(w,d),q=grupo(g);if(w>d)q.rotation.y=Math.PI/2;fr(q,1,-.3,0,1.2,0,.9,.75);const f=(fase+=.7);
  const GR='#7b8187',GRC='#9aa0a6',BL='#e4e7ea',TE='#2b7f8e',NG='#1d1f23';
  const pl=c=>new THREE.MeshStandardMaterial({color:c,roughness:.6,metalness:.15});
  const rbox=(w2,h,d2,r,c,x,y,z,p)=>{const sh=new THREE.Shape(),hw=w2/2,hh=h/2;sh.moveTo(-hw+r,-hh);sh.lineTo(hw-r,-hh);sh.quadraticCurveTo(hw,-hh,hw,-hh+r);sh.lineTo(hw,hh-r);sh.quadraticCurveTo(hw,hh,hw-r,hh);sh.lineTo(-hw+r,hh);sh.quadraticCurveTo(-hw,hh,-hw,hh-r);sh.lineTo(-hw,-hh+r);sh.quadraticCurveTo(-hw,-hh,-hw+r,-hh);
   const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:d2,bevelEnabled:false,curveSegments:6}),typeof c==='string'?pl(c):c);m.position.set(x,y,z-d2/2);(p||q).add(m);return m};
  const txt=(t,c,bg,wd,hd)=>{const k=document.createElement('canvas');k.width=256;k.height=96;const x=k.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,256,96);x.fillStyle=c;x.font='600 46px sans-serif';x.fillText(t,58,64);x.fillRect(22,30,26,26);
   const tx=new THREE.CanvasTexture(k);tx.colorSpace=THREE.SRGBColorSpace;return new THREE.Mesh(new THREE.PlaneGeometry(wd,hd),new THREE.MeshStandardMaterial({map:tx,roughness:.6}))};
  // ===== tanque de agua =====
  const TL=L*.78,TA=A*.62,TH=.95,tz=-L*.04;
  [-1,1].forEach(s2=>{box(.1,TH,TL,pl(BL),s2*(TA/2-.05),TH/2+.12,tz,q);box(TA,TH,.1,pl(BL),0,TH/2+.12,tz+s2*(TL/2-.05),q);   // paredes blancas del tanque
   box(.18,.07,TL+.12,pl(GRC),s2*(TA/2),TH+.15,tz,q);box(TA+.12,.07,.18,pl(GRC),0,TH+.15,tz+s2*(TL/2),q)});                // canto superior (marco)
  box(TA,.2,TL,pl('#2c3136'),0,.22,tz,q);box(TA+.06,.12,TL+.06,pl(NG),0,.06,tz,q);                                         // fondo y zoclo negro
  const ag=new THREE.Mesh(new THREE.PlaneGeometry(TA-.2,TL-.2),new THREE.MeshStandardMaterial({color:'#7fb0c8',roughness:.15,metalness:.1,transparent:true,opacity:.8}));ag.rotation.x=-Math.PI/2;ag.position.set(0,TH-.12,tz);q.add(ag);
  for(let i=0;i<Math.floor(TL/.35);i++)box(TA-.3,.12,.025,pl('#5d6166'),0,TH-.01,tz-TL/2+.3+i*.35,q);            // rejilla (slats)
  for(let i=0;i<Math.floor(TL/.9);i++)[-1,1].forEach(s=>{const h=grupo(q,s*(TA/2+.06),TH-.05,tz-TL/2+.5+i*.9);box(.05,.22,.06,pl(NG),0,0,0,h);box(.14,.05,.06,pl(NG),s*.05,-.12,0,h)});   // ganchos negros del canto
  const lg=txt('Flow','#ffffff','#2b7f8e',1.1,.42);lg.position.set(TA/2+.01,.55,tz+TL/2-.9);lg.rotation.y=Math.PI/2;q.add(lg);
  box(.02,.75,1.4,pl(TE),TA/2+.005,.55,tz+TL/2-.9,q);lg.position.x=TA/2+.02;
  // rieles a los lados del tanque
  [-1,1].forEach(s=>{const x=s*(TA/2+.75);box(.5,.22,TL+1.6,pl('#5f656b'),x,.11,tz,q);box(.08,.06,TL+1.4,metal('#c9ced4'),x,.25,tz,q);
   const fu=new THREE.Mesh(new THREE.BoxGeometry(.3,.12,TL+1.4),pl(NG));fu.position.set(x,.33,tz);q.add(fu)});
  // ===== puente (gantry) con columnas trapezoidales =====
  const pu=grupo(q,0,0,0);
  [-1,1].forEach(s=>{const x=s*(TA/2+.75);const sh=new THREE.Shape();sh.moveTo(-.95,0);sh.lineTo(.95,0);sh.lineTo(.55,2.1);sh.lineTo(-.55,2.1);sh.lineTo(-.95,0);
   const pa=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.7,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3}),pl(GR));pa.rotation.y=Math.PI/2;pa.position.set(x-.35,.38,0);pu.add(pa);
   rbox(1.0,.95,.85,.18,GR,x,2.95,0,pu);                                            // remate redondeado arriba
   box(.95,.4,2.1,pl(GR),x,.42,0,pu);box(.1,.12,.5,pl(NG),x+s*.48,.5,0,pu);         // carro sobre el riel
   const ad=new THREE.Mesh(new THREE.PlaneGeometry(.18,.16),new THREE.MeshBasicMaterial({color:'#F2C200'}));ad.position.set(x+s*.42,1.6,.36);pu.add(ad);
   const pz=new THREE.Mesh(new THREE.BoxGeometry(.55,.22,.4),pl(GRC));pz.position.set(x,.55,s*-.95-.3);pu.add(pz)});
  const span=TA+1.5;box(span,.55,.5,pl(BL),0,2.55,-.05,pu);box(span,.1,.52,pl(GRC),0,2.86,-.05,pu);
  for(let i=0;i<18;i++)box(span*.9/18*.7,.4,.04,pl(NG),-span*.45+i*span*.9/17,2.55,.22,pu);   // fuelle negro
  // ===== carro del eje Z con cubierta teal curva =====
  const car=grupo(pu,0,0,0);
  {const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(.5,0);sh.quadraticCurveTo(.62,.9,.48,2.05);sh.lineTo(.12,2.15);sh.quadraticCurveTo(.05,1.2,0,0);
   const cu=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.5,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2}),pl(TE));cu.position.set(-.25,1.7,.18);cu.rotation.y=-Math.PI/2;car.add(cu)}
  box(.55,1.1,.35,pl('#2d3238'),0,2.3,.38,car);
  const zx=grupo(car,0,0,.45);box(.16,.9,.16,metal('#c9ced4'),0,1.75,0,zx);cyl(.11,.35,metal('#b7bcc2'),0,1.3,0,null,zx);   // eje Z y cuerpo de la válvula
  const man=cyl(.08,.04,'#f4f4f4',.13,1.42,0,'x',zx);cyl(.035,.25,'#2a2e33',0,1.06,0,null,zx);                                 // manómetro y boquilla
  const tol=new THREE.Mesh(new THREE.ConeGeometry(.12,.25,12),pl('#3a3f45'));tol.rotation.x=Math.PI;tol.position.set(-.18,1.55,0);zx.add(tol);
  const chorro=cyl(.015,.6,'#d9f1ff',0,.72,0,null,zx);chorro.material.transparent=true;chorro.material.opacity=.7;
  const sp=[];for(let i=0;i<10;i++){const c=new THREE.Mesh(new THREE.SphereGeometry(.03,6,6),new THREE.MeshBasicMaterial({color:'#e8f6ff',transparent:true,opacity:.8}));zx.add(c);sp.push({c,a:Math.random()*6.28})}
  // línea de alta presión: cuello de ganso desde la columna trasera
  const hp=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-span/2+.2,3.3,0),new THREE.Vector3(-span/4,4.4,.1),new THREE.Vector3(-.3,4.1,.3),new THREE.Vector3(0,3.0,.45)]),30,.035,8),metal('#d5d9de'));pu.add(hp);
  // cadena portacables sobre el puente
  for(let i=0;i<14;i++)box(.16,.1,.14,pl(NG),-span*.45+i*.22,2.98,-.18,pu);
  // ===== bomba intensificadora, consola y alberca de abrasivo =====
  const by=grupo(q,TA/2+1.9,0,tz+TL/2+.4);rbox(1.4,1.6,2.4,.12,BL,0,.95,0,by);box(1.42,.35,2.42,pl(TE),0,.35,0,by);box(.02,.7,1,pl('#2d3238'),.71,1.15,0,by);
  const lb=txt('Flow','#2b7f8e','#e4e7ea',.9,.34);lb.position.set(.72,1.55,.5);lb.rotation.y=Math.PI/2;by.add(lb);box(1.2,.1,2.2,pl(GRC),0,1.8,0,by);
  const cs=grupo(q,-(TA/2+1.7),0,tz+TL*.25);cyl(.07,1.1,'#5f656b',0,.55,0,null,cs);box(.75,.55,.12,pl('#2d3238'),0,1.35,0,cs);box(.62,.4,.02,new THREE.MeshBasicMaterial({color:'#5aa7c8'}),0,1.38,.07,cs);box(.7,.08,.3,pl(GRC),0,1.06,.12,cs);
  const ab=grupo(q,TA/2+1.8,0,tz-TL/2+.8);cyl(.45,.9,'#c9ced4',0,1.45,0,null,ab);const co=new THREE.Mesh(new THREE.ConeGeometry(.45,.5,18),metal('#c9ced4'));co.rotation.x=Math.PI;co.position.set(0,.75,0);ab.add(co);
  [-1,1].forEach(a=>[-1,1].forEach(b=>cyl(.03,1.5,'#5f656b',a*.35,.75,b*.35,null,ab)));
  ANIM.push(t=>{pu.position.z=tz+Math.sin(t/4200+f)*(TL/2-1);car.position.x=Math.sin(t/1700+f)*(TA/2-.5);
   const on=Math.sin(t/900+f)>-.3;chorro.visible=on;sp.forEach((p,i)=>{p.c.visible=on;const k=((t/300)+i/10)%1;p.c.position.set(Math.cos(p.a)*k*.25,.45+k*.12-k*k*.2,Math.sin(p.a)*k*.25)})})}
 function estructuras(g,w,d){for(let i=0;i<3;i++){const z=-d/2+2+i*3.6;[-w*.38,-w*.1,w*.18,w*.42].forEach(x=>{box(.12,1,.9,'#F2A900',x,.5,z,g)});
   const b=box(w*.92,.55,.6,'#9aa3ab',0,1.25,z,g);box(w*.85,.35,.35,'#b6bdc4',0,1.7,z,g)}
  box(2.2,1.1,1.4,'#F2B705',w*.38,.55,d*.42,g);cyl(.35,.35,'#1d1f23',w*.38-.8,.35,d*.42-.75,'x',g)}
 function dobladora(g,w,d,_,m){const c=(m&&m.c)||'#2c5a8f',L=Math.max(w,d),A=Math.min(w,d),q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;fr(q,.3,1,0,2.2,A*.3,1,.8);const f=(fase+=.8);const am='#F2B705',ng='#1d1d1d';
  box(L+1.2,.25,A+2.2,'#6c6f74',0,.12,.3,q);                                                     // base de concreto
  [-1,1].forEach(s=>{const x=s*(L/2-.35);box(.7,5.2,A*.95,c,x,2.85,-.1,q);box(.72,1.3,.5,'#1f2a38',x,2.9,A*.38,q);   // costados con garganta
   const cl=grupo(q,s*(L/2-1.1),0,-.2);cyl(.62,1.9,c,0,6.2,0,null,cl);cyl(.75,.25,c,0,5.3,0,null,cl);cyl(.32,.7,metal('#d5d9de'),0,4.9,0,null,cl);box(.9,.6,.7,c,0,4.6,0,cl)});
  box(L-.6,2.6,.45,c,0,3.7,A*.32,q);                                                              // delantal superior
  const sg=box(1.3,.8,.04,am,-L*.32,4.3,A*.32+.25,q);box(1.8,1.1,.05,'#f2f2f2',L*.2,3.6,A*.32+.25,q);
  const ram=grupo(q,0,0,0);box(L-1,.55,.4,c,0,2.2,A*.32,ram);for(let i=0;i<26;i++)box(L/26*.6,.22,.02,i%2?ng:am,-L/2+.8+i*(L-1.6)/25,2.05,A*.32+.21,ram);
  box(L-1.1,.25,.12,metal('#c9ced4'),0,1.85,A*.3,ram);                                            // punzón
  box(L-.5,1.6,.9,c,0,.9,A*.25,q);box(L-1.2,.2,.18,metal('#c9ced4'),0,1.75,A*.3,q);               // bancada y matriz
  const gu=grupo(q,0,1.25,A*.25+.75);gu.rotation.x=-.25;box(L-.6,.9,.08,am,0,0,0,gu);for(let i=0;i<18;i++){const r=box(.18,1,.02,ng,-L/2+.8+i*(L-1.6)/17,0,.05,gu);r.rotation.z=.5}
  box(L-1.4,.12,.12,'#5f656d',0,2.1,-A*.3,q);[-1,1].forEach(s=>box(.12,.8,.12,'#5f656d',s*L*.25,1.7,-A*.3,q));   // tope trasero
  const pe=grupo(q,L*.1,0,A*.25+1.6);box(.5,.3,.6,'#b3202a',0,.15,0,pe);box(.06,.9,.06,'#b3202a',0,.6,-.25,pe);    // pedal
  box(.8,2.2,.6,c,L/2+.6,1.1,.2,q);box(.5,.4,.02,'#1f2328',L/2+.6,1.6,.51,q);                     // gabinete de control
  const la=grupo(q,0,1.86,A*.3);box(L*.62,.02,.5,metal('#8e949b'),0,0,.0,la);const ala=grupo(la,0,0,.25);box(L*.62,.02,.9,metal('#8e949b'),0,0,.45,ala);
  [-1,1].forEach(s=>{const bl=grupo(q,s*(L/2-.1),0,A*.25+1.05);box(.08,1.6,.08,'#F2B705',0,1.3,0,bl);for(let i=0;i<8;i++)box(.085,.05,.085,'#1d1d1d',0,.6+i*.18,0,bl);box(.02,1.2,.02,'#c0262d',-s*.05,1.3,.0,bl)});
  for(let i=0;i<4;i++)box(.1,.25,.15,'#c0262d',-L*.3+i*L*.2,2.25,-A*.3+.12,q);
  ANIM.push(t=>{const k=Math.max(0,Math.sin(t/1600+f));ram.position.y=-.3*k;ala.rotation.x=-k*.6});}
 function tornodort(g,w,d){const q=grupo(g);q.rotation.y=Math.PI;const f=(fase+=.4);const G='#8a8f94',GO='#6d7277',P='#4d5156';
  const R=2.75,zH=-d/2+1.9,zP=zH+2.1,Hc=2.45;fr(q,1,.9,0,2,zP+1,1,1);
  // fosa frente al plato
  const fo=new THREE.Mesh(new THREE.PlaneGeometry(w*.75,3),mat('#1f2226'));fo.rotation.x=-Math.PI/2;fo.position.set(-.3,.03,zP);q.add(fo);
  [-1,1].forEach(s=>box(.2,.14,3.2,'#F2C200',-.3+s*w*.38,.07,zP,q));
  // cabezal
  box(3.4,4.3,3.2,G,-.4,2.15,zH-.3,q);box(3.6,.25,3.4,GO,-.4,4.35,zH-.3,q);box(2.6,1.6,.3,GO,-.4,2.6,zH+1.35,q);
  for(let i=0;i<3;i++){cyl(.28,.12,G,1.36,1.2+i*.75,zH-.9+i*.4,'x',q);cyl(.05,.35,'#1d1f23',1.5,1.2+i*.75,zH-.9+i*.4,'x',q)}
  box(.04,.35,1.1,'#dfe3e7',1.33,3.5,zH-.4,q);box(.04,.12,.9,'#1f2a38',1.36,3.5,zH-.4,q);                 // placa Deutschland Dortmund
  cyl(.7,.6,G,-.4,Hc,zH+1.5,'z',q);
  // plato de 5 m con ranuras y 4 mordazas
  const fp=grupo(q,-.4,Hc,zP);const di=cyl(R,.4,null,0,0,0,'z',fp);di.material=metal('#5d6166');cyl(.22,.42,'#111',0,0,0,'z',fp);
  for(let k=0;k<16;k++){const a=k*Math.PI/8;const sl=box(.07,R*.62,.02,'#1d1f23',Math.cos(a)*R*.55,Math.sin(a)*R*.55,.21,fp);sl.rotation.z=a-Math.PI/2}
  for(let k=0;k<4;k++){const a=k*Math.PI/2+Math.PI/4;const rl=grupo(fp,0,0,.22);rl.rotation.z=a;box(R*.95,.42,.14,'#9aa0a6',R*.5,0,.05,rl);cyl(.07,R*.8,metal('#c9ced4'),R*.5,0,.14,'x',rl);
   const j=box(.5,.55,.5,'#3a3e44',R*.62,0,.35,rl);for(let b=0;b<3;b++)box(.08,.08,.06,'#c9ced4',R*.62-.15+b*.15,.2,.62,rl)}
  // bancada larga con guías, placas de piso a los lados
  const bz0=zH+2.6,bl=d/2-bz0;box(2.4,.9,bl,GO,-.4,.45,bz0+bl/2,q);[-.7,.7].forEach(x=>box(.22,.08,bl,metal('#d5d9de'),-.4+x,.94,bz0+bl/2,q));
  [-1,1].forEach(s=>{box(1.8,.06,bl,'#7d8287',-.4+s*2.3,.03,bz0+bl/2,q);for(let i=0;i<Math.floor(bl/1.2);i++)box(1.7,.02,.06,'#2b2f36',-.4+s*2.3,.07,bz0+.6+i*1.2,q)});
  // carro portaherramientas
  const car=grupo(q,0,0,0);box(2.8,.7,1.8,G,-.4,1.3,0,car);box(1.4,.5,1.2,GO,-.9,1.9,0,car);box(.5,.4,.5,'#2b2f36',-1.4,2.3,0,car);box(.9,.12,.12,'#d5d9de',-1.9,2.3,0,car);
  cyl(.3,.08,'#9aa0a8',1.05,1.3,.4,'x',car);cyl(.2,.08,'#9aa0a8',1.05,1.6,-.4,'x',car);
  // contrapunto
  box(2,1.8,1.8,G,-.4,1.85,d/2-1.2,q);cyl(.25,1.2,metal(),-.4,Hc,d/2-2.4,'z',q);
  // consola de mando
  const co=grupo(q,1.9,0,zH+3.2);cyl(.06,1.6,'#2b2f36',0,.8,0,null,co);box(.7,.9,.35,'#c3c7cc',0,1.8,0,co);box(.5,.3,.02,'#1f2328',0,1.95,.18,co);
  // pieza montada en el plato: rueda/brida grande con su barreno y nervaduras
  const rw=grupo(fp,0,0,.45);cyl(R*.72,.7,metal('#6f767e'),0,0,.35,'z',rw);cyl(R*.3,.72,'#2b2f36',0,0,.35,'z',rw);cyl(R*.34,.74,metal('#9aa0a8'),0,0,.35,'z',rw).scale.set(1,1,1);cyl(R*.3,.76,'#24272b',0,0,.35,'z',rw);
  for(let k=0;k<12;k++){const a=k*Math.PI/6;cyl(.08,.05,'#2b2f36',Math.cos(a)*R*.55,Math.sin(a)*R*.55,.72,'z',rw)}
  const bu=grupo(car,-.4,Hc-1.0,-.9);box(.5,.35,.5,'#2b2f36',0,1.0,0,bu);box(.12,.12,1.1,metal('#9aa0a8'),0,1.0,-.75,bu);box(.06,.06,.08,'#f2c200',0,1.0,-1.33,bu);
  virutas(q,40,-.4,.08,zP,w*.6,2.4,'#b9b3a6');
  const pf=grupo(q,2.6,0,zP+1.6);box(1.4,.06,2.2,'#6b7077',0,.9,0,pf);[-1,1].forEach(a=>[-1,1].forEach(b=>box(.06,.9,.06,'#3a3e44',a*.65,.45,b*1.05,pf)));
  [-1,1].forEach(b=>{box(.04,1.0,.04,'#F2B705',-.68,1.4,b*1.05,pf);box(.04,1.0,.04,'#F2B705',.68,1.4,b*1.05,pf)});box(.04,.04,2.1,'#F2B705',.68,1.88,0,pf);box(.04,.04,2.1,'#F2B705',.68,1.4,0,pf);box(1.4,.04,.04,'#F2B705',0,1.88,1.05,pf);
  for(let i=0;i<5;i++)box(.6,.04,.22,'#6b7077',1.0+i*.0,.18*i+.1,-1.4+i*.0-.22*i,pf);
  gabinete(q,1.2,2.0,.6,2.4,0,zH-1.0,'#c3c7cc');
  const ch=chispas(q,22,'#cfc8b8');
  ANIM.push(t=>{fp.rotation.z+=.012;const zc=bz0+1.42+.04*Math.sin(t/900+f);car.position.z=zc;bu.position.x=-.4+Math.sin(t/5000+f)*.9;mueveChispas(ch,t,-.8+bu.position.x,Hc,zP+1.25,.35,true)});}
 function fresatitan(g,w,d){const f=(fase+=.9),V='#5f8f7a',VO='#3f6a58',AM='#F2B705',NG='#1d1f23';fr(g,.55,1,-w*.1,1.8,0,.9,1.1);
  const ac=metal('#c9ced4');
  // ===== placas de piso con ranuras en T y la pieza (carcasa) con su barreno =====
  [-1,1].forEach(k=>{const z=k*d*.22;box(w*.56,.95,d*.42,'#6f7a76',-w*.18,.47,z,g);for(let i=0;i<8;i++)box(w*.54,.025,.07,'#2b2f36',-w*.18,.96,z-d*.19+i*d*.054,g);
   for(let i=0;i<4;i++)box(.05,.6,.05,'#9aa0a8',-w*.43+i*w*.17,.6,z+d*.205,g)});
  const pz=grupo(g,-w*.22,0,0);
  {const cuerpo=box(2.6,2.2,3.2,'#7c6040',0,2.05,0,pz);box(2.8,.25,3.4,'#6b5236',0,.98,0,pz);
   const aro=new THREE.Mesh(new THREE.TorusGeometry(.62,.16,14,36),metal('#b9bfc6'));aro.rotation.y=Math.PI/2;aro.position.set(1.31,2.15,0);pz.add(aro);
   const hueco=new THREE.Mesh(new THREE.CircleGeometry(.6,32),mat('#1b1d21'));hueco.rotation.y=Math.PI/2;hueco.position.set(1.32,2.15,0);pz.add(hueco);
   [-1,1].forEach(s=>[-1,1].forEach(t=>{box(.35,.25,.5,'#3a3e44',s*1.25,1.1,t*1.5,pz);cyl(.05,.5,'#c9ced4',s*1.25,1.35,t*1.5,null,pz)}));   // bridas de sujeción
   box(.3,.6,3.2,'#6b5236',-1.2,2.6,0,pz)}
  // ===== bancada (runway) de la columna con guías, cremallera y cubiertas telescópicas =====
  const bx=w*.3;box(2.4,.45,d*.96,VO,bx,.22,0,g);[-.62,.62].forEach(x=>box(.22,.12,d*.94,ac,bx+x,.5,0,g));box(.08,.1,d*.94,metal('#8d939b'),bx-.2,.52,0,g);
  for(let i=0;i<10;i++)box(1.5,.08,.08,'#2b2f36',bx,.48,-d*.47+i*d*.104,g);
  // ===== columna móvil =====
  const col=grupo(g,bx,0,0);
  box(2.2,.5,2.6,VO,0,.75,0,col);box(1.9,6.2,2,V,0,3.9,0,col);box(2,.25,2.1,VO,0,7.1,0,col);
  box(.5,5.6,.5,'#4c7a66',.95,3.8,-.85,col);                                                    // caja del contrapeso
  [-.55,.55].forEach(z=>box(.12,5.6,.14,ac,-.97,3.9,z,col));                                       // guías verticales
  box(.9,.6,.9,'#4b5563',0,7.5,.3,col);cyl(.3,.6,'#5b6473',.55,7.5,.3,'x',col);                    // motor de elevación
  for(let i=0;i<16;i++){box(.45,.05,.05,'#d0d3d6',1,.9+i*.36,.95,col)}[0,.42].forEach(o=>box(.05,5.9,.05,'#d0d3d6',.78+o,3.8,.95,col));   // escalera
  const ca=grupo(col,1.02,0,-.2);for(let i=0;i<18;i++)box(.16,.18,.26,NG,0,1+i*.3,0,ca);           // cadena portacables vertical
  // ===== cabezal con carnero (ram), husillo y herramienta =====
  const cab=grupo(col,0,3.2,0);
  box(2.3,1.7,2.3,V,-.55,0,0,cab);box(2.32,.12,2.32,VO,-.55,.88,0,cab);box(.9,.8,.9,'#4b5563',-.4,1.3,.3,cab);cyl(.34,.9,'#5b6473',-.4,1.3,-.35,'z',cab);  // motor principal
  for(let i=0;i<6;i++)box(.03,.5,.6,'#3e4a5c',-.75+i*.12,1.3,.3,cab);
  const ram=grupo(cab,0,0,0);box(2.4,.75,.75,'#6f9a87',-2.2,0,0,ram);box(.1,.8,.8,VO,-3.35,0,0,ram);
  const hus=grupo(ram,-3.45,0,0);{const h1=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.7,24),ac);h1.rotation.z=Math.PI/2;h1.position.x=-.35;hus.add(h1);
   const bar=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,1.4,20),metal('#e1e5ea'));bar.rotation.z=Math.PI/2;bar.position.x=-1.3;hus.add(bar);
   const ins=new THREE.Mesh(new THREE.BoxGeometry(.12,.08,.08),mat(AM));ins.position.set(-1.95,.17,0);hus.add(ins);
   const ins2=new THREE.Mesh(new THREE.BoxGeometry(.12,.08,.08),mat(AM));ins2.position.set(-1.95,-.17,0);hus.add(ins2)}
  // plataforma del operador con barandal amarillo y consola
  const pla=grupo(cab,.6,-.95,1.35);box(1.8,.08,1.2,'#5f656b',0,0,0,pla);
  [[-.9,0],[.9,0]].forEach(([x])=>{box(.05,1.05,.05,AM,x,.52,.58,pla);box(.05,1.05,.05,AM,x,.52,-.58,pla)});box(1.85,.06,.06,AM,0,1.05,.58,pla);box(.06,.06,1.2,AM,.9,1.05,0,pla);box(.06,.06,1.2,AM,-.9,1.05,0,pla);box(1.85,.06,.06,AM,0,.55,.58,pla);
  const con=grupo(pla,-.5,0,.2);cyl(.04,.9,'#2b2f36',0,.45,0,null,con);box(.55,.45,.22,'#d9dce0',0,1.05,0,con);box(.42,.25,.02,new THREE.MeshBasicMaterial({color:'#4cc38a'}),0,1.1,.12,con);
  // luz de trabajo, refrigerante y rebaba
  const lz=new THREE.PointLight('#fff2d6',1.2,7,1.6);lz.position.set(-3.2,.6,.6);cab.add(lz);
  const ref=cyl(.025,.8,'#9fe0ff',-3.6,-.3,.3,null,cab);ref.rotation.z=.6;ref.material.transparent=true;ref.material.opacity=.6;
  const reb=[];for(let i=0;i<16;i++){const c=new THREE.Mesh(new THREE.BoxGeometry(.05,.015,.03),metal('#d9c39a'));g.add(c);reb.push({c,a:Math.random()*6.28,v:.5+Math.random()})}
  // cadena portacables horizontal y gabinete eléctrico
  const chb=grupo(g,bx+1.35,.55,0);const ch=[];for(let i=0;i<22;i++){const e=box(.24,.16,.3,NG,0,0,0,chb);ch.push(e)}
  box(1,2,.8,'#d9dce0',w*.46,1,d*.43,g);box(.7,.35,.02,'#1f2328',w*.46,1.5,d*.43+.41,g);box(.15,.15,.02,'#33d17a',w*.46+.25,1.85,d*.43+.41,g);
  ANIM.push(t=>{const zc=Math.sin(t/7000+f)*d*.04;col.position.z=zc;
   const ciclo=(t/9000+f)%1, entra=ciclo<.45?ciclo/.45:ciclo<.55?1:1-(ciclo-.55)/.45;   // avanza dentro del barreno y regresa
   cab.position.y=3.2+Math.sin(t/12000+f)*.08-1.05;ram.position.x=-.2-entra*1.1;hus.rotation.x=t/60;
   const corta=entra>.6;lz.intensity=corta?1.6:.6;ref.visible=corta;
   const hx=bx-.55-2.2-3.45-.2-entra*1.1-1.9;reb.forEach((p,i)=>{p.c.visible=corta;const k=((t/500*p.v)+i/16)%1;p.c.position.set(hx+Math.cos(p.a)*k*.6+.4,cab.position.y-.1-k*1.6,zc+Math.sin(p.a)*k*.8);p.c.rotation.set(t/100+i,i,t/80)});
   ch.forEach((e,i)=>{const L2=d*.45,pz2=zc;const u=i/21;const x=0,zz=-L2+u*(L2+pz2)*1.0;e.position.set(0,.12+(u>0.92?(u-.92)*3:0),Math.min(zz,pz2))})})}
 function mesa(g,w,d){const f=(fase+=.55);const q=grupo(g,-w*.1,0,0);
  box(5.5,.16,2.6,metal('#6b7077'),0,.95,0,q);for(let a=0;a<10;a++)for(let b=0;b<4;b++)cyl(.03,.162,'#1d1f23',-2.4+a*.53,.95,-.9+b*.6,null,q);
  [-1,1].forEach(x=>[-1,1].forEach(z=>box(.16,.9,.16,'#3a3e44',x*2.5,.45,z*1.1,q)));box(5.2,.08,2.3,'#3a3e44',0,.25,0,q);
  // pieza en fabricación: marco de vigas IPR con atiesadores
  const pz=grupo(q,-.3,1.03,0);const ipr=(l,x,z,rz)=>{const v=grupo(pz,x,0,z);v.rotation.y=rz||0;box(l,.025,.22,metal('#7b848c'),0,.0,0,v);box(l,.025,.22,metal('#7b848c'),0,.3,0,v);box(l,.3,.02,metal('#7b848c'),0,.15,0,v);return v};
  ipr(3.6,0,-.8);ipr(3.6,0,.8);ipr(1.6,-1.7,0,Math.PI/2);ipr(1.6,1.7,0,Math.PI/2);ipr(1.6,0,0,Math.PI/2);for(let i=0;i<4;i++)box(.02,.28,.18,metal('#8d939b'),-1.2+i*.8,.15,-.8,pz);
  [-1,1].forEach(s=>{const cl=grupo(q,s*1.6,1.0,-1.2);box(.05,.35,.05,'#c0262d',0,.15,0,cl);box(.2,.04,.05,'#c0262d',0,.32,0,cl)});
  const c=mat('#C0262D');c.transparent=true;c.opacity=.75;box(.05,1.9,2.4,c,w*.42,1.0,0,g);box(2.2,1.9,.05,c,w*.32,1.0,-d*.42,g);
  [[w*.42,1.2],[w*.42,-1.2],[w*.32+1.1,-d*.42],[w*.32-1.1,-d*.42]].forEach(([x,z])=>cyl(.03,2.1,'#6b7077',x,1.05,z,null,g));
  maqSoldar(g,w*.3,d*.25,-Math.PI/2);maqSoldar(g,-w*.42,-d*.3,Math.PI/2,'#2f5f9e');
  cyl(.13,1.5,'#3f8a4f',w*.4,.75,-d*.25,null,g);cyl(.13,1.5,'#9aa0a8',w*.4,.75,-d*.25+.35,null,g);cyl(.04,.1,'#c9ced4',w*.4,1.55,-d*.25,null,g);
  box(.9,1.4,.6,'#c4362f',-w*.42,.7,d*.32,g);for(let i=0;i<4;i++)box(1.6,.05,1.1,metal(i%2?'#7b848c':'#8e949b'),-w*.25,.05+i*.05,-d*.38,g);
  box(.3,.12,.1,'#2b6fb3',.8,1.1,.9,q);cyl(.07,.02,metal('#c9ced4'),.95,1.1,.9,'x',q);
  const pl=new THREE.PointLight('#bfe3ff',0,4,1.5);pl.position.set(.4,1.6,.8);q.add(pl);const ar=new THREE.Mesh(new THREE.SphereGeometry(.04,8,6),new THREE.MeshBasicMaterial({color:'#eaf6ff'}));ar.position.set(.4,1.33,.8);q.add(ar);const ch=chispas(q,16,'#ffb347');
  ANIM.push(t=>{const on=((t/2600+f)%1)<.6;pl.intensity=on?1+Math.random():0;ar.visible=on;mueveChispas(ch,t,.4,1.33,.8,.35,on)});
 }
 function pintura(g,w,d){const f=(fase+=.4);const t=mat('#dfe6ee');t.transparent=true;t.opacity=.45;box(w*.9,3.2,.08,t,0,1.6,-d*.45,g);[-1,1].forEach(s=>box(.08,3.2,d*.9,t,s*w*.45,1.6,0,g));
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(w*.88,d*.88),mat('#55708a'));fl.rotation.x=-Math.PI/2;fl.position.y=.035;g.add(fl);
  for(let i=0;i<Math.floor(w*.8/1.1);i++)for(let j=0;j<2;j++){box(1.0,1.2,.04,'#e9e2c4',-w*.4+.55+i*1.1,.9+j*1.3,-d*.44,g);box(1.0,.03,.05,'#9aa0a8',-w*.4+.55+i*1.1,.3+j*1.3,-d*.43,g)}  // muro de filtros
  [-w*.2,w*.2].forEach(x=>{box(.12,1,.12,'#F2A900',x,.5,-.6,g);box(.12,1,.12,'#F2A900',x,.5,.6,g);box(.3,.12,1.5,'#F2A900',x,1,0,g)});
  const pz=grupo(g,0,1.08,0);box(w*.5,.3,.25,'#2f5f9e',0,.15,-.5,pz);box(w*.5,.3,.25,'#2f5f9e',0,.15,.5,pz);for(let i=0;i<5;i++)box(.2,.28,1.0,'#2f5f9e',-w*.22+i*w*.11,.15,0,pz);   // estructura recién pintada
  for(let i=0;i<4;i++)cyl(.22,.5,['#c0262d','#2f5f9e','#F2C200','#e8e8e8'][i],w*.32,.25,-d*.3+i*.6,null,g);
  const co=grupo(g,-w*.33,0,d*.3);cyl(.25,.9,'#c0262d',0,.35,0,'x',co);box(.35,.3,.3,'#3a3e44',0,.85,0,co);[-1,1].forEach(s=>cyl(.08,.06,'#1d1d1d',s*.35,.08,.2,'x',co));
  const pt=grupo(g,-w*.15,0,d*.2);cyl(.16,.4,metal('#c9ced4'),0,.2,0,null,pt);cyl(.03,.25,'#2b2f36',0,.5,0,null,pt);
  const ma=new THREE.Mesh(new THREE.TorusGeometry(.6,.02,6,20,Math.PI*1.2),mat('#1d1d1d'));ma.rotation.x=Math.PI/2;ma.position.set(-w*.1,.03,d*.12);g.add(ma);
  const rk=grupo(g,w*.33,0,d*.25);[-1,1].forEach(s=>box(.08,2,.08,'#6b7077',s*.8,1,0,rk));for(let i=0;i<4;i++){box(1.7,.04,.5,'#6b7077',0,.4+i*.45,0,rk);box(.5,.08,.3,['#c0262d','#2f5f9e','#F2C200','#2f6b3a'][i],-.3+i*.15,.46+i*.45,0,rk)}
  const mist=[];const mm=new THREE.MeshBasicMaterial({color:'#5a7fb8',transparent:true,opacity:.25});for(let i=0;i<20;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.06,6,5),mm);g.add(s);mist.push({s,a:Math.random()*6,v:.5+Math.random()})}
  ANIM.push(t=>{const x0=Math.sin(t/3000+f)*w*.2;mist.forEach((m,i)=>{const k=((t/900*m.v)+i/20)%1;m.s.position.set(x0+Math.cos(m.a)*k*.4,1.9-k*.5,.9-k*.9+Math.sin(m.a)*k*.2);m.s.scale.setScalar(.5+k*1.5)})});
 }
 function armadop(g,w,d){const f=(fase+=.5);const q=grupo(g,0,0,0);box(7,.18,3.4,metal('#6b7077'),0,1,0,q);[-1,0,1].forEach(x=>[-1,1].forEach(z=>box(.18,.95,.18,'#3a3e44',x*3.2,.47,z*1.45,q)));box(6.6,.1,3,'#3a3e44',0,.25,0,q);
  const pz=grupo(q,0,1.09,0);[-1,1].forEach(s=>box(6,.3,.25,metal('#7b848c'),0,.15,s*1.2,pz));for(let i=0;i<6;i++)box(.2,.28,2.2,metal('#8e949b'),-2.7+i*1.08,.14,0,pz);
  [-2.4,0,2.4].forEach(x=>{box(.25,1.6,.25,metal('#7b848c'),x,1.1,-1.2,pz);box(.25,1.6,.25,metal('#7b848c'),x,1.1,1.2,pz)});box(5.2,.25,.25,metal('#7b848c'),0,1.9,-1.2,pz);box(5.2,.25,.25,metal('#7b848c'),0,1.9,1.2,pz);
  for(let i=0;i<4;i++){const di=box(.08,1.9,.08,metal('#8e949b'),-1.2+i*.8,1.05,-1.2,pz);di.rotation.z=i%2?.6:-.6}
  maqSoldar(g,-w*.3,d*.25,0);maqSoldar(g,w*.3,d*.25,Math.PI,'#2f5f9e');cyl(.13,1.5,'#3f8a4f',-w*.38,.75,-d*.3,null,g);cyl(.13,1.5,'#9aa0a8',-w*.38+.35,.75,-d*.3,null,g);cajonera(g,w*.38,-d*.35,0);
  for(let i=0;i<5;i++)box(2.2,.06,1.2,metal(i%2?'#7b848c':'#8e949b'),w*.2,.06+i*.06,-d*.35,g);
  const pl=new THREE.PointLight('#bfe3ff',0,5,1.5);pl.position.set(1.2,2.4,1.2);q.add(pl);const ch=chispas(q,18,'#ffb347');
  ANIM.push(t=>{const on=((t/2400+f)%1)<.6;pl.intensity=on?1.2+Math.random():0;mueveChispas(ch,t,1.2,2.1,1.2,.4,on)});
 }
 function nave(g,w,d){}
 function arcosum(g,w,d){const f=(fase+=.7),AZ='#2a5ca8',AZO='#1f4680',AM='#F2B705',NG='#1d1d1d',AC=metal('#7d858f'),ACO=metal('#4a5059');
  const perfil=(L,x,y,z,ax,c)=>{const q=grupo(g,x,y,z);if(ax==='z')q.rotation.y=Math.PI/2;box(L,.06,.3,c||ACO,0,.17,0,q);box(L,.06,.3,c||ACO,0,-.17,0,q);box(L,.3,.05,c||ACO,0,0,0,q);return q};   // viga IPR
  const tornillos=(x,y,z,p=g)=>[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>cyl(.035,.1,'#2a2e33',x+a*.22,y+.06,z+b*.22,null,p));
  // ===== posicionador (giratorio) =====
  const px=-w*.2;                                                             // centro de la bancada
  perfil(4.2,px-.6,.17,-.7);perfil(4.2,px-.6,.17,.7);[-2.5,-.6,1.3].forEach(x=>perfil(1.4,px+x,.17,0,'z'));          // base de vigas
  box(4.4,.08,1.9,AC,px-.6,.38,0,g);                                           // placa de base
  const banco=grupo(g,px-1.3,0,0);box(2.6,.9,1.4,AZ,0,.87,0,banco);box(2.7,.08,1.5,AZO,0,1.35,0,banco);
  [-1,1].forEach(s=>box(2.4,.06,.04,AZO,0,.7,s*.71,banco));
  // motorreductor con aletas, cadena y catarinas
  const mot=grupo(banco,-.7,1.7,-.15);{const cm=new THREE.Mesh(new THREE.CylinderGeometry(.32,.32,.75,24),mat('#4b5563'));cm.rotation.z=Math.PI/2;mot.add(cm);
   for(let i=0;i<10;i++){const a2=i/10*Math.PI*2;const fin=new THREE.Mesh(new THREE.BoxGeometry(.7,.05,.03),mat('#5b6473'));fin.position.set(0,Math.cos(a2)*.33,Math.sin(a2)*.33);fin.rotation.x=a2;mot.add(fin)}
   const red=new THREE.Mesh(new THREE.BoxGeometry(.5,.55,.55),mat('#3b4a63'));red.position.set(.6,-.05,0);mot.add(red)}
  const cat1=cyl(.16,.06,'#8d939b',-.1,1.65,.45,'z',banco),cat2=cyl(.36,.06,'#8d939b',1.05,1.75,.45,'z',banco);
  const cad=grupo(banco,0,0,.47);{const L=1.17;for(let i=0;i<22;i++){const e=new THREE.Mesh(new THREE.BoxGeometry(.07,.035,.035),mat('#30353b'));cad.add(e);e.userData.i=i}}
  // flecha y chumaceras sobre pedestal de placas atornilladas (como en la foto)
  const ejeY=2.1,ex=px+1.1;
  const ped=(x)=>{const q=grupo(g,x,0,0);box(1.3,.1,1.2,AC,0,1.15,0,q);box(1.2,.1,1.1,AC,0,1.6,0,q);tornillos(0,1.6,0,q);
    [[-.5,-.45],[-.5,.45],[.5,-.45],[.5,.45]].forEach(([a2,b2])=>{cyl(.07,1.55,'#2f5fa8',a2,.78,b2,null,q);cyl(.05,.5,'#c9ced4',a2,1.4,b2,null,q)});
    box(1.5,.08,1.4,'#3a3e44',0,.04,0,q);const ch=grupo(q,0,1.65,0);box(.5,.32,.7,'#454b53',0,.16,0,ch);cyl(.2,.4,'#454b53',0,.42,0,'x',ch);return q};
  ped(ex+2.3);
  const eje=grupo(g,ex,ejeY,0),rue=new THREE.Group();eje.add(rue);
  {const pts=[[0,-.7],[.45,-.7],[.45,-.62],[1.05,-.62],[1.12,-.5],[1.22,-.5],[1.22,-.18],[1.3,-.18],[1.3,.18],[1.22,.18],[1.22,.5],[1.12,.5],[1.05,.62],[.45,.62],[.45,.7],[0,.7]].map(([r,y])=>new THREE.Vector2(r,y));
   const lg=new THREE.Mesh(new THREE.LatheGeometry(pts,56),new THREE.MeshStandardMaterial({color:'#4d555e',roughness:.4,metalness:.8,side:THREE.DoubleSide}));lg.rotation.z=Math.PI/2;rue.add(lg);
   const fl=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,4.2,28),metal('#cdd2d8'));fl.rotation.z=Math.PI/2;fl.position.x=.9;rue.add(fl);
   for(let i=0;i<8;i++){const a2=i/8*Math.PI*2;const k=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.12,8),mat('#2a2f36'));k.rotation.z=Math.PI/2;k.position.set(-.72,Math.cos(a2)*.3,Math.sin(a2)*.3);rue.add(k)}
   const cord=new THREE.Mesh(new THREE.TorusGeometry(1.3,.035,8,64),new THREE.MeshStandardMaterial({color:'#9aa3ad',roughness:.3,metalness:.9}));cord.rotation.y=Math.PI/2;rue.add(cord)}   // cordón de soldadura
  // ===== columna y pluma (manipulador) =====
  const cx=w*.33,cz=-d*.32,H=6.2;
  box(2,.12,2,AC,cx,.06,cz,g);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a2,b2])=>{const c2=box(.06,.9,.7,AM,cx+a2*.55,.5,cz+b2*.55,g);if(b2)c2.rotation.y=Math.PI/2});
  [[-.85,-.85],[-.85,.85],[.85,-.85],[.85,.85]].forEach(([a2,b2])=>cyl(.05,.1,'#2a2e33',cx+a2,.15,cz+b2,null,g));
  box(.5,H,.5,AM,cx,H/2+.1,cz,g);for(let i=0;i<8;i++)box(.52,.25,.52,NG,cx,.6+i*.8,cz,g);
  const car=grupo(g,cx,0,cz);box(.8,.8,.8,'#3a3e44',0,0,0,car);
  const br=grupo(car,0,0,0);const L=cx-ex+1.4;box(L,.45,.45,AM,-L/2+.4,0,0,br);for(let i=0;i<9;i++)box(L/9*.5,.47,.47,NG,-L+.7+i*L/9,0,0,br);box(.5,.5,.5,'#3a3e44',.55,0,0,br);
  const cab=grupo(br,-(cx-ex),0,-cz);
  box(.6,.5,.5,'#2b2f36',0,-.45,0,cab);box(.4,.55,.35,'#B3202A',0,-.95,.25,cab);                                                   // alimentador Lincoln
  const bob=new THREE.Mesh(new THREE.TorusGeometry(.4,.13,12,32),metal('#b7bcc2'));bob.position.set(0,.15,0);cab.add(bob);cyl(.12,.3,'#2b2f36',0,.15,0,'z',cab);
  const tol=new THREE.Mesh(new THREE.CylinderGeometry(.28,.1,.6,16),mat('#6b7280'));tol.position.set(.35,-.95,-.2);cab.add(tol);
  const man=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.35,-1.25,-.2),new THREE.Vector3(.2,-1.55,-.1),new THREE.Vector3(.08,-1.85,0)]),12,.04,8),mat('#30353b'));cab.add(man);
  cyl(.07,.7,'#d5d9de',0,-1.65,0,null,cab);cyl(.1,.2,'#c08a3e',0,-2.05,0,null,cab);
  const luz=new THREE.Mesh(new THREE.SphereGeometry(.14,12,12),new THREE.MeshBasicMaterial({color:'#cfe9ff'}));luz.position.set(0,-2.2,0);cab.add(luz);
  const pl=new THREE.PointLight('#9fd0ff',1.4,6,1.6);pl.position.set(0,-2.1,.3);cab.add(pl);
  const chis=[];for(let i=0;i<16;i++){const c2=new THREE.Mesh(new THREE.SphereGeometry(.03,6,6),new THREE.MeshBasicMaterial({color:'#ffb347'}));cab.add(c2);chis.push({c:c2,a:Math.random()*6.28,v:.6+Math.random()})}
  car.position.y=ejeY+1.3+2.2;                                                  // la boquilla queda sobre la rueda
  // fuente de poder Lincoln, cables, tambos de fundente y mesa de herramienta
  const fp=grupo(g,cx-.2,0,cz+1.8);box(.8,1.1,1.1,'#B3202A',0,.65,0,fp);box(.82,.1,1.12,NG,0,1.22,0,fp);box(.04,.35,.5,NG,.42,.8,0,fp);box(.9,.1,1.2,'#3a3e44',0,.05,0,fp);
  const cab2=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(cx-.2,.3,cz+1.2),new THREE.Vector3(cx-1,.05,cz+.6),new THREE.Vector3(ex+.6,.05,.9),new THREE.Vector3(ex+.6,.9,.8)]),24,.05,8),mat('#B5422A'));g.add(cab2);
  [[-w*.4,d*.32],[-w*.28,d*.38],[w*.12,d*.36]].forEach(([x,z])=>{cyl(.42,.78,'#E8641B',x,.39,z,null,g);cyl(.43,.05,NG,x,.55,z,null,g);cyl(.43,.05,NG,x,.2,z,null,g);box(.5,.14,.01,NG,x,.42,z+.43,g)});
  box(2.2,.1,1.1,metal('#6b7077'),-w*.36,.95,-d*.3,g);[-1,1].forEach(a2=>[-1,1].forEach(b2=>box(.1,.9,.1,'#3a3e44',-w*.36+a2*1,.45,-d*.3+b2*.45,g)));box(.5,.3,.3,'#E8641B',-w*.4,1.15,-d*.3,g);
  const c=mat('#C0262D');c.transparent=true;c.opacity=.75;const cort=(x,z,ry,L)=>{const q=grupo(g,x,0,z);q.rotation.y=ry;box(L,1.9,.04,c,0,1.15,0,q);box(L,.05,.05,'#2a2e33',0,2.1,0,q);[-1,1].forEach(s=>{box(.05,2.1,.05,'#2a2e33',s*L/2,1.05,0,q);box(.05,.05,.7,'#2a2e33',s*L/2,.03,0,q)})};
  cort(w*.47,d*.05,Math.PI/2,3.2);cort(w*.27,d*.46,0,3.4);cort(-w*.47,d*.15,Math.PI/2,2.6);
  ANIM.push(t=>{rue.rotation.x=-t/2600;cat1.rotation.y=t/250;cat2.rotation.y=t/560;
   cad.children.forEach(e=>{const k=((e.userData.i/22)+t/4000)%1,P=2*1.15+Math.PI*(.16+.36);let x,y;const u=k*P;
    if(u<1.15){x=-.1+u;y=1.65+.16+(u/1.15)*.2}else if(u<1.15+Math.PI*.36){const a2=(u-1.15)/.36-Math.PI/2;x=1.05+Math.cos(a2)*.36;y=1.75+Math.sin(-a2)*.36}else if(u<2.3+Math.PI*.36){const v=u-1.15-Math.PI*.36;x=1.05-v;y=1.75-.36+(v/1.15)*.2}else{const a2=(u-2.3-Math.PI*.36)/.16+Math.PI/2;x=-.1+Math.cos(a2)*.16;y=1.65+Math.sin(-a2)*.16}
    e.position.set(x,y,0)});
   const fl=.6+.4*Math.abs(Math.sin(t/55+f));luz.material.color.setHSL(.57,1,.72+.25*fl);pl.intensity=1+fl;
   chis.forEach((p,i)=>{const k=((t/600*p.v)+i/16)%1;p.c.position.set(Math.cos(p.a)*k*.9,-2.2+k*.5-k*k*1.6,Math.sin(p.a)*k*.9+.2)})})}
 function roladorach(g,w,d){const Y='#E0A21B',YO='#c48a12',AC=metal('#4d545c'),q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;fr(q,.35,1,0,1.2,0,.9,.9);const L=Math.max(w,d)*.62,f=(fase+=.5);
  // tarima amarilla y bastidor tipo cajón
  for(let i=0;i<7;i++)box(.16,.1,2.2,Y,-L/2-.6+i*(L+1.2)/6,.05,0,q);box(L+1.4,.1,.16,Y,0,.12,-1,q);box(L+1.4,.1,.16,Y,0,.12,1,q);
  box(L,.75,.12,Y,0,.55,-.45,q);box(L,.75,.12,Y,0,.55,.45,q);box(L,.1,.9,YO,0,.2,0,q);
  // costados (caballetes) con husillo y maneral en T
  [-1,1].forEach(s=>{const x=s*(L/2-.05);box(.32,1.15,.95,Y,x,1.3,0,q);const t=box(.3,.5,.55,Y,x,2.05,0,q);box(.12,.18,.14,'#2b2f36',x,1.75,.33,q);
   cyl(.045,.6,'#3a3e44',x,2.55,0,null,q);cyl(.03,1.1,'#2b2f36',x,2.85,0,'z',q);[-1,1].forEach(z=>cyl(.05,.12,'#2b2f36',x,2.85,z*.55,'x',q))});
  // tres rodillos: dos abajo, uno arriba
  const R=[[0,1.25,-.2,.15],[0,1.25,.2,.15],[0,1.6,0,.15]].map(([x,y,z,r])=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L-.2,26),AC);c.rotation.z=Math.PI/2;c.position.set(x,y,z);q.add(c);return c});
  // rodillos de perfil afuera del costado y el engrane de mando
  const ex=-L/2-.35;const pr=[[1.25,-.2],[1.25,.2],[1.6,0]].map(([y,z])=>{const gq=grupo(q,ex,y,z);cyl(.06,.5,AC,.15,0,0,'x',gq);const d1=cyl(.17,.08,metal('#8a9098'),-.12,0,0,'x',gq);cyl(.11,.12,metal('#6b7178'),-.02,0,0,'x',gq);return gq});
  cyl(.2,.06,'#4b5158',-L/2-.17,1.42,.35,'x',q);
  // rodillos sueltos y botes en el piso
  [[.4,.85],[.9,.9],[1.3,.8],[-.2,1.15]].forEach(([x,z])=>{cyl(.17,.16,metal('#7e848c'),x,.24+Math.random()*.0,z,null,q);cyl(.08,.18,'#3a3e44',x,.25,z,null,q)});
  cyl(.13,.3,metal('#9aa0a8'),L/2-.2,.28,.85,null,q);
  ANIM.push(t=>{const a=t/900+f;R[0].rotation.x=a;R[1].rotation.x=a;R[2].rotation.x=-a;pr.forEach((p,i)=>p.rotation.x=i===2?-a:a)})}
 function prensa(g,w,d){const A='#2c5a8f';box(w,.3,d,'#5f656d',0,.15,0,g);[-1,1].forEach(s=>box(.45,4.4,d*.8,A,s*w*.38,2.35,0,g));box(w,1,d*.8,A,0,4.6,0,g);box(w*.75,.7,d*.7,A,0,1,0,g);
  const r=box(w*.5,.5,d*.5,metal('#c9ced4'),0,3.6,0,g);cyl(.35,1,A,0,5.4,0,null,g);ANIM.push(t=>{r.position.y=3.3+.35*Math.sin(t/1400)})}
 function estac(g,w,d){const lona=mat('#efe4c8');lona.side=THREE.DoubleSide;lona.transparent=true;lona.opacity=.85;
  for(let i=0;i<=4;i++){const x=-w/2+i*w/4;[-d/2+.3,d/2-.3].forEach(z=>cyl(.12,4.2,'#3a3e44',x,2.1,z,null,g))}
  const t=new THREE.Mesh(new THREE.CylinderGeometry(d*.62,d*.62,w,24,1,true,-Math.PI*.3,Math.PI*.6),lona);t.rotation.z=Math.PI/2;t.position.set(0,4.2-d*.62*Math.cos(Math.PI*.3)+.2,0);g.add(t);
  for(let i=0;i<5;i++){const x=-w/2+2.8+i*(w-5.6)/4,q=grupo(g,x,0,-d*.05);box(2.2,1.9,2.1,'#f1f2f4',0,1.4,-d*.28,q);box(2.2,.25,d*.55,'#3a3e44',0,.75,.4,q);box(2.1,1,d*.4,'#e7e9ec',0,1.3,1.2,q);
   [[-1,-d*.28],[-1,.9],[-1,2.4],[1,-d*.28],[1,.9],[1,2.4]].forEach(([s,z])=>cyl(.45,.35,'#1d1d1d',s*1.05,.45,z,'x',q));const bz=box(.35,.35,3.2,'#F2A900',0,2.1,.9,q);bz.rotation.x=-.12;box(.5,1,.5,'#F2A900',0,1.9,-.6,q)}}
 function mesacorte(g,w,d,_,m){const L=Math.max(w,d),A=Math.min(w,d),q=grupo(g);if(w>d)q.rotation.y=Math.PI/2;fr(q,1,-.35,0,1.2,0,1,1.3);const f=(fase+=.6);const roja=m&&m.roja,PC=roja?'#b3202a':'#26292e';
  if(roja){for(let i=0;i<9;i++)cyl(.08,A*.8,'#8e949b',0,.55,L/2+.4+i*.38,'x',q);[-1,1].forEach(s=>box(.12,.1,3.6,'#F2C200',s*A*.42,.6,L/2+2,q))}
  box(A*.72,.7,L*.9,'#1f2226',0,.35,0,q);for(let i=0;i<22;i++)box(A*.7,.18,.025,'#5a5e64',0,.79,-L*.43+i*L*.041,q);   // mesa de extracción con rejilla
  for(let i=0;i<4;i++)box(A*.5,.03,L*.18,'#7a6a58',(i%2-.5)*A*.2,.9,-L*.3+i*L*.2,q);                                   // placas en corte
  [-1,1].forEach(s=>{box(.35,.55,L*.98,'#3a3e44',s*A*.46,.55,0,q);box(.12,.08,L*.98,metal('#d5d9de'),s*A*.46,.86,0,q);box(.1,.06,L*.98,'#1d1f23',s*A*.46,.93,.0,q)});  // rieles y cremallera
  box(.35,.25,L*.9,'#1d1f23',A*.6,.13,0,q);for(let i=0;i<Math.floor(L*2);i++)box(.36,.05,.16,'#2b2f36',A*.6,.27,-L*.45+i*.5,q);    // cadena portacables
  const pu=grupo(q,0,0,0);box(A*1.02,.45,.55,PC,0,1.75,0,pu);box(A*.98,.08,.6,'#F2C200',0,1.5,0,pu);[-1,1].forEach(s=>{box(.5,1,.8,PC,s*A*.46,1.25,0,pu);box(.55,.3,.9,'#1d1f23',s*A*.46,.8,0,pu)});
  if(roja){const lt=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.3),new THREE.MeshBasicMaterial({color:'#f2f2f2'}));lt.position.set(-A*.2,1.78,.28);pu.add(lt)}
  const nh=roja?3:1,ans=[],chs=[];for(let k=0;k<nh;k++){const an=grupo(pu,(k-(nh-1)/2)*A*.28,0,.4);box(.35,.6,.35,roja?'#c9ced4':'#9aa0a8',0,1.45,0,an);cyl(.06,.5,'#2b2f36',0,.95,0,null,an);cyl(.04,.6,'#c0262d',.12,1.9,0,null,an);
   const ch=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),new THREE.MeshBasicMaterial({color:k===nh-1?'#7fd7ff':'#ffb347'}));ch.position.set(0,.85,0);ch.visible=false;an.add(ch);ans.push(an);chs.push(ch)}
  const con=grupo(q,A*.62,0,-L*.42);box(.8,1.4,.6,'#d9dce0',0,.7,0,con);box(.6,.4,.03,'#1f2328',0,1.15,.31,con);box(.5,.3,.03,'#4fa3e0',0,1.15,.33,con);box(.6,.1,.3,'#2b2f36',0,.9,.4,con);
  const fu=grupo(q,-A*.62,0,L*.3);box(1,1.6,1,roja?'#b3202a':'#c0262d',0,.8,0,fu);box(.7,.25,.03,'#f2f2f2',0,1.3,.51,fu);   // fuente de plasma
  ANIM.push(t=>{pu.position.z=Math.sin(t/3000+f)*L*.38;ans.forEach((an,k)=>an.position.x=(k-(nh-1)/2)*A*.28+Math.sin(t/1100+f)*A*.12);chs.forEach(c=>c.visible=((t/150)|0)%3>0)});
 }
 function tornog(g,w,d){const s=1.9,q=grupo(g);q.scale.setScalar(s);torno(q,w/s,d/s)}
 function roladora(g,w,d){const L=Math.max(w,d),A=Math.min(w,d),q=grupo(g);if(d>w)q.rotation.y=Math.PI/2;fr(q,.3,1,0,1.8,0,1.1,.9);const f=(fase+=.4);const V='#5a9a4f',VO='#457a3d';
  const xl=-L/2+.8,xr=L/2-.5,rl=L-2.1,cx=(xl+xr)/2;
  box(1.6,2.1,A*.7,V,xl,1.05,0,q);box(.9,2,A*.6,V,xr,1,0,q);                                      // carcasas
  box(1.1,.6,.03,'#F2B705',xl+.1,1.3,A*.35+.02,q);box(.9,.18,.03,'#2b2f36',xl,1.85,A*.35+.02,q);   // letrero Stölting
  const rs=[];[[0,2.15,.42],[-.55,1.5,.3],[.55,1.5,.3],[0,1.35,.36]].forEach(r=>{const rr=grupo(q,cx,r[1],r[0]);cyl(r[2],rl,metal(r[2]>.4?'#8e8a84':'#b8bdc4'),0,0,0,'x',rr);rs.push(rr)});
  const cp=box(rl,.95,.12,V,cx,.75,A*.33,q);cp.rotation.x=-.12;for(let i=0;i<30;i++)box(.04,.04,.02,VO,cx-rl/2+.2+i*(rl-.4)/29,.75,A*.33+.08,q);   // tapa antiderrapante
  box(rl,.2,.4,V,cx,1.85,A*.25,q);
  // soporte lateral alto con brazo superior
  const so=grupo(q,xl-.2,0,-A*.3);box(.45,5.2,.45,V,0,2.6,0,so);box(.45,5.2,.45,V,.9,2.6,0,so);box(1.3,.3,.45,V,.45,5.1,0,so);const br=box(.5,3.6,.3,V,.8,2.6,.25,so);br.rotation.z=-.45;
  box(L*.45,.35,.35,VO,L*.22+.45,4.7,0,so);
  // soporte trasero de rodillos
  const st=grupo(q,cx+L*.18,0,-A*.45);[-1,1].forEach(x=>box(.15,2.6,.15,V,x*1.1,1.3,0,st));for(let i=0;i<3;i++)cyl(.12,2.2,'#2b2f36',0,1.4+i*.55,0,'x',st);
  box(.5,1.1,.35,'#F2B705',xl-.6,.55,A*.45,q);box(.7,.06,.5,'#F2B705',xl-.6,1.1,A*.45,q);              // pupitre
  const pl=new THREE.Mesh(new THREE.CylinderGeometry(1.3,1.3,rl*.8,40,1,true,-Math.PI*.15,Math.PI*1.2),metal('#8e949b'));pl.material.side=THREE.DoubleSide;pl.rotation.z=Math.PI/2;const plg=grupo(q,cx,1.85+1.3-.05,0);plg.add(pl);plg.position.y=1.75-1.3;plg.position.y=1.75+1.3*0;
  plg.position.set(cx,1.75+1.32,0);
  ANIM.push(t=>{rs.forEach((r,i)=>r.rotation.x+=(i===0?-.02:.02)*Math.sin(t/4000+f));plg.rotation.x=Math.sin(t/4000+f)*.35});
 }
 function bancos(g,w,d){const n=Math.floor(Math.max(w,d)/3.2);for(let i=0;i<n;i++){const z=-d/2+1.6+i*3.2;if(i%3===0)box(w*.7,1.4,.9,'#c4362f',0,.7,z,g);else box(w*.7,.9,1.6,'#5f656d',0,.45,z,g)}}
 function paileria(g,w,d){for(let i=0;i<5;i++)box(3+i%2,.08+i*.05,1.6,'#4a4e55',-w*.25+i*.4,.05+i*.08,-d*.3,g);[-1,1].forEach(s=>{box(1.8,1.8,.06,'#c0262d',w*.15+s*1.2,.9,d*.05,g)});box(3,.8,1.4,'#7c5a2a',w*.2,.4,d*.3,g);cyl(.18,1.3,'#3f8a4f',-w*.3,.65,d*.25,null,g);for(let i=0;i<3;i++)box(2.4,.12,.6,'#8d939b',w*.05,.2+i*.14,-d*.05,g)}
 function escalera(g,w,d){for(let i=0;i<10;i++)box(w*.5,.12,.45,'#cfd3d8',-w*.2,.25+i*.35,-d/2+.3+i*.33,g);box(w,.15,d*.35,'#cfd3d8',0,3.6,d*.3,g);box(.05,1,d,'#e8e8e8',w*.05,3.9,0,g)}
const F={armadop,tornodort,mesa,fresatitan,pintura,ofip,rack,corteagua,estructuras,dobladora,nave,mesacorte,tornog,roladora,bancos,paileria,escalera,edificio,cuarto,maq1,taladro,ejes,jaula,compresor,sierra,torno,tornocnc,cnc,fresadora,mandriladora,honeadora,soldadura,armado,armadoeq,almacen,caseta,oficina,arcosum,prensa,estac,roladorach};
 // construir
 const items=[];
 M.forEach(m0=>{const m=Object.assign({},m0);const est=(opts.estado&&opts.estado[m.id])||{st:'libre'};m.st=est.st;m.info=est;
  const g=new THREE.Group();g.position.set(m.x+m.w/2,0,m.z+m.d/2);S.add(g);g.userData.maq=m;m.g=g;const gm=m.rot?grupo(g):g;if(m.rot)gm.rotation.y=Math.PI;const col=ST[m.st][1];
  if(!SIN.includes(m.t)){const pad=new THREE.Mesh(new THREE.PlaneGeometry(m.w,m.d),new THREE.MeshBasicMaterial({color:col,transparent:true,opacity:.24}));pad.rotation.x=-Math.PI/2;pad.position.y=.03;g.add(pad);
   const e=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(m.w,.01,m.d)),new THREE.LineBasicMaterial({color:col}));e.position.y=.04;g.add(e);m.pad=pad}
  const a0=ANIM.length;let gs=gm;if(m.s){gs=grupo(gm);gs.scale.setScalar(m.s)}CURM=m;F[m.t](gs,m.w/(m.s||1),m.d/(m.s||1),m.prensa,m);CURM=null;m.anim=ANIM.splice(a0);
  if(m.fr){g.updateMatrixWorld(true);const Q=new THREE.Quaternion();m.fr.q.getWorldQuaternion(Q);m.vdir=new THREE.Vector3(m.fr.v[0],0,m.fr.v[1]).applyQuaternion(Q);m.vdir.y=0;m.vdir.normalize();m.vtgt=m.fr.q.localToWorld(new THREE.Vector3(...m.fr.t))}
  const hit=new THREE.Mesh(new THREE.BoxGeometry(m.w,3,m.d),new THREE.MeshBasicMaterial({visible:false}));hit.position.y=m.t==='oficina'?4.6:1.5;hit.userData.m=m;g.add(hit);m.hit=hit;
  const el=document.createElement('div');el.className='mp-l'+(SIN.includes(m.t)?' gris':'');el.style.setProperty('--c',col);el.textContent=m.sn;L.appendChild(el);m.el=el;
  const hgt={roladorach:3.2,arcosum:4.8,prensa:5.4,estac:5,armadop:2,tornodort:6.4,mesa:2.2,fresatitan:7,mesas:2.2,pintura:3.6,ofip:6.6,rack:2,corteagua:3.2,estructuras:2.4,dobladora:7.4,nave:1.2,mesacorte:2.2,tornog:4.2,roladora:5.8,bancos:1.8,paileria:2.2,escalera:4.4,oficina:6.2,caseta:3.2,almacen:2.2,armadoeq:4.4,mandriladora:3.8,cnc:3.4,cuarto:1.4,maq1:2.2,taladro:3.6,edificio:5.6,jaula:2.8,compresor:2.2,sierra:1.6,ejes:1.6}[m.t]||2.8;
  m.lp=new THREE.Vector3(m.x+m.w/2,hgt,m.z+m.d/2);items.push(m)});
 S.traverse(o=>{if(o.isMesh&&o.material&&o.material.visible!==false&&!o.material.transparent&&!(o.geometry.type==='PlaneGeometry')){o.castShadow=true;o.receiveShadow=true}else if(o.isMesh)o.receiveShadow=true});
 // ===== trabajadores: figuras articuladas que caminan alrededor de su máquina y trabajan =====
 const PERS=[],COLS=[['#1f4e8c','#F2B705'],['#2f6b3a','#ffffff'],['#7a2e2e','#F2B705'],['#3b3f46','#ff7900'],['#1f4e8c','#ffffff'],['#5b3f8c','#F2B705']];
 const piel=['#c58c5e','#a86f48','#d9a07a','#8d5a3b'];
 function etiqueta(t){const k=document.createElement('canvas');k.width=256;k.height=64;const x=k.getContext('2d');x.font='600 30px sans-serif';const w2=Math.min(248,x.measureText(t).width+28);
  x.fillStyle='rgba(15,17,21,.82)';x.beginPath();x.roundRect((256-w2)/2,8,w2,46,12);x.fill();x.fillStyle='#fff';x.textAlign='center';x.fillText(t,128,42);
  const tx=new THREE.CanvasTexture(k);tx.colorSpace=THREE.SRGBColorSpace;const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true}));sp.scale.set(.62,.155,1);sp.renderOrder=5;return sp}
 function persona(nombre,i){const [ov,ref]=COLS[i%COLS.length],sk=mat(piel[i%piel.length]),OV=new THREE.MeshStandardMaterial({color:ov,roughness:.85}),RF=new THREE.MeshStandardMaterial({color:'#e8e8e8',emissive:'#666',roughness:.3}),BO=mat('#2a2018'),GL=mat('#c9a227');
  const r=new THREE.Group(),cad=new THREE.Group();cad.position.y=.92;r.add(cad);
  const seg=(rt,rb,h,m)=>{const g2=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,10),m);g2.position.y=-h/2;return g2};
  // piernas: cadera → rodilla → bota
  const pierna=s2=>{const mu=new THREE.Group();mu.position.set(s2*.11,0,0);cad.add(mu);mu.add(seg(.085,.07,.44,OV));const ro=new THREE.Group();ro.position.y=-.44;mu.add(ro);ro.add(seg(.07,.06,.42,OV));
   const b=new THREE.Mesh(new THREE.BoxGeometry(.13,.1,.26),BO);b.position.set(0,-.45,.05);ro.add(b);const f=new THREE.Mesh(new THREE.BoxGeometry(.15,.025,.06),RF);f.position.y=-.25;ro.add(f);return{mu,ro}};
  const P=[pierna(-1),pierna(1)];
  // torso con overol, cinturón y franjas reflejantes
  const to=new THREE.Group();cad.add(to);const tr=new THREE.Mesh(new THREE.CylinderGeometry(.2,.17,.58,12),OV);tr.scale.z=.62;tr.position.y=.3;to.add(tr);
  const ca=new THREE.Mesh(new THREE.CylinderGeometry(.18,.2,.1,12),mat('#2a2a2a'));ca.scale.z=.65;ca.position.y=.02;to.add(ca);
  [.38,.18].forEach(y=>{const f=new THREE.Mesh(new THREE.CylinderGeometry(.202,.19,.04,12,1,true),new THREE.MeshStandardMaterial({color:ref,emissive:ref,emissiveIntensity:.25,side:THREE.DoubleSide}));f.scale.z=.64;f.position.y=y;to.add(f)});
  const bol=new THREE.Mesh(new THREE.BoxGeometry(.12,.1,.02),OV);bol.position.set(.08,.42,.13);to.add(bol);
  // cabeza, casco, lentes
  const cu=new THREE.Mesh(new THREE.CylinderGeometry(.05,.06,.08,8),sk);cu.position.y=.64;to.add(cu);
  const he=new THREE.Group();he.position.y=.78;to.add(he);const ca2=new THREE.Mesh(new THREE.SphereGeometry(.11,16,14),sk);ca2.scale.set(.92,1.08,1);he.add(ca2);
  const cs=new THREE.Mesh(new THREE.SphereGeometry(.13,16,10,0,Math.PI*2,0,Math.PI/2),mat(ref==='#ffffff'?'#f4f4f4':'#F2B705'));cs.position.y=.03;he.add(cs);
  const ala=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.015,18),cs.material);ala.position.set(0,.03,.03);he.add(ala);
  const le=new THREE.Mesh(new THREE.BoxGeometry(.17,.035,.02),new THREE.MeshStandardMaterial({color:'#1b2a33',metalness:.6,roughness:.2}));le.position.set(0,.01,.1);he.add(le);
  // brazos: hombro → codo → mano con guante
  const brazo=s2=>{const ho=new THREE.Group();ho.position.set(s2*.24,.52,0);to.add(ho);ho.add(seg(.06,.05,.3,OV));const co=new THREE.Group();co.position.y=-.3;ho.add(co);co.add(seg(.05,.045,.27,OV));
   const ma=new THREE.Mesh(new THREE.SphereGeometry(.055,10,8),GL);ma.position.y=-.3;co.add(ma);return{ho,co}};
  const B=[brazo(-1),brazo(1)];
  const herr=new THREE.Mesh(new THREE.BoxGeometry(.04,.04,.26),metal('#9aa0a8'));herr.position.set(0,-.33,.1);B[1].co.add(herr);
  const et=etiqueta(nombre);et.position.y=2.25;r.add(et);
  r.traverse(o=>{if(o.isMesh){o.castShadow=true}});
  return{r,cad,P,B,to,he,herr,et}}
 function animaPersona(p,t,modo,k){const P=p.P,B=p.B;
  if(modo==='caminar'){const a=Math.sin(t*7+k);P[0].mu.rotation.x=a*.55;P[1].mu.rotation.x=-a*.55;P[0].ro.rotation.x=Math.max(0,-a)*.7+.05;P[1].ro.rotation.x=Math.max(0,a)*.7+.05;
   B[0].ho.rotation.x=-a*.45;B[1].ho.rotation.x=a*.45;B[0].co.rotation.x=-.25;B[1].co.rotation.x=-.25;p.cad.position.y=.92+Math.abs(Math.cos(t*7+k))*.03;p.to.rotation.x=.04;p.herr.visible=false}
  else if(modo==='agachado'){const a=Math.sin(t*3+k);P[0].mu.rotation.x=-1.25;P[1].mu.rotation.x=-.6;P[0].ro.rotation.x=1.9;P[1].ro.rotation.x=1.4;p.cad.position.y=.5;p.to.rotation.x=.35;
   B[0].ho.rotation.x=-1.1+a*.15;B[1].ho.rotation.x=-1.2-a*.25;B[0].co.rotation.x=-.4;B[1].co.rotation.x=-.5+a*.3;p.herr.visible=true;p.he.rotation.x=.35}
  else{const a=Math.sin(t*5+k);P[0].mu.rotation.x=.05;P[1].mu.rotation.x=-.05;P[0].ro.rotation.x=.08;P[1].ro.rotation.x=.08;p.cad.position.y=.92;p.to.rotation.x=.18+a*.03;
   B[0].ho.rotation.x=-.9+Math.sin(t*2.3+k)*.12;B[0].co.rotation.x=-.6;B[1].ho.rotation.x=-1.25+a*.35;B[1].co.rotation.x=-.4-Math.abs(a)*.5;p.herr.visible=true;p.he.rotation.x=.25}}
 const FRENTE=['torno','tornog','tornocnc','cnc','fresadora','mandriladora','honeadora','taladro','dobladora','roladora','roladorach','tornodort'];
 items.forEach(m=>{const per=(m.info&&m.info.personas)||[];if(!per.length||!m.pad)return;
  const x0=m.x+.35,x1=m.x+m.w-.35,z0=m.z+.35,z1=m.z+m.d-.35,cx=m.x+m.w/2,cz=m.z+m.d/2;
  let ruta=[[x0,z0],[cx,z0],[x1,z0],[x1,cz],[x1,z1],[cx,z1],[x0,z1],[x0,cz]];
  if(m.vdir&&FRENTE.includes(m.t)){const v=m.vdir,e=.45;if(Math.abs(v.x)>=Math.abs(v.z)){const fx=v.x>0?m.x+m.w+e:m.x-e;ruta=[0,1,2,3,4,5,6,7].map(k=>[fx,m.z+.7+k*(m.d-1.4)/7])}else{const fz=v.z>0?m.z+m.d+e:m.z-e;ruta=[0,1,2,3,4,5,6,7].map(k=>[m.x+.7+k*(m.w-1.4)/7,fz])}}
  per.forEach((nm,i)=>{const p=persona(nm,PERS.length);p.r.userData.per=1;S.add(p.r);const st=(i*3+Math.floor(Math.random()*8))%8;p.r.position.set(ruta[st][0],0,ruta[st][1]);
   PERS.push({p,m,ruta,i:st,dst:null,modo:'trabajar',hasta:performance.now()+2000+Math.random()*5000,k:Math.random()*6,cx,cz})})});
 function mueveGente(n){const t=n/1000;const verN=nombres;PERS.forEach(w=>{const r=w.p.r;const dc=C.position.distanceTo(r.position);w.p.et.visible=verN&&dc<26;w.p.et.material.opacity=Math.min(1,(26-dc)/6);
  if(w.modo!=='caminar'&&n>w.hasta){const paso=Math.random()<.5?1:-1;w.i=(w.i+paso+8)%8;w.dst=w.ruta[w.i];w.modo='caminar'}
  if(w.modo==='caminar'){const dx=w.dst[0]-r.position.x,dz=w.dst[1]-r.position.z,dd=Math.hypot(dx,dz);const yaw=Math.atan2(dx,dz);r.rotation.y+=(((yaw-r.rotation.y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*.15;
   if(dd<.06){w.modo=Math.random()<.35?'agachado':'trabajar';w.hasta=n+4000+Math.random()*7000}else{const v=Math.min(dd,.022);r.position.x+=dx/dd*v;r.position.z+=dz/dd*v}}
  else{const yaw=Math.atan2(w.cx-r.position.x,w.cz-r.position.z);r.rotation.y+=(((yaw-r.rotation.y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI)*.08}
  animaPersona(w.p,t,w.modo,w.k)})}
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
 let VOLVER=null;
 // desde dónde se aprecia mejor cada máquina: del lado donde se trabaja, con los trabajadores al frente
 function vistaDe(m){const t=m.t,lg=m.d>=m.w,sg=m.rot?-1:1;let v;
  if(t==='cnc'||t==='tornocnc')v=lg?[1,-.35]:[-.35,1];
  else if(t==='torno'||t==='tornog')v=lg?[1,-.55]:[-.55,1];
  else if(t==='fresatitan')v=[1,-.6];
  else if(t==='dobladora'||t==='roladora'||t==='roladorach')v=lg?[1,-.45]:[-.45,1];
  else if(t==='tornodort')v=[1,.5];
  else{const ole=m.x<W,cx=ole?W/2:PX+PW/2,cz=ole?D/2:m.z+m.d/2,dx=cx-(m.x+m.w/2),dz=cz-(m.z+m.d/2);v=Math.abs(dx)>=Math.abs(dz)?[Math.sign(dx)||1,-.5]:[-.5,Math.sign(dz)||1];return new THREE.Vector3(v[0],0,v[1]).normalize()}
  return new THREE.Vector3(v[0]*sg,0,v[1]*sg).normalize()}
 const RC=new THREE.Raycaster();
 // con una máquina abierta, lo que quede entre la cámara y la máquina (columnas, grúas, pórticos que pasan) se vuelve transparente
 let FOCO=null,TAP=new Map(),fk=0;
 function aclara(){const nuevos=new Set();if(FOCO){const a=C.position,fw=FOCO.tg.clone().sub(a).normalize(),rt=new THREE.Vector3().crossVectors(fw,new THREE.Vector3(0,1,0)).normalize(),sz=Math.min(Math.max(FOCO.m.w,FOCO.m.d)*.45,3.5);
   for(const kx of [-1,-.5,0,.5,1])for(const ky of [-.9,0,1.3]){const pt=FOCO.tg.clone().addScaledVector(rt,kx*sz);pt.y=Math.max(.3,pt.y+ky);const dv=pt.sub(a),L2=dv.length();RC.set(a,dv.normalize());RC.far=L2;RC.camera=C;
   for(const h of RC.intersectObjects(S.children,true)){const o=h.object;if(!o.isMesh||o.material.visible===false||o.geometry.type==='PlaneGeometry'||h.distance>L2-.6)continue;
    let p=o,mio=false;while(p){if(p.userData.per||p.userData.maq===FOCO.m){mio=true;break}p=p.parent}if(mio)continue;nuevos.add(o)}}}
  nuevos.forEach(o=>{if(!TAP.has(o)){TAP.set(o,o.material);const mm=o.material.clone();mm.transparent=true;mm.opacity=.18;mm.depthWrite=false;o.material=mm;o.castShadow=false}});
  TAP.forEach((m0,o)=>{if(!nuevos.has(o)){o.material.dispose();o.material=m0;o.castShadow=true;TAP.delete(o)}})}
 function acercar(m){offs(true);if(!VOLVER)VOLVER={p:C.position.clone(),t:O.target.clone()};const cx=m.x+m.w/2,cz=m.z+m.d/2,s2=Math.max(m.w,m.d),tg=new THREE.Vector3(cx,1.4,cz);
  if(m.vtgt)tg.copy(m.vtgt);const dir=(m.vdir||vistaDe(m)).clone();const k=m.fr?m.fr.k:1,ky=m.fr?m.fr.ky:1;const dist=Math.max(5.5,s2*.8+2.8)*k;
  const ole=m.x<W,hy=Math.max(2.4,s2*.38+1.8)*ky;
  // busca el ángulo más cercano al frente que no quede tapado por columnas, grúas o pórticos
  const to=tg.clone().add(dir.multiplyScalar(dist));to.y=tg.y+hy;
  to.x=Math.min(Math.max(to.x,(ole?0:PX)-2.5),(ole?W:PX+PW)+2.5);to.z=Math.min(Math.max(to.z,-2.5),(ole?D+18:PD)+2.5);FOCO={m,tg:tg.clone()};
  if(cv.clientWidth<700){tg.y-=1}ir(to,tg,1100)}
 function abrir(m){if(SEL)SEL.el.classList.remove('sel');SEL=m;m.el.classList.add('sel');acercar(m);const c=ST[m.st][1],i=m.info||{};
  pc.innerHTML='<span class="mp-st" style="--c:'+c+'"><i></i>'+ST[m.st][0]+'</span><h3>'+esc(m.n)+'</h3>'+
   (i.ot?'<div class="mp-k">Trabajo</div><div class="mp-job"><b>OT '+esc(i.ot)+'</b>'+(i.cli?' · '+esc(i.cli):'')+(i.desc?'<p>'+esc(i.desc)+'</p>':'')+(i.ent?'<p>Entrega: '+esc(i.ent)+'</p>':'')+'</div>':
    '<p class="mp-d">'+(m.t==='nave'?'Área de acceso.':m.pad?'Sin trabajo asignado.':'Área de apoyo.')+'</p>')+
   (i.personas&&i.personas.length?'<div class="mp-k">Quién trabaja ('+i.personas.length+')</div><div>'+i.personas.map(esc).join(', ')+'</div>':(i.quien?'<div class="mp-k">Quién</div><div>'+esc(i.quien)+'</div>':''))+
   '';
  pc.insertAdjacentHTML('beforeend','<button class="mp-cl" type="button">Cerrar</button>');pc.querySelector('.mp-cl').onclick=cerrarPn;
  pn.classList.add('on')}
 function cerrarPn(){FOCO=null;aclara();offs(false);pn.classList.remove('on');if(SEL)SEL.el.classList.remove('sel');SEL=null;if(VOLVER){ir(VOLVER.p,VOLVER.t,1100);VOLVER=null}}
 box0.querySelector('.mp-x').onclick=cerrarPn;['pointerdown','touchstart'].forEach(ev=>box0.querySelector('.mp-x').addEventListener(ev,e=>{e.stopPropagation()},{passive:true}));
 box0.addEventListener('keydown',e=>{if(e.key==='Escape')cerrarPn()});
 const rc=new THREE.Raycaster(),mp=new THREE.Vector2();let down=null;
 cv.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
 cv.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;const r=cv.getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rc.setFromCamera(mp,C);
  const h=rc.intersectObjects(items.map(m=>m.hit))[0];if(h)abrir(h.object.userData.m);else cerrarPn()});
 // vistas y movimiento
 let anim=null;
 function pos(t){const a=cv.clientWidth/Math.max(1,cv.clientHeight),v=VIS[VI],k=(a<1?Math.min(1.7,1/a*.78):(a>1.25?.78:1))*(a<1&&VI==='todo'?1.35:v.s);return t==='top'?[v.cx,(a<1?78:92)*(VI==='oleo'?Math.max(1,k*.85):PD/D*(a<1?1.5:1.05)),v.cz-.01]:[v.cx-v.ox*k*.8,48*k,v.cz-(VI==='oleo'?D:PD*.6)/2-44*k]}
 function centro(){return new THREE.Vector3(VIS[VI].cx,0,VIS[VI].cz)}
 let VT='3d';
 function ir(to,tg,ms){const fp=C.position.clone(),ft=O.target.clone(),t0=performance.now();anim=n=>{const k=Math.min(1,(n-t0)/(ms||600)),e=k<.5?2*k*k:1-(-2*k+2)**2/2;C.position.lerpVectors(fp,to,e);O.target.lerpVectors(ft,tg,e);if(k>=1)anim=null}}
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
 let OFF=[0,0],OFT=[0,0];
 function offs(on){const w=box0.clientWidth,h=box0.clientHeight;OFT=on?(w<700?[0,h*.16]:[Math.min(250,w*.3)/2,0]):[0,0]}
 function aplicaOff(){const w=box0.clientWidth,h=box0.clientHeight;if(!w||!h)return;if(Math.abs(OFF[0])+Math.abs(OFF[1])<.5)C.clearViewOffset();else C.setViewOffset(w,h,OFF[0],OFF[1],w,h)}
 function size(){const w=box0.clientWidth,h=box0.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.fov=w<700?55:40;if(SEL)offs(true);aplicaOff();C.updateProjectionMatrix()}
 const ro=new ResizeObserver(size);ro.observe(box0);size();C.position.set(...pos('3d'));
 // bucle (se detiene solo al salir de la pestaña)
 let raf=0,vivo=true;
 function frame(n){if(!vivo)return;if(!box0.isConnected){destroy();return}raf=requestAnimationFrame(frame);if(document.hidden)return;
  if(anim)anim(n);O.update();items.forEach(m=>{if(m.st!=='libre'&&m.anim)m.anim.forEach(fn=>fn(n))});
  PG.forEach(p=>{const mz=(p.z1+p.z2)/2,h=(p.z2-p.z1)/2;p.g.position.z=mz+Math.sin(n/11000+p.f)*h*.9;p.c.position.x=p.xm+Math.sin(n/6000+p.f)*p.sp*.33;p.gc.position.x=p.c.position.x;p.hb.position.x=p.c.position.x;p.hb.position.y=2.7+Math.sin(n/3500+p.f)*1.2;p.gc.scale.y=(7.5-p.hb.position.y-.9)/3.5;p.gc.position.y=p.hb.position.y+(7.5-p.hb.position.y-.9)/2+.2});
  gan.position.z=15.5+Math.sin(n/9000)*9.5;ganc.position.x=4.1+Math.sin(n/5000)*2.6;ganh.position.x=ganc.position.x;ganh.position.y=2.6+Math.sin(n/3200)*.9;
  if(PERS.length)mueveGente(n);
  items.forEach(m=>{if(m.st==='termina'&&m.pad)m.pad.material.opacity=.18+.16*(1+Math.sin(n/260))});
  if(FOCO||TAP.size){if(++fk%6===0)aclara()}
  if(OFF[0]!==OFT[0]||OFF[1]!==OFT[1]){OFF=OFF.map((v,i)=>Math.abs(OFT[i]-v)<.5?OFT[i]:v+(OFT[i]-v)*.12);aplicaOff()}
  R.render(S,C);if(!moviendo)etiquetas()}
 function destroy(){vivo=false;cancelAnimationFrame(raf);ro.disconnect();O.dispose();R.dispose();S.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose()});if(actual&&actual.box0===box0)actual=null}
 raf=requestAnimationFrame(frame);
 actual={box0,destroy,ver:(p,t)=>{C.position.set(...p);O.target.set(...t);O.update()},abrir:id=>abrir(items.find(m=>m.id===id)),vista:t=>{C.position.set(...pos(t));O.target.copy(centro())},frame:()=>{O.update();R.render(S,C);etiquetas()}};
 return actual;
}
window.MAPA={render,_a:()=>actual,maquinas:()=>M.map(m=>({id:m.id,nombre:m.n,corto:m.sn,tipo:m.t}))};
window.dispatchEvent(new Event('mapa-listo'));
