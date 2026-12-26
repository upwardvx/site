/* small touches on top of the climb. Everything here is optional: the page is complete without it */
(function(){
  var d=document.documentElement,$=function(s){return document.querySelector(s)},calm=matchMedia('(prefers-reduced-motion:reduce)').matches,mouse=matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(!calm)d.classList.add('calm-off');
  /* pen marks are redrawn at their real size, so the line keeps one even width */
  var inks=[].slice.call(document.querySelectorAll('.pen svg'));
  function ink(){inks.forEach(function(s){var p=s.firstChild,v=s.v||(s.v=s.getAttribute('viewBox').split(' ')),o=s.o||(s.o=p.getAttribute('d')),w=s.clientWidth,h=s.clientHeight,i=0;if(!w)return;s.setAttribute('viewBox','0 0 '+w+' '+h);p.setAttribute('d',o.replace(/(\d*\.?\d+)|-/g,function(m){return m==='-'?' ':(m*(i++%2?h/v[3]:w/v[2])).toFixed(1)}))})}
  ink();addEventListener('resize',ink);if(document.fonts)document.fonts.ready.then(ink);
  /* pen marks and steps draw once, when seen */
  var see=[].slice.call(document.querySelectorAll('.pen,#how .g4'));
  function seen(x){x.classList.add(x.classList.contains('pen')?'drawn':'seen')}
  if(calm||!('IntersectionObserver' in window))see.forEach(seen);
  else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){seen(e.target);io.unobserve(e.target)}})},{rootMargin:'-70px 0px -6% 0px',threshold:.25});see.forEach(function(x){io.observe(x)})}
  /* dots light up around the pointer and drift upward while it moves */
  if(mouse&&!calm){var L=document.createElement('div');L.className='lamp';L.setAttribute('aria-hidden','true');document.body.appendChild(L);var q=0,x,y,t;
    addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;if(!q)q=requestAnimationFrame(function(){q=0;L.style.setProperty('--x',x+'px');L.style.setProperty('--y',y+'px')});L.classList.add('on','go');clearTimeout(t);t=setTimeout(function(){L.classList.remove('go')},900)},{passive:true});
    d.addEventListener('pointerleave',function(){L.classList.remove('on','go')})}
  /* the sample happens at the visitor's own time */
  var now=new Date(),h=now.getHours(),head=$('#sample .top b'),sub=$('#sample .top span');
  if(head){head.textContent='A customer texts at '+now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'}).replace(/\s/,'\u00a0');sub.textContent=h>=18||h<7?'You’re off the\u00a0clock':'You’re with a\u00a0customer';if(h<7)document.querySelectorAll('#sample .b').forEach(function(b){b.textContent=b.textContent.replace('booked for tomorrow','booked for today')})}
  /* Los Angeles, now */
  var la=$('.la');
  function tell(){var n=new Date(),z={timeZone:'America/Los_Angeles'},H=+new Intl.DateTimeFormat('en-US',{timeZone:z.timeZone,hour:'numeric',hourCycle:'h23'}).format(n),s='It’s '+n.toLocaleTimeString('en-US',{timeZone:z.timeZone,hour:'numeric',minute:'2-digit'})+' in Los\u00a0Angeles';la.textContent=H>=22||H<7?s+'. I’ll see your note in the\u00a0morning.':s+'.';la.hidden=false}
  if(la){tell();setInterval(tell,30000);}
  /* tool names: above the top row, below the bottom row */
  document.querySelectorAll('.works .lg+.lg li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip'),r=li.getBoundingClientRect();if(!t)return;t.classList.add('dn');t.style.top=r.bottom+6+'px'})});
  document.querySelectorAll('.works .lg:first-child li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip');if(t)t.classList.remove('dn')})});
  /* menus close on a click elsewhere, a pick, or Escape */
  var dds=[].slice.call(document.querySelectorAll('.dd'));
  document.addEventListener('click',function(e){dds.forEach(function(m){if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false})});
  dds.forEach(function(m){m.addEventListener('focusout',function(e){if(e.relatedTarget&&!m.contains(e.relatedTarget))m.open=false})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')dds.forEach(function(m){if(m.open){m.open=false;m.querySelector('summary').focus()}})});
})();
