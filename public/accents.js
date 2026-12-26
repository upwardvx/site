/* small touches on top of the climb. Everything here is optional: the page is complete without it */
(function(){
  var d=document.documentElement,$=function(s){return document.querySelector(s)},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!calm)d.classList.add('calm-off');
  /* underlines and steps draw once, when seen */
  var see=[].slice.call(document.querySelectorAll('.pen,#how .g4'));
  function seen(x){x.classList.add(x.classList.contains('pen')?'drawn':'seen')}
  if(calm||!('IntersectionObserver' in window))see.forEach(seen);
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){seen(e.target);io.unobserve(e.target)}})},{rootMargin:'-70px 0px -6% 0px',threshold:.25});see.forEach(function(x){io.observe(x)})}
  /* the sample happens at the visitor's own time */
  var now=new Date(),h=now.getHours(),head=$('#sample .top b'),sub=$('#sample .top span');
  if(head){head.textContent='A customer texts at '+now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s/,'\u00a0');sub.textContent=h>=18||h<7?'You’re off the\u00a0clock':'You’re with a\u00a0customer';if(h<7)document.querySelectorAll('#sample .b').forEach(function(b){b.textContent=b.textContent.replace('booked for tomorrow','booked for today')})}
  /* Los Angeles time in the menu. The temperature comes from our own small file and only shows while it's under two hours old */
  var lt=document.querySelectorAll('.lt,.ltm'),air=null,fm=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'numeric',minute:'2-digit',hourCycle:'h23'}),
    SUN='<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M5 19l1.7-1.7M17.3 6.7 19 5"/>',MOON='<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>';
  function tell(){var p=fm.format(new Date()).split(':'),m=p[0]*60+ +p[1],age=air?Date.now()-Date.parse(air.at):NaN,ok=age>-6e5&&age<72e5;
    lt.forEach(function(e){e.querySelector('.tm').textContent=((p[0]%12)||12)+':'+p[1]+'\u00a0'+(m<720?'AM':'PM');e.querySelector('.dg').textContent=ok?', '+air.f+'°':'';var s=e.querySelector('svg');if(s)s.innerHTML=m>=390&&m<1020?SUN:MOON;e.hidden=false})}
  if(lt.length){tell();setInterval(tell,15000);
    if(window.fetch&&/^https?:$/.test(location.protocol))fetch('/weather.json').then(function(r){return r.ok?r.json():null}).then(function(w){if(w&&typeof w.f==='number'&&w.f>-20&&w.f<135){air=w;tell()}}).catch(function(){})}
  /* tool names: above the top row, below the bottom row */
  document.querySelectorAll('.works .lg+.lg li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip'),r=li.getBoundingClientRect();if(!t)return;t.classList.add('dn');t.style.top=r.bottom+6+'px'})});
  document.querySelectorAll('.works .lg:first-child li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip');if(t)t.classList.remove('dn')})});
  /* menus close on a click elsewhere, a pick, or Escape */
  var dds=[].slice.call(document.querySelectorAll('.dd'));
  document.addEventListener('click',function(e){dds.forEach(function(m){if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false})});
  dds.forEach(function(m){m.addEventListener('focusout',function(e){if(e.relatedTarget&&!m.contains(e.relatedTarget))m.open=false})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')dds.forEach(function(m){if(m.open){m.open=false;m.querySelector('summary').focus()}})});
})();
