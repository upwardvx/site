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
  /* the plane window: the sky by Los Angeles time, and a shade that works the menu's light and dark button */
  var win=$('.win'),sh=$('.shade'),sb=$('.shade button'),th=$('#theme');
  /* minute of the day: sky top, sky bottom, cloud brightness, color, stars, sun glow, night tint */
  var K=[[0,'#040C1B','#143A72',.66,1.1,1,.14,.8],[300,'#081630','#1D4A86',.68,1.1,.8,.14,.78],[375,'#1B4F96','#9CC8F5',.9,1.05,.1,.35,.25],[480,'#1F7BE8','#BFE0FF',1.02,1,0,.6,0],[720,'#0062E0','#8FC7FF',1.06,1,0,.7,0],[960,'#0A66DA','#B5DAFF',1.03,1,0,.6,0],[1050,'#134F9F','#C2E1FF',.95,1.05,.05,.45,.2],[1125,'#0A2A5C','#4E8FD6',.75,1.1,.55,.2,.6],[1230,'#061227','#163F7C',.68,1.1,1,.14,.84],[1440,'#040C1B','#143A72',.66,1.1,1,.14,.8]];
  function mix(a,b,t){return typeof a==='number'?a+(b-a)*t:'#'+[1,3,5].map(function(i){return('0'+Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16)).slice(-2)}).join('')}
  function paint(){var p=fm.format(new Date()).split(':'),m=p[0]*60+ +p[1],i=0;while(K[i+1][0]<m)i++;var a=K[i],b=K[i+1],t=(m-a[0])/(b[0]-a[0]);['--s1','--s2','--cb','--cs','--st','--og','--ti'].forEach(function(n,j){win.style.setProperty(n,mix(a[j+1],b[j+1],t))})}
  if(win){paint();setInterval(paint,60000);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){win.classList.toggle('on',e[0].isIntersecting)}).observe(win);
    if(th){var UP=.13,DN=.34,y0=null,moved=0,mq=matchMedia('(prefers-color-scheme: dark)'),
      dark=function(){return(d.getAttribute('data-theme')||(mq.matches?'dark':'light'))==='dark'},
      rest=function(){sb.setAttribute('aria-checked',dark());sh.style.setProperty('--y',dark()?DN:UP)};
      sb.hidden=false;rest();mq.addEventListener('change',rest);new MutationObserver(rest).observe(d,{attributes:true,attributeFilter:['data-theme']});
      sb.addEventListener('pointerdown',function(e){moved=0;if(e.pointerType==='mouse'&&e.button===0){y0=e.clientY;sb.setPointerCapture(e.pointerId);sh.classList.add('drag')}});
      sb.addEventListener('pointermove',function(e){if(y0===null)return;var g=e.clientY-y0;moved=Math.max(moved,Math.abs(g));sh.style.setProperty('--y',Math.max(UP,Math.min(1,(dark()?DN:UP)+g/sh.clientHeight)))});
      var drop=function(e){if(y0===null)return;y0=null;sh.classList.remove('drag');var want=parseFloat(sh.style.getPropertyValue('--y'))>(UP+DN)/2;if(moved>6&&e.type==='pointerup'&&want!==dark())th.click();else rest()};
      sb.addEventListener('pointerup',drop);sb.addEventListener('pointercancel',drop);
      sb.addEventListener('click',function(){if(moved<=6)th.click();moved=0})}}
  /* tool names: above the top row, below the bottom row */
  document.querySelectorAll('.works .lg+.lg li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip'),r=li.getBoundingClientRect();if(!t)return;t.classList.add('dn');t.style.top=r.bottom+6+'px'})});
  document.querySelectorAll('.works .lg:first-child li').forEach(function(li){li.addEventListener('pointerenter',function(){var t=document.querySelector('.tip');if(t)t.classList.remove('dn')})});
  /* menus close on a click elsewhere, a pick, or Escape */
  var dds=[].slice.call(document.querySelectorAll('.dd'));
  document.addEventListener('click',function(e){dds.forEach(function(m){if(m.open&&(!m.contains(e.target)||e.target.closest('a')))m.open=false})});
  dds.forEach(function(m){m.addEventListener('focusout',function(e){if(e.relatedTarget&&!m.contains(e.relatedTarget))m.open=false})});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')dds.forEach(function(m){if(m.open){m.open=false;m.querySelector('summary').focus()}})});
})();
/* the opening example: the same story for four kinds of business, changed only by a click. Without this file the first one simply stands there.
   Keep every line about as long as the first one's, so nothing wraps differently */
(function(){
  var box=document.querySelector('#sample'),demo=box&&box.querySelector('.demo');if(!demo)return;
  var KINDS=[
    {name:'Contractor',href:'/plumbing/',link:'See a plumbing\u00a0example'},
    {name:'Accountant',href:'/accounting/',link:'See an accounting\u00a0example',lines:['Can you do my taxes this year? I just started a business.\u00a0Priya.','Automatic reply: Got it, Priya. You’ll hear from us in the\u00a0morning.','Priya needs her taxes done. Saved as a new\u00a0lead.','Marcus, about a missing\u00a01099.','Offer Priya a call Tuesday at\u00a010?']},
    {name:'Ad agency',href:'/agencies/',link:'See an agency\u00a0example',lines:['Can you run ads for our three gyms? Erin, gym\u00a0owner.','Automatic reply: Got it, Erin. You’ll hear from us in the\u00a0morning.','Erin wants ads for three gyms. Saved as a new\u00a0lead.','Theo, about Monday’s\u00a0proposal.','Offer Erin a call Tuesday at\u00a010?']},
    {name:'Salon',href:'/ai-assistants/',link:'See AI\u00a0Assistants',lines:['Can I get a cut and color this week? It’s my first visit.\u00a0Noelle.','Automatic reply: Got it, Noelle. You’ll hear from us in the\u00a0morning.','Noelle wants a cut and color. Saved to your client\u00a0list.','Tess, about Friday’s\u00a0appointment.','Offer Noelle a spot Tuesday at\u00a010?']}];
  var cap=box.querySelector('.cap'),link=cap.querySelector('a'),ok=demo.querySelector('.ok'),swaps=[],buttons=[];
  function wrap(first,parent,tag,i){
    var w=document.createElement(tag);w.className='swap';parent.insertBefore(w,first);w.appendChild(first);first.classList.add('on');first.style.setProperty('--i',i);
    KINDS.slice(1).forEach(function(k){var c=first.cloneNode(false);c.classList.remove('on','s');c.textContent=k.lines[i];w.appendChild(c)});swaps.push(w)}
  demo.querySelectorAll('.b').forEach(function(b){wrap(b,b.parentNode,'div',swaps.length)});
  demo.querySelectorAll('.rr>span').forEach(function(s){var line=document.createElement('span'),head=s.querySelector('b');while(head.nextSibling)line.appendChild(head.nextSibling);s.appendChild(line);wrap(line,s,'span',swaps.length)});
  function show(n){
    demo.classList.add('rolled');swaps.forEach(function(w){[].forEach.call(w.children,function(c,i){c.classList.toggle('on',i===n)})});
    if(ok.getAttribute('aria-pressed')==='true')ok.click();
    link.href=KINDS[n].href;link.textContent=KINDS[n].link;buttons.forEach(function(b,i){b.setAttribute('aria-pressed',i===n)})}
  var note=document.createElement('span');note.className='nw';note.textContent='Samples. These businesses are made up.';cap.replaceChild(note,cap.firstChild);cap.insertBefore(document.createTextNode(' '),link);
  var bar=document.createElement('div');bar.className='kinds';bar.setAttribute('role','group');bar.setAttribute('aria-label','See it for');bar.innerHTML='<span aria-hidden="true">See it for</span>';
  KINDS.forEach(function(k,n){var b=document.createElement('button');b.type='button';b.textContent=k.name;b.setAttribute('aria-pressed',n===0);b.addEventListener('click',function(){show(n)});buttons.push(b);bar.appendChild(b)});
  box.insertBefore(bar,cap);
})();
