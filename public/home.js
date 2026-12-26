/* Upward: shared motion for every page. Without this file each page is complete and still. */
(function(){
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,arrow='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10"/></svg>';

  /* 1. page headline: letters near the pointer rise and turn blue; one wave when the page opens */
  var h=document.querySelector('h1');
  if(h&&!calm){
    var said=document.createElement('span'),chars=[];
    said.className='sr';said.textContent=h.textContent;
    var show=document.createElement('span');show.setAttribute('aria-hidden','true');
    while(h.firstChild)show.appendChild(h.firstChild);
    var walk=document.createTreeWalker(show,NodeFilter.SHOW_TEXT),texts=[],n;
    while(n=walk.nextNode())texts.push(n);
    texts.forEach(function(t){
      var f=document.createDocumentFragment();
      t.data.split(/( )/).forEach(function(part){
        if(part===' '||!part){f.appendChild(document.createTextNode(part));return}
        var w=document.createElement('span');w.className='wd';
        part.split('').forEach(function(c){
          if(c==='\u00a0'){w.appendChild(document.createTextNode(c));return}
          var s=document.createElement('span');s.className='ch';s.textContent=c;s.style.setProperty('--n',chars.length);chars.push(s);w.appendChild(s)});
        f.appendChild(w)});
      t.parentNode.replaceChild(f,t)});
    h.appendChild(said);h.appendChild(show);h.classList.add('lift','hello');
    setTimeout(function(){h.classList.remove('hello')},1200+chars.length*22);
    var spots=null,ask=0,mx,my;
    function measure(){var a=h.getBoundingClientRect();spots=chars.map(function(c){var r=c.getBoundingClientRect(),k=parseFloat(c.style.getPropertyValue('--k'))||0;return[r.left-a.left+r.width/2,r.top-a.top+r.height/2,k]})}
    function paint(){ask=0;var a=h.getBoundingClientRect();chars.forEach(function(c,i){var d=Math.hypot(mx-a.left-spots[i][0],(my-a.top-spots[i][1])*1.3),k=Math.max(0,1-d/120);c.style.setProperty('--k',(k*k*(3-2*k)).toFixed(3))})}
    if(matchMedia('(hover:hover)').matches){
      h.addEventListener('pointerenter',measure);
      h.addEventListener('pointermove',function(e){if(!spots)measure();mx=e.clientX;my=e.clientY;if(!ask)ask=requestAnimationFrame(paint)});
      h.addEventListener('pointerleave',function(){if(ask)cancelAnimationFrame(ask);ask=0;chars.forEach(function(c){c.style.setProperty('--k',0)})});
      addEventListener('resize',function(){spots=null});
    }
  }

  /* 2. section headings come up once */
  if(!calm&&'IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
    document.querySelectorAll('main h2').forEach(function(x){var s=document.createElement('span');while(x.firstChild)s.appendChild(x.firstChild);x.appendChild(s);x.classList.add('up1');io.observe(x)});
  }

  /* 3. arrow on the main buttons */
  document.querySelectorAll('main .btn[href*="calendar"]').forEach(function(b){var s=document.createElement('span');s.className='go';s.innerHTML=arrow;b.appendChild(s)});
})();
/* Home: the line of service boxes. On computers one box is open at a time; everywhere else all four are open and nothing here is needed. */
(function(){
  var d=document.documentElement,$=function(s){return document.querySelector(s)},room=matchMedia('screen and (min-width:1100px) and (hover:hover) and (prefers-reduced-motion:no-preference)'),on=false;
  function fit(){on=room.matches;d.classList.toggle('boxes',on)}
  fit();room.addEventListener('change',fit);
  addEventListener('beforeprint',function(){d.classList.remove('boxes')});addEventListener('afterprint',fit);
  /* service boxes: one open at a time, its picture draws itself */
  document.querySelectorAll('.opn .pic').forEach(function(p){var a=p.querySelectorAll('path,rect,circle,ellipse,text');a.forEach(function(x,i){x.style.setProperty('--i',(i/a.length).toFixed(3));if(x.getAttribute('stroke-dasharray')===null&&x.nodeName!=='text')x.setAttribute('pathLength',1)})});
  function play(l){var p=l.querySelector('.pic');clearTimeout(p.t);p.classList.remove('dr');void p.offsetWidth;p.classList.add('dr');p.t=setTimeout(function(){p.classList.remove('dr')},2100)}
  document.querySelectorAll('.opn li').forEach(function(l){function o(){if(!on)return void(l.querySelector('.pic').classList.contains('dr')||play(l));if(l.classList.contains('on'))return;l.parentNode.querySelectorAll('li').forEach(function(x){x.classList.toggle('on',x===l)});play(l)}l.addEventListener('pointerenter',o);l.addEventListener('focusin',o)});
  if('IntersectionObserver' in window)new IntersectionObserver(function(es,io){if(es[0].isIntersecting){io.disconnect();document.querySelectorAll(on?'.opn li.on':'.opn li').forEach(play)}},{threshold:.5}).observe($('.opn'));
})();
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
  document.addEventListener('keydown',function(e){if(e.key==='Escape')dds.forEach(function(m){if(m.open){m.open=false;m.querySelector('summary').focus()}})});
})();
