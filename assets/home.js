/* BOXAD. home v3: reveals, word-by-word statement, sticky story, 3D box tilt, live lid builder. No libraries, no cookies. */
(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var EN=document.documentElement.lang==='en';
var body=document.body;

/* reveal on scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('[data-r]').forEach(function(el){io.observe(el)});

/* header goes dark over dark sections */
var darks=[].slice.call(document.querySelectorAll('.x-hero,.dk,.qf-sec'));
var hd=document.querySelector('header');function hdr(){var y=(hd?hd.offsetHeight:70)+8,on=false;darks.forEach(function(d){var r=d.getBoundingClientRect();if(r.top<=y&&r.bottom>y)on=true});body.classList.toggle('on-dark',on)}

/* statement: light words as it scrolls */
var say=document.querySelector('.x-say p'),words=[];
if(say){say.innerHTML=say.innerHTML.replace(/<em>(.*?)<\/em>/g,function(m,t){return t.split(' ').map(function(w){return '\u0001'+w}).join(' ')})
  .split(' ').map(function(w){var h=w.charAt(0)==='\u0001';return '<span'+(h?' class="hl"':'')+'>'+(h?w.slice(1):w)+'</span>'}).join(' ');
  words=[].slice.call(say.querySelectorAll('span'))}
function sayStep(){if(!words.length)return;var r=say.getBoundingClientRect(),vh=innerHeight;
  var p=RM?1:Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));var n=Math.round(p*words.length);
  words.forEach(function(w,i){w.classList.toggle('lit',i<n)})}

/* sticky story */
var steps=[].slice.call(document.querySelectorAll('.st')),scenes=[].slice.call(document.querySelectorAll('.scene'));
function story(){if(!steps.length)return;var mid=innerHeight*.55,cur=0;
  steps.forEach(function(s,i){if(s.getBoundingClientRect().top<mid)cur=i});
  steps.forEach(function(s,i){s.classList.toggle('on',i===cur)});scenes.forEach(function(s,i){s.classList.toggle('on',i===cur)})}

var tick=false;function onScroll(){if(tick)return;tick=true;requestAnimationFrame(function(){hdr();sayStep();story();tick=false})}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();

/* decorative QR pattern (not a real code) */
function qr(el,seed){var h='',s=seed||7;for(var y=0;y<11;y++)for(var x=0;x<11;x++){
  var f=(x<3&&y<3)||(x>7&&y<3)||(x<3&&y>7);var on=f?!(x%2===1&&y%2===1&&(x===1||x===9)&&(y===1||y===9)):((s=(s*9301+49297)%233280)/233280)>.52;
  if(f){var lx=x>7?x-8:x,ly=y>7?y-8:y;on=!(lx===1&&ly===1)?true:true;if(lx===1&&ly===1)on=false;if((lx===0||lx===2||ly===0||ly===2))on=true}
  h+='<i'+(on?'':' class="o"')+'></i>'}el.innerHTML=h}
document.querySelectorAll('.qr').forEach(function(q,i){qr(q,11+i*5)});

/* 3D tilt follows the pointer */
document.querySelectorAll('[data-tilt]').forEach(function(st){var b=st.querySelector('.box3d');if(!b||RM)return;
  st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    b.style.setProperty('--rz',(-34+x*22)+'deg');b.style.setProperty('--rx',(56-y*16)+'deg')});
  st.addEventListener('pointerleave',function(){b.style.removeProperty('--rz');b.style.removeProperty('--rx')})});

/* hero lid cycles through example brands (made-up names) */
var demo=document.querySelector('.x-hero .box3d');
var EX=EN?[['Kitchen showroom','Lumera Cucine','Visit the showroom','#E8412C'],['Solar panels','Sorvia Solare','Free survey: scan the code','#2C6E49'],['Estate agent','Tavelo Case','Free valuation in your area','#1A1714'],['Car dealer','Orvana Auto','Book a test drive','#E8412C']]
         :[['Showroom cucine','Lumera Cucine','Visita in showroom','#E8412C'],['Impianti solari','Sorvia Solare','Sopralluogo gratuito: inquadra il codice','#2C6E49'],['Agenzia immobiliare','Tavelo Case','Valutazione gratuita nel tuo quartiere','#1A1714'],['Concessionaria','Orvana Auto','Prenota un test drive','#E8412C']];
function paint(box,c,n,m,col){box.style.setProperty('--lc',col);box.querySelector('.lid-cat').textContent=c;box.querySelector('.lid-name').textContent=n;box.querySelector('.lid-msg').textContent=m}
if(demo&&!RM){var k=0;setInterval(function(){if(document.hidden)return;k=(k+1)%EX.length;var nm=demo.querySelector('.lid-name'),ms=demo.querySelector('.lid-msg');
  nm.classList.add('fade');ms.classList.add('fade');setTimeout(function(){paint(demo,EX[k][0],EX[k][1],EX[k][2],EX[k][3]);nm.classList.remove('fade');ms.classList.remove('fade')},380)},3200)}

/* live lid builder */
var bx=document.querySelector('.builder');
if(bx){var box=bx.querySelector('.box3d'),inp=bx.querySelector('#b-name'),cat=EN?'Car dealer':'Concessionaria',msg=bx.querySelector('[data-cat][aria-pressed="true"]').dataset.msg,col='#E8412C';
  function upd(){var v=inp.value.trim()||(EN?'Your business':'La tua attività');paint(box,cat,v,msg,col)}
  inp.addEventListener('input',upd);
  bx.querySelectorAll('[data-cat]').forEach(function(b){b.addEventListener('click',function(){bx.querySelectorAll('[data-cat]').forEach(function(o){o.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');cat=b.dataset.cat;msg=b.dataset.msg;upd()})});
  bx.querySelectorAll('[data-col]').forEach(function(b){b.style.background=b.dataset.col;b.addEventListener('click',function(){bx.querySelectorAll('[data-col]').forEach(function(o){o.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');col=b.dataset.col;upd()})});
  bx.querySelector('[data-go]').addEventListener('click',function(){var f=document.querySelector('#anteprima input[name="Azienda"],#anteprima input[name="Business"]');if(f&&inp.value.trim())f.value=inp.value.trim()});
  upd()}

/* paths: subtle tilt */
if(!RM)document.querySelectorAll('.x-paths .path').forEach(function(p){p.addEventListener('pointermove',function(e){var r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.transform='perspective(800px) rotateY('+x*6+'deg) rotateX('+(-y*6)+'deg) translateY(-3px)'});p.addEventListener('pointerleave',function(){p.style.transform=''})});
})();
