/* Modo claro / oscuro para todo el portal. Se carga en <head> para que no parpadee. */
(function(){
var K='cap-tema',t='oscuro';try{t=localStorage.getItem(K)||'oscuro'}catch(e){}
document.documentElement.setAttribute('data-tema',t);
var s=document.createElement('style');s.textContent=
'html[data-tema="claro"]{--bg:#F4F5F7;--card:#FFFFFF;--card2:#F0F2F5;--line:#E2E5EA;--line2:#C9CFD8;--tx:#14171C;--tx2:#46505C;--tx3:#727C88;color-scheme:light}'+
'html[data-tema="oscuro"]{color-scheme:dark}'+
'html[data-tema="claro"] body{background-image:linear-gradient(rgba(0,0,0,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.035) 1px,transparent 1px)!important}'+
'html[data-tema="claro"] aside{background:rgba(255,255,255,.96)!important}'+
'html[data-tema="claro"] .ov{background:rgba(20,23,28,.45)!important}'+
'html[data-tema="claro"] .mdl,html[data-tema="claro"] .kpi,html[data-tema="claro"] .ch,html[data-tema="claro"] .tbl,html[data-tema="claro"] .rf-vv{box-shadow:0 1px 3px rgba(16,24,40,.06)}'+
'html[data-tema="claro"] .avB{background:#fff!important;color:#14171C!important}html[data-tema="claro"] .avP{background:#fff!important}'+
'html[data-tema="claro"] .rf-neg{color:#DC2626!important}html[data-tema="claro"] .rf-pos2{color:#15803D!important}'+
'html[data-tema="claro"] .rf-semx .r{color:#B91C1C!important}html[data-tema="claro"] .rf-semx .a{color:#A16207!important}html[data-tema="claro"] .rf-semx .v{color:#15803D!important}'+
'html[data-tema="claro"] .st{filter:saturate(1.3) brightness(.75)}'+
'html[data-tema="claro"] .rf-it:hover,html[data-tema="claro"] .tbl tr.ck:hover td,html[data-tema="claro"] .avI:hover{background:rgba(0,0,0,.035)!important}'+
'.temaB{width:100%;margin-top:8px}';
document.head.appendChild(s);
window.TEMA={actual:function(){return document.documentElement.getAttribute('data-tema')},
 cambiar:function(){var n=this.actual()==='claro'?'oscuro':'claro';document.documentElement.setAttribute('data-tema',n);try{localStorage.setItem(K,n)}catch(e){}this.boton()},
 boton:function(){var b=document.getElementById('temaB');if(b)b.textContent=this.actual()==='claro'?'🌙 Modo oscuro':'☀️ Modo claro'}};
document.addEventListener('DOMContentLoaded',function(){var w=document.querySelector('aside .who');if(!w||document.getElementById('temaB'))return;
 var b=document.createElement('button');b.id='temaB';b.className='btn ghost sm temaB';b.type='button';b.onclick=function(){TEMA.cambiar()};
 var s2=w.querySelector('.aSalir');w.insertBefore(b,s2);TEMA.boton()});
})();
