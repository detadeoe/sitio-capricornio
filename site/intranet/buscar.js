/* Portal interno · listas con buscador
   Toda lista desplegable con muchas opciones (personas, OT, clientes, proveedores…) se convierte sola
   en un campo donde se escribe y se elige: no hay que recorrer la lista una por una.
   El <select> original sigue existiendo (oculto) y conserva su valor, así el resto del portal funciona igual. */
(function(){
'use strict';
var MIN=8;
var css=document.createElement('style');css.textContent=
'.bsc{position:relative;display:block;width:100%}.bsc-i{width:100%;background:var(--bg);border:1.5px solid var(--line2);color:var(--tx);border-radius:10px;padding:9px 30px 9px 12px;font:inherit;font-size:.9rem;outline:none}'+
'.bsc-i:focus{border-color:var(--or)}.bsc:after{content:"▾";position:absolute;right:11px;top:50%;transform:translateY(-50%);color:var(--tx3);pointer-events:none;font-size:.8rem}'+
'.bsc-l{position:absolute;left:0;right:0;top:calc(100% + 4px);z-index:90;background:var(--card);border:1px solid var(--line2);border-radius:10px;max-height:280px;overflow:auto;box-shadow:0 18px 50px rgba(0,0,0,.35);display:none}'+
'.bsc-l div{padding:8px 12px;cursor:pointer;font-size:.88rem;border-bottom:1px solid var(--line)}.bsc-l div:last-child{border-bottom:0}.bsc-l div.on,.bsc-l div:hover{background:rgba(255,121,0,.12)}.bsc-l div.sel{font-weight:700}'+
'.bsc-l .nada{color:var(--tx3);cursor:default}.bsc-l .nada:hover{background:none}.bsc-l b{color:var(--or)}';
document.head.appendChild(css);
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function marca(t,ws){var h=esc(t);ws.forEach(function(w){if(!w)return;var n=norm(t),i=n.indexOf(w);if(i>=0){var o=t.substr(i,w.length);h=h.replace(esc(o),'<b>'+esc(o)+'</b>')}});return h}
function mejora(sel){
 if(sel.__bsc||sel.multiple||sel.dataset.nobuscar!=null)return;
 if(sel.options.length<MIN)return;
 sel.__bsc=true;
 var box=document.createElement('span');box.className='bsc';
 var inp=document.createElement('input');inp.className='bsc-i';inp.type='text';inp.autocomplete='off';inp.spellcheck=false;
 var lst=document.createElement('div');lst.className='bsc-l';
 var w0=sel.offsetWidth,pw=sel.parentNode&&sel.parentNode.clientWidth||0;if(w0>0&&pw&&w0<pw-24){box.style.display='inline-block';box.style.width=Math.max(150,w0+24)+'px';box.style.verticalAlign='middle'}
 if(sel.style.width)box.style.width=sel.style.width;if(sel.style.maxWidth)box.style.maxWidth=sel.style.maxWidth;if(sel.style.flex)box.style.flex=sel.style.flex;if(sel.style.minWidth)box.style.minWidth=sel.style.minWidth;
 box.appendChild(inp);box.appendChild(lst);sel.parentNode.insertBefore(box,sel);sel.style.display='none';
 var R=[],k=-1,abierto=false;
 function etiqueta(){var o=sel.options[sel.selectedIndex];return o&&o.value!==''?o.text:''}
 function ph(){var o=sel.options[0];return o&&o.value===''?o.text.replace(/^[—\-\s]+|[—\-\s]+$/g,''):'Escriba para buscar…'}
 function sinc(){if(document.activeElement!==inp)inp.value=etiqueta();inp.placeholder=ph()+' · escriba para buscar';inp.disabled=sel.disabled}
 function pinta(q){var ws=norm(q).split(/\s+/).filter(Boolean);
  R=[].filter.call(sel.options,function(o){if(o.disabled&&o.value==='')return false;if(!ws.length)return true;var t=norm(o.text);return ws.every(function(w){return t.indexOf(w)>=0})}).slice(0,200);
  k=R.length?0:-1;
  lst.innerHTML=R.length?R.map(function(o,i){return'<div data-i="'+i+'" class="'+(i===k?'on ':'')+(o.selected&&o.value!==''?'sel':'')+'">'+marca(o.text,ws)+'</div>'}).join(''):'<div class="nada">No hay coincidencias</div>';
  lst.style.display='block';abierto=true}
 function cierra(){lst.style.display='none';abierto=false;inp.value=etiqueta()}
 function elige(o){if(!o)return;var cambio=sel.value!==o.value;sel.value=o.value;cierra();if(cambio){sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}))}}
 inp.addEventListener('focus',function(){inp.select();pinta('')});
 inp.addEventListener('input',function(){pinta(inp.value)});
 inp.addEventListener('keydown',function(e){
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){if(!abierto)pinta(inp.value);e.preventDefault();k=Math.max(0,Math.min(R.length-1,k+(e.key==='ArrowDown'?1:-1)));[].forEach.call(lst.children,function(c,i){c.classList.toggle('on',i===k)});var c=lst.children[k];if(c)c.scrollIntoView({block:'nearest'})}
  else if(e.key==='Enter'){if(abierto&&R[k]){e.preventDefault();elige(R[k])}}
  else if(e.key==='Escape'){if(abierto){e.stopPropagation();cierra()}}
  else if(e.key==='Tab'){if(abierto&&inp.value&&R[k]&&norm(inp.value)!==norm(etiqueta()))elige(R[k]);else cierra()}});
 lst.addEventListener('mousedown',function(e){e.preventDefault();var d=e.target.closest('[data-i]');if(d)elige(R[+d.dataset.i])});
 inp.addEventListener('blur',function(){setTimeout(function(){if(abierto)cierra()},120)});
 // si el código cambia el valor o las opciones, el campo se actualiza
 var desc=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'value');
 try{Object.defineProperty(sel,'value',{configurable:true,get:function(){return desc.get.call(sel)},set:function(v){desc.set.call(sel,v);sinc()}})}catch(e){}
 var di=Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype,'selectedIndex');
 try{Object.defineProperty(sel,'selectedIndex',{configurable:true,get:function(){return di.get.call(sel)},set:function(v){di.set.call(sel,v);sinc()}})}catch(e){}
 sel.addEventListener('change',sinc);
 new MutationObserver(sinc).observe(sel,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});
 sinc();
}
function revisa(root){if(!root||!root.querySelectorAll)return;if(root.tagName==='SELECT')mejora(root);[].forEach.call(root.querySelectorAll('select'),mejora)}
new MutationObserver(function(M){M.forEach(function(m){[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1)revisa(n)});if(m.type==='childList'&&m.target.tagName==='SELECT')mejora(m.target)})}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',function(){revisa(document.body)});
window.BUSCAR={mejora:mejora,revisa:revisa};
})();
