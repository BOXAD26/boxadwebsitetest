/* BOXAD. pizza box: paint a sponsor on the lid, fit long names, cycle example brands. */
(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var EN=document.documentElement.lang==='en';
function fit(box){var n=box.querySelector('.pp-name');if(!n||!n.getComputedTextLength)return;n.setAttribute('font-size','88');var w=n.getComputedTextLength(),max=600;if(w>max)n.setAttribute('font-size',String(Math.max(40,Math.floor(88*max/w))));
  var g=box.querySelector('.pp-gift'),gb=box.querySelector('.pp-giftbg');if(g&&gb)gb.setAttribute('width',String(Math.ceil(g.getComputedTextLength()+56)))}
window.boxadPaint=function(box,d){var mid=box.querySelector('.pp-mid');function set(){
  box.querySelector('.pp-markbg').setAttribute('fill',d.col);box.querySelector('.pp-mark').textContent=(d.name||'?').trim().charAt(0).toUpperCase();
  box.querySelector('.pp-name').textContent=d.name;box.querySelector('.pp-cat').textContent=(d.cat||'').toUpperCase();
  ['.pp-msg','.pp-gift'].forEach(function(s){box.querySelector(s).setAttribute('fill',d.col)});box.querySelector('.pp-giftbg').setAttribute('stroke',d.col);
  box.querySelector('.pp-msg').textContent=d.msg;fit(box)}
  if(RM||d.instant){set();return}mid.classList.add('out');setTimeout(function(){set();mid.classList.remove('out')},420)};
function ready(){document.querySelectorAll('.pbox').forEach(fit)}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ready);else ready();
var EX=EN?[{cat:'Kitchen showroom',name:'Lumera Cucine',msg:'Visit the showroom',col:'#E8412C'},{cat:'Tyre centre',name:'Vertis Pneumatici',msg:'Tyre change with a gift',col:'#2C6E49'},{cat:'Estate agent',name:'Tavelo Case',msg:'Free valuation in your area',col:'#1A1714'},{cat:'Car dealer',name:'Orvana Auto',msg:'Book a test drive',col:'#2B5BA8'}]
         :[{cat:'Showroom cucine',name:'Lumera Cucine',msg:'Visita in showroom',col:'#E8412C'},{cat:'Pneumatici',name:'Vertis Pneumatici',msg:'Cambio gomme con un regalo',col:'#2C6E49'},{cat:'Agenzia immobiliare',name:'Tavelo Case',msg:'Valutazione gratuita in zona',col:'#1A1714'},{cat:'Concessionaria',name:'Orvana Auto',msg:'Prenota un test drive',col:'#2B5BA8'}];
document.querySelectorAll('.pbox[data-cycle]').forEach(function(b,j){if(RM)return;var k=0;setInterval(function(){if(document.hidden)return;k=(k+1)%EX.length;boxadPaint(b,EX[(k+j)%EX.length])},5200)});
})();
