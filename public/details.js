/* five small details, 27 December 2026: the shade, "On this page", the free audit's extras, copy buttons, paper.
   One part per block. Each looks for its own piece of the page and stops if it isn't there. Without this file every page is complete */
(function(){
  var root=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)'),dark=matchMedia('(prefers-color-scheme: dark)');

  /* 1. light and dark come down like a window shade. The menu button and home's window both end up as a click on #theme,
     so this holds that click for a moment and lets it through inside the transition */
  var btn=document.getElementById('theme'),passing=false,run=null,rail=null;
  function isDark(){return(root.getAttribute('data-theme')||(dark.matches?'dark':'light'))==='dark'}
  function tidy(){run=null;root.classList.remove('uv-sh','uv-dn','uv-up');if(rail){rail.remove();rail=null}}
  if(btn&&document.startViewTransition)document.addEventListener('click',function(e){
    if(passing||calm.matches||document.hidden||!btn.contains(e.target))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(run)run.skipTransition();
    root.classList.remove('uv-dn','uv-up');root.classList.add('uv-sh');if(rail){rail.remove();rail=null}
    var t=run=document.startViewTransition(function(){
      passing=true;try{btn.click()}finally{passing=false}
      if(run!==t)return;
      root.classList.add(isDark()?'uv-dn':'uv-up');
      rail=document.createElement('i');rail.className='uv-rail';rail.setAttribute('aria-hidden','true');document.body.appendChild(rail)});
    t.ready.catch(function(){});t.finished.catch(function(){}).then(function(){if(run===t)tidy()});
  },true);
  /* leaving mid-way: let the page change have its own names back */
  addEventListener('pageswap',function(){if(run){run.skipTransition();tidy()}});

  /* copy buttons, used by 2 and 4 */
  var say=document.createElement('p');say.className='sr';say.setAttribute('role','status');
  function copy(text){
    if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(text).catch(function(){return old(text)});
    return old(text)}
  function old(text){return new Promise(function(ok,no){
    var a=document.activeElement,t=document.createElement('textarea'),y;t.value=text;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.appendChild(t);t.select();
    try{y=document.execCommand('copy')}catch(e){}t.remove();if(a&&a.focus)a.focus({preventScroll:true});y?ok():no()})}
  function button(name,icon,done,text){
    if(!say.parentNode)document.body.appendChild(say);
    var b=document.createElement('button'),tip,off=0;b.type='button';b.className='cpy';b.setAttribute('aria-label',name);
    b.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+icon+'</svg><svg class="t" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg><span class="cpt" aria-hidden="true">Copied</span>';
    tip=b.querySelector('.cpt');
    b.addEventListener('click',function(){
      clearTimeout(off);say.textContent='';
      function show(ok){
        tip.textContent=ok?'Copied':'Couldn\u2019t copy';b.classList.toggle('ok2',ok);
        tip.style.setProperty('--dx','0px');var r=b.getBoundingClientRect(),over=r.left+r.width/2+tip.offsetWidth/2-(root.clientWidth-8);if(over>0)tip.style.setProperty('--dx',-over+'px');
        b.classList.toggle('dn',r.top<112);b.classList.add('tipd');say.textContent=ok?done:'Couldn\u2019t copy';
        off=setTimeout(function(){b.classList.remove('tipd','ok2');say.textContent=''},2000)}
      copy(text()).then(function(){show(true)},function(){show(false)})});
    return b}
  var PAGES='<rect x="9" y="9" width="11" height="11" rx="2.500"/><path d="M5.500 15H5a1.500 1.500 0 0 1-1.500-1.500V5A1.500 1.500 0 0 1 5 3.500h8.500A1.500 1.500 0 0 1 15 5v.500"/>',
    CHAIN='<path d="M10 14a4.500 4.500 0 0 0 6.400 0l3-3A4.500 4.500 0 0 0 13 4.600l-1 1M14 10a4.500 4.500 0 0 0-6.400 0l-3 3A4.500 4.500 0 0 0 11 19.400l1-1"/>';

  /* 4. copy the email address: home's closing box and About */
  document.querySelectorAll('.fly .r .m,.about .acts .sc').forEach(function(a){
    var w=document.createElement('span');w.className='cpw';a.parentNode.insertBefore(w,a);w.appendChild(a);
    w.appendChild(button('Copy the email address',PAGES,'Email address copied',function(){return a.getAttribute('href').replace(/^mailto:|\?.*$/g,'')}))});

  /* 2. terms and privacy: "On this page", a link for every part, and the marker under the one you were sent to */
  (function(){
    var doc=document.querySelector('.legal .doc:not(.sa)'),hs=doc?[].slice.call(doc.querySelectorAll('h2')):[];if(hs.length<3)return;
    var nav=document.createElement('nav'),box=document.createElement('div'),p=document.createElement('p'),open=document.createElement('button'),ul=document.createElement('ul'),bar=document.createElement('i'),links=[],used={},now=-1,pick=-1,still=0,rest=false,ask=0,see=null;
    nav.className='toc';nav.setAttribute('aria-label','On this page');p.textContent='On this page';open.type='button';open.textContent='On this page';open.setAttribute('aria-expanded','false');open.setAttribute('aria-controls','toc-list');ul.id='toc-list';bar.className='bar';bar.setAttribute('aria-hidden','true');
    hs.forEach(function(h){
      var text=h.textContent.trim(),id=h.id||text.toLowerCase().replace(/[\u2018\u2019']/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      if(!h.id){while(used[id]||document.getElementById(id))id+='-2';h.id=id}used[id]=1;
      var s=document.createElement('span'),w=document.createElement('div'),li=document.createElement('li'),a=document.createElement('a');
      s.className='hl';while(h.firstChild)s.appendChild(h.firstChild);h.appendChild(s);
      w.className='hh';h.parentNode.insertBefore(w,h);w.appendChild(h);
      w.appendChild(button('Copy a link to \u201c'+text+'\u201d',CHAIN,'Link copied',function(){return location.origin+location.pathname+'#'+h.id}));
      a.href='#'+h.id;a.textContent=text.replace(/ (\S+)$/,'\u00a0$1');li.appendChild(a);ul.appendChild(li);links.push(a)});
    ul.appendChild(bar);box.appendChild(p);box.appendChild(open);box.appendChild(ul);nav.appendChild(box);
    var after=doc.querySelector('.upd')||doc.querySelector('h1');after.parentNode.insertBefore(nav,after.nextSibling);
    function flip(on){nav.classList.toggle('op',on);open.setAttribute('aria-expanded',on)}
    open.addEventListener('click',function(){flip(!nav.classList.contains('op'))});
    /* a phone's list closes before the page jumps, so the jump lands in the right place */
    ul.addEventListener('click',function(e){if(e.target.closest('a'))flip(false)});
    function mark(){ask=0;
      var end=innerHeight+scrollY>=root.scrollHeight-4,n=0;hs.forEach(function(h,i){if(h.getBoundingClientRect().top<=150)n=i});
      if(end)n=hs.length-1;if(pick>=0)n=pick;
      if(n!==now){if(links[now])links[now].removeAttribute('aria-current');now=n;links[n].setAttribute('aria-current','location')}
      bar.style.height=links[n].offsetHeight+'px';bar.style.transform='translateY('+links[n].parentNode.offsetTop+'px)'}
    function soon(){if(!ask)ask=requestAnimationFrame(mark)}
    /* the part you picked stays marked until you scroll on yourself */
    addEventListener('scroll',function(){if(rest){pick=-1;rest=false}clearTimeout(still);still=setTimeout(function(){rest=true},180);soon()},{passive:true});
    addEventListener('resize',soon);
    function arrive(){
      var id='';try{id=decodeURIComponent(location.hash.slice(1))}catch(e){}
      var i=hs.findIndex(function(h){return h.id===id});if(i<0)return;
      pick=i;rest=false;clearTimeout(still);still=setTimeout(function(){rest=true},900);soon();
      if(see)see.disconnect();hs.forEach(function(h){h.firstChild.classList.remove('drawn')});
      var s=hs[i].firstChild;void s.offsetWidth;
      if(calm.matches||!('IntersectionObserver' in window)){s.classList.add('drawn');return}
      see=new IntersectionObserver(function(es){if(es[0].isIntersecting){see.disconnect();s.classList.add('drawn')}},{rootMargin:'-60px 0px -10% 0px',threshold:1});see.observe(s)}
    addEventListener('hashchange',arrive);
    ul.addEventListener('click',function(e){var a=e.target.closest('a');if(a&&a.hash===location.hash)arrive()});
    arrive();mark();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
    /* the list above pushed the text down on phones: land on the right part again */
    if(pick>=0)hs[pick].scrollIntoView({behavior:'instant',block:'start'});
  })();

  /* 3. the free audit */
  (function(){
    var f=document.getElementById('pass');if(!f)return;
    /* a mistyped address: only the usual slips, only a suggestion, and never in the way of sending */
    var FIX={'gmail.com':'gmial gmai gmal gmil gmaill gmaiil gnail gamil ggmail gmali gimail gmail.co gmail.cm gmail.con gmail.om gmail.comm','yahoo.com':'yaho yahooo yhoo yahho yaoo yahoo.co yahoo.con yahoo.cm','hotmail.com':'hotmial hotmal hotmai hotmil hotmaill hotnail hotmail.co hotmail.con hotmail.cm','outlook.com':'outlok outloo outlock outllook outlook.co outlook.con outlook.cm','icloud.com':'iclod icoud iclould icloud.co icloud.con icloud.cm','aol.com':'aol.co aol.con aol.cm'},BAD={};
    Object.keys(FIX).forEach(function(k){FIX[k].split(' ').forEach(function(w){BAD[w.indexOf('.')<0?w+'.com':w]=k})});
    var mail=f.querySelector('input[name=mail]'),hint=document.createElement('p'),wait=0,down=false;
    hint.className='dym';hint.id='dym';hint.setAttribute('role','status');mail.parentNode.after(hint);
    function hide(){clearTimeout(wait);if(hint.firstChild)hint.textContent=''}
    function look(){
      clearTimeout(wait);if(f.classList.contains('busy')||f.classList.contains('done'))return;
      var v=mail.value.trim(),at=v.lastIndexOf('@'),good=at>0&&BAD[v.slice(at+1).toLowerCase()];
      if(!good)return hide();
      var full=v.slice(0,at+1)+good;if(hint.getAttribute('data-to')===full&&hint.firstChild)return;
      var b=document.createElement('button'),w=document.createElement('b');b.type='button';w.textContent=full;b.append('Did you mean ',w,'?');
      b.addEventListener('click',function(){mail.value=full;mail.dispatchEvent(new Event('input',{bubbles:true}));hide();mail.focus({preventScroll:true})});
      hint.setAttribute('data-to',full);hint.replaceChildren(b)}
    mail.addEventListener('input',function(){hide();wait=setTimeout(look,600)});
    /* leaving the box shows it at once, but never while a button is being pressed: the button must not move from under the finger */
    addEventListener('pointerdown',function(){down=true;clearTimeout(wait)},true);
    ['pointerup','pointercancel'].forEach(function(n){addEventListener(n,function(){down=false;if(mail.value)setTimeout(look,60)},true)});
    mail.addEventListener('change',function(){if(!down)look()});

    /* the receipt: the day it arrives, and a way into their own calendar. audit.js works out the day */
    function two(n){return('0'+n).slice(-2)}
    function ymd(d){return''+d.getFullYear()+two(d.getMonth()+1)+two(d.getDate())}
    function file(d){var next=new Date(d);next.setDate(next.getDate()+1);
      return['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//UpwardVX//Free audit//EN','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT','UID:audit-'+ymd(d)+'-'+Math.random().toString(36).slice(2,10)+'@upwardvx.com','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART;VALUE=DATE:'+ymd(d),'DTEND;VALUE=DATE:'+ymd(next),'SUMMARY:Free audit from UpwardVX arrives','DESCRIPTION:It comes by email from siddharth@upwardvx.com.','TRANSP:TRANSPARENT','END:VEVENT','END:VCALENDAR',''].join('\r\n')}
    /* only the date and our own words go in the link, never what the visitor typed */
    function google(d){var next=new Date(d);next.setDate(next.getDate()+1);
      return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Free audit from UpwardVX arrives')+'&dates='+ymd(d)+'/'+ymd(next)+'&details='+encodeURIComponent('It comes by email from siddharth@upwardvx.com.')}
    /* computers, and Safari on an iPhone, open the file in the calendar they already use. Android goes to Google Calendar, and so do
       other iPhone browsers, which only save the file. Safari alone has Version/ and none of the other browsers' names */
    var ua=navigator.userAgent,own=!/android/i.test(ua)&&(!/iPhone|iPad|iPod/.test(ua)||/Version\/[\d.]+.* Safari\//.test(ua)&&!/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA\/|DuckDuckGo|Brave|Comet|Perplexity|YaBrowser|Instagram|FBA[NV]/i.test(ua));
    function link(text,to){var a=document.createElement('a');a.textContent=text;a.href=to;return a}
    function toGoogle(text,d){var a=link(text,google(d)),s=document.createElement('span');s.className='sr';s.textContent=' (opens in a new tab)';a.append(s);a.target='_blank';a.rel='noopener';return a}
    function receipt(){
      if(!f.classList.contains('done')||!f.dueOn||f.querySelector('.day'))return;
      var d=f.dueOn(),row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd'),a;
      row.className='day';dt.textContent='Arrives\u00a0by';dd.textContent=d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}).replace(/ (\d+)$/,'\u00a0$1');
      if(own){a=link('Add to\u00a0calendar',URL.createObjectURL(new Blob([file(d)],{type:'text/calendar;charset=utf-8'})));a.download='upwardvx-free-audit.ics';dd.append(a,toGoogle('Use Google\u00a0Calendar',d))}
      else dd.append(toGoogle('Add to Google\u00a0Calendar',d));
      row.append(dt,dd);f.querySelector('dl').appendChild(row)}
    new MutationObserver(receipt).observe(f,{attributes:true,attributeFilter:['class']});
  })();

  /* 5. paper: open every question, then put them back. Newer browsers do it in details.css alone */
  var opened=[];
  addEventListener('beforeprint',function(){document.querySelectorAll('main details:not([open])').forEach(function(d){d.open=true;opened.push(d)})});
  addEventListener('afterprint',function(){opened.forEach(function(d){d.open=false});opened=[]});
})();
