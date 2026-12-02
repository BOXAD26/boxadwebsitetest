/* BOXAD. pizza box: QR pattern, calm pointer parallax, brand cycling. */
(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var EN=document.documentElement.lang==='en';
/* QR-like pattern (decorative, not a working code) */
function qr(el,seed){var n=21,s=seed,h='';function f(x,y){function inF(ox,oy){var a=x-ox,b=y-oy;if(a<0||b<0||a>6||b>6)return null;return(a===0||a===6||b===0||b===6)||(a>=2&&a<=4&&b>=2&&b<=4)}
  var r=inF(0,0);if(r===null)r=inF(14,0);if(r===null)r=inF(0,14);return r}
  for(var y=0;y<n;y++)for(var x=0;x<n;x++){var v=f(x,y);if(v===null){if((x===7||y===7||x===13&&y<8||y===13&&x<8)){v=false}else if(x===6||y===6){v=(x+y)%2===0}else{s=(s*9301+49297)%233280;v=s/233280>.5}}h+='<i'+(v?'':' class="o"')+'></i>'}el.innerHTML=h}
document.querySelectorAll('.pqr').forEach(function(q,i){qr(q,97+i*13)});
/* calm parallax: eased, max 4 degrees */
document.querySelectorAll('[data-ptilt]').forEach(function(st){var b=st.querySelector('.pbox');if(!b||RM||matchMedia('(hover:none)').matches)return;
  var tx=0,ty=0,cx=0,cy=0,raf=0;function loop(){cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;b.style.setProperty('--tx',cx.toFixed(2)+'deg');b.style.setProperty('--ty',cy.toFixed(2)+'deg');
    if(Math.abs(tx-cx)>.01||Math.abs(ty-cy)>.01)raf=requestAnimationFrame(loop);else raf=0}
  function go(){if(!raf)raf=requestAnimationFrame(loop)}
  st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*8;ty=-((e.clientY-r.top)/r.height-.5)*6;go()});
  st.addEventListener('pointerleave',function(){tx=0;ty=0;go()})});
/* paint a sponsor on a lid */
window.boxadPaint=function(box,d){var sw=box.querySelector('.pp-mid');function set(){box.style.setProperty('--lc',d.col);
  box.querySelector('.pp-mark').textContent=(d.name||'?').trim().charAt(0).toUpperCase();box.querySelector('.pp-name').textContent=d.name;
  box.querySelector('.pp-cat').textContent=d.cat;box.querySelector('.pp-msg').textContent=d.msg}
  if(RM||d.instant){set();return}sw.classList.add('out');setTimeout(function(){set();sw.classList.remove('out')},420)};
/* boxes marked data-cycle show made-up example sponsors */
var EX=EN?[{cat:'Kitchen showroom',name:'Lumera Cucine',msg:'Visit the showroom',col:'#E8412C'},{cat:'Tyre centre',name:'Vertis Gomme',msg:'Tyre change with a gift',col:'#2C6E49'},{cat:'Estate agent',name:'Tavelo Case',msg:'Free valuation in your area',col:'#1A1714'},{cat:'Car dealer',name:'Orvana Auto',msg:'Book a test drive',col:'#2B5BA8'}]
         :[{cat:'Showroom cucine',name:'Lumera Cucine',msg:'Visita in showroom',col:'#E8412C'},{cat:'Gommista',name:'Vertis Gomme',msg:'Cambio gomme con un regalo',col:'#2C6E49'},{cat:'Agenzia immobiliare',name:'Tavelo Case',msg:'Valutazione gratuita in zona',col:'#1A1714'},{cat:'Concessionaria',name:'Orvana Auto',msg:'Prenota un test drive',col:'#2B5BA8'}];
document.querySelectorAll('.pbox[data-cycle]').forEach(function(b,j){if(RM)return;var k=0;setInterval(function(){if(document.hidden)return;k=(k+1)%EX.length;boxadPaint(b,EX[(k+j)%EX.length])},5200)});
})();
