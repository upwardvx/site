/* small touches on top of the climb. Everything here is optional: the page is complete without it */
(function(){
  var d=document.documentElement,$=function(s){return document.querySelector(s)},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!calm)d.classList.add('calm-off');
  /* underlines and steps draw once, when seen */
  var see=[].slice.call(document.querySelectorAll('.pen,#how .g4'));
  function seen(x){x.classList.add(x.classList.contains('pen')?'drawn':'seen')}
  if(calm||!('IntersectionObserver' in window))see.forEach(seen);
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){seen(e.target);io.unobserve(e.target)}})},{rootMargin:'-70px 0px -6% 0px',threshold:.25});see.forEach(function(x){io.observe(x)})}
  /* where Sidd is today, in the menu: the city, its time and temperature, and how far that is from the visitor's own clock. It comes from
     our own small file. Without it, it's Los Angeles and its time. A temperature shows only while it's under two hours old */
  var LA='America/Los_Angeles',lt=document.querySelectorAll('.lt,.ltm'),air=null,clock=function(z){return new Intl.DateTimeFormat('en-US',{timeZone:z,hour:'numeric',minute:'2-digit',hourCycle:'h23'})},fm=clock(LA),here=fm,town='Los\u00a0Angeles',zone=LA,
    SUN='<circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M5 5l1.7 1.7M17.3 17.3 19 19M5 19l1.7-1.7M17.3 6.7 19 5"/>',MOON='<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/>';
  function gap(now){var p={},h,n;now=new Date(Math.floor(now/6e4)*6e4);new Intl.DateTimeFormat('en-US',{timeZone:zone,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(now).forEach(function(x){p[x.type]=+x.value});
    n=Math.round((Date.UTC(p.year,p.month-1,p.day,p.hour%24,p.minute)-now)/6e4)+now.getTimezoneOffset();if(Math.abs(n)<15)return'';h=Math.abs(n)/60;
    return(h<1?Math.round(h*60)+' minutes':Math.floor(h)+({25:'¼',50:'½',75:'¾'}[Math.round(h%1*100)]||'')+(h===1?' hour':' hours'))+(n>0?' ahead of\u00a0you':' behind\u00a0you')}
  function tell(){var now=new Date(),p=here.format(now).split(':'),m=p[0]*60+ +p[1],age=air&&air.at?now-Date.parse(air.at):NaN,ok=age>-6e5&&age<72e5&&typeof air.f==='number',far=gap(now);
    lt.forEach(function(e){var t=e.querySelector('.tm'),f=e.querySelector('.far');if(!f){f=document.createElement('i');f.className='far';t.parentNode.appendChild(f)}
      t.previousSibling.nodeValue=town+' ';t.textContent=((p[0]%12)||12)+':'+p[1]+'\u00a0'+(m<720?'AM':'PM');e.querySelector('.dg').textContent=ok?', '+air.f+'°':'';f.textContent=far;var s=e.querySelector('svg');if(s)s.innerHTML=m>=390&&m<1020?SUN:MOON;e.hidden=false})}
  if(lt.length){var up=0,go=function(){if(!up){up=1;setInterval(tell,15000)}tell()};
    if(window.fetch&&/^https?:$/.test(location.protocol)){setTimeout(function(){up||go()},1200);
      fetch('/weather.json').then(function(r){return r.ok?r.json():null}).then(function(w){if(w){air=w;if(w.tz&&w.city&&!w.home){try{here=clock(w.tz);zone=w.tz;town='In '+w.city.replace(/ /g,'\u00a0')}catch(e){here=fm;zone=LA;air=null}}}go()}).catch(go)}
    else go()}
  /* tool names: above the top row, below the bottom row */
  document.querySelectorAll('.works .lg+.lg li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip'),r=li.getBoundingClientRect();if(!t)return;t.classList.add('dn');t.style.top=r.bottom+6+'px'})});
  document.querySelectorAll('.works .lg:first-child li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip');if(t)t.classList.remove('dn')})});
  /* menus close on a click elsewhere, a pick, or Escape */
  var dds=[].slice.call(document.querySelectorAll('.dd'));
  document.addEventListener('click',function(e){dds.forEach(function(m){if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false})});
  dds.forEach(function(m){m.addEventListener('focusout',function(e){if(e.relatedTarget&&!m.contains(e.relatedTarget))m.open=false})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')dds.forEach(function(m){if(m.open){m.open=false;m.querySelector('summary').focus()}})});
})();
