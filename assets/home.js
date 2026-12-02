/* BOXAD. home v3: reveals, word-by-word statement, sticky story, 3D box tilt, live lid builder. No libraries, no cookies. */
(function(){
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var EN=document.documentElement.lang==='en';
var body=document.body;

/* reveal on scroll (subpages: tag section content automatically) */
if(body.classList.contains('hsub'))document.querySelectorAll('main .band>.wrap>*,main .vs>.wrap>*,main .proof li').forEach(function(el,i){if(!el.hasAttribute('data-r'))el.setAttribute('data-r',String(i%3+1))});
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

/* live lid builder (uses the shared pizza box) */
var bx=document.querySelector('.builder');
if(bx){var box=bx.querySelector('.pbox'),inp=bx.querySelector('#b-name'),on=bx.querySelector('[data-cat][aria-pressed="true"]'),cat=on.dataset.cat,msg=on.dataset.msg,col='#E8412C',tm=0;
  function upd(instant){var v=inp.value.trim()||(EN?'Your business':'La tua attività');window.boxadPaint&&boxadPaint(box,{cat:cat,name:v,msg:msg,col:col,instant:instant})}
  inp.addEventListener('input',function(){clearTimeout(tm);tm=setTimeout(function(){upd(true)},60)});
  bx.querySelectorAll('[data-cat]').forEach(function(b){b.addEventListener('click',function(){bx.querySelectorAll('[data-cat]').forEach(function(o){o.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');cat=b.dataset.cat;msg=b.dataset.msg;upd()})});
  bx.querySelectorAll('[data-col]').forEach(function(b){b.style.background=b.dataset.col;b.addEventListener('click',function(){bx.querySelectorAll('[data-col]').forEach(function(o){o.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');col=b.dataset.col;upd(true)})});
  bx.querySelector('[data-go]').addEventListener('click',function(){var f=document.querySelector('#anteprima input[name="Azienda"],#anteprima input[name="Business"]');if(f&&inp.value.trim())f.value=inp.value.trim()});
  setTimeout(function(){upd(true)},0)}

/* phone menu closes after a tap (same-page jumps) */
document.querySelectorAll(".mnav a").forEach(function(a){a.addEventListener("click",function(){var d=a.closest("details");if(d)d.open=false})});
})();
