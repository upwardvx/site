/* motion Sidd approved on 27 December 2026, one part per block. Each looks for its own piece of the page and stops if it isn't there.
   Without this file every page is complete */
/* phone menu button: one path becomes two, so they can cross */
(function(){
  var s=document.querySelector('.mm summary svg');
  if(s&&s.querySelectorAll('path').length===1)s.innerHTML='<path d="M4 8h16"/><path d="M4 16h16"/>';
})();
/* questions slide open and closed */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!Element.prototype.animate)return;
  document.querySelectorAll('main details').forEach(function(d){
    var s=d.querySelector('summary'),want=d.open,run=null;if(!s)return;
    d.setAttribute('data-o',want?1:0);
    d.addEventListener('toggle',function(){if(!run){want=d.open;d.setAttribute('data-o',want?1:0)}});
    s.addEventListener('click',function(e){
      e.preventDefault();
      var from=d.getBoundingClientRect().height;if(run)run.cancel();
      want=!want;d.setAttribute('data-o',want?1:0);if(want)d.open=true;
      var to=want?d.offsetHeight:s.offsetHeight+d.offsetHeight-d.clientHeight,a;
      d.style.overflow='hidden';
      a=run=d.animate({height:[from+'px',to+'px']},{duration:want?340:240,easing:'cubic-bezier(.2,.8,.2,1)'});
      if(want)[].forEach.call(d.children,function(c){if(c!==s)c.animate({opacity:[0,1],transform:['translateY(6px)','none']},{duration:300,delay:70,fill:'backwards',easing:'ease-out'})});
      a.onfinish=function(){if(run!==a)return;run=null;d.style.overflow='';if(!want)d.open=false};
    });
  });
})();
/* home: the sample waits until it is seen */
(function(){
  var demo=document.querySelector('#sample .demo.play');
  if(!demo||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var r=demo.getBoundingClientRect();
  if(r.top<innerHeight*.75)return; /* already in view when the page opens: leave it exactly as it is */
  demo.classList.add('wait');
  new IntersectionObserver(function(es,io){if(es[0].isIntersecting){demo.classList.remove('wait');io.disconnect()}},{threshold:.3}).observe(demo);
})();
/* home: the marker slides between the four businesses */
(function(){
  var bar=document.querySelector('#sample .kinds');if(!bar)return;
  var kg=document.createElement('i');kg.className='kg';kg.setAttribute('aria-hidden','true');bar.insertBefore(kg,bar.firstChild);
  function place(){var b=bar.querySelector('[aria-pressed=true]');if(!b)return;var pad=parseFloat(getComputedStyle(b).paddingLeft);
    kg.style.width=b.offsetWidth-pad*2+'px';kg.style.transform='translateX('+(b.offsetLeft+pad)+'px)'}
  place();bar.classList.add('glide');
  requestAnimationFrame(function(){requestAnimationFrame(function(){bar.classList.add('mv')})});
  bar.addEventListener('click',function(){setTimeout(place,0)});
  addEventListener('resize',place);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);
})();
/* service drawings act out the job */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!window.MutationObserver)return;
  var NS='http://www.w3.org/2000/svg';
  document.querySelectorAll('.opn .pic,.sp .hd .sk').forEach(function(box){
    var svg=box.querySelector('svg');if(!svg)return;
    var runs=[],t0=.9,end=t0;
    /* each green route gets one bead per branch */
    svg.querySelectorAll('path.an').forEach(function(p){
      var parts=p.getAttribute('d').split(/(?=M)/);
      parts.forEach(function(d){
        var q=document.createElementNS(NS,'path'),len=0;q.setAttribute('d',d);
        try{len=q.getTotalLength()}catch(e){}
        if(len<60)return;
        var c=document.createElementNS(NS,'circle');c.setAttribute('r',6);c.setAttribute('class','uvr');
        p.parentNode.insertBefore(c,p.nextSibling);
        runs.push({q:q,len:len,c:c,dur:Math.min(.9,.3+len/500)});
      });
    });
    runs.forEach(function(r){end=Math.max(end,t0+r.dur)});
    if(!runs.length)end=1.15;
    /* what the route reaches, then the ticks, in the order they are drawn */
    var n=0;
    svg.querySelectorAll('rect.a,circle.a[r="6"]').forEach(function(x){x.classList.add('uvh');x.style.setProperty('--d',(end-.05+n++*.08).toFixed(2)+'s')});
    var pin=svg.querySelector('ellipse.g+.r');
    if(pin){pin.classList.add('uvp');pin.style.setProperty('--d',(end-.25).toFixed(2)+'s');end+=.2}
    n=0;
    svg.querySelectorAll('circle.a[r="16"],circle.a[r="11"]').forEach(function(x){
      if(!x.nextElementSibling||!x.nextElementSibling.classList.contains('on'))return;
      x.classList.add('uvb');x.style.setProperty('--d',(x.getAttribute('r')==='11'?end-.35:end+.1+n++*.14).toFixed(2)+'s')});
    var raf=0,off=0;
    function stop(){cancelAnimationFrame(raf);clearTimeout(off);runs.forEach(function(r){r.c.style.opacity=0})}
    function go(){
      stop();box.classList.remove('uvs');void box.offsetWidth;box.classList.add('uvs');
      var s=performance.now();
      (function f(now){
        var t=(now-s)/1000,live=0;
        runs.forEach(function(r){
          var k=(t-t0)/r.dur;if(k<0){live=1;return}if(k>=1){r.c.style.opacity=0;return}
          live=1;k=k*k*(3-2*k);var pt=r.q.getPointAtLength(k*r.len);
          r.c.setAttribute('cx',pt.x);r.c.setAttribute('cy',pt.y);r.c.style.opacity=1});
        if(live)raf=requestAnimationFrame(f)})(s);
      off=setTimeout(function(){box.classList.remove('uvs')},(end+1.2)*1000);
    }
    new MutationObserver(function(ms){if(box.classList.contains('dr')&&ms.some(function(m){return !/\bdr\b/.test(m.oldValue||'')}))go()}).observe(box,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
    if(box.classList.contains('dr'))go();
  });
})();
/* home: one order travels through the tools, once */
(function(){
  var wall=document.querySelector('.works .lgs'),row=wall&&wall.querySelector('.lg'),run=row&&row.querySelector('.run');
  if(!run||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var STEPS=[['Shopify','Example: an order comes in'],['Slack','You get a message'],['HubSpot','The customer is saved'],['QuickBooks','The sale is recorded']],done=0;
  function pick(name){var best=null,d=1e9,mid=innerWidth/2;row.querySelectorAll('svg[aria-label="'+name+'"]').forEach(function(s){var r=s.getBoundingClientRect(),k=Math.abs(r.left+r.width/2-mid);if(k<d){d=k;best=s.parentNode}});return best}
  /* hold the row still with the four tools in the middle until the story has played */
  function hold(){if(done)return;var ul=run.querySelector('ul'),a=ul.querySelector('svg[aria-label="Shopify"]'),b=ul.querySelector('svg[aria-label="QuickBooks"]');if(!a||!b)return void(done=1);
    var g=parseFloat(getComputedStyle(run).columnGap)||0,W=ul.offsetWidth+g,x0=run.getBoundingClientRect().left,c=(a.getBoundingClientRect().left+b.getBoundingClientRect().right)/2-x0,p=(((c-innerWidth/2)%W)+W)%W/W;
    run.style.animationDelay=(-p*110).toFixed(2)+'s';wall.classList.add('hold')}
  hold();addEventListener('resize',hold);
  function play(){
    done=1;var lis=STEPS.map(function(s){return pick(s[0])}),W=wall.offsetWidth,
      at=function(li){var r=li.getBoundingClientRect(),w=wall.getBoundingClientRect();return[r.left+r.width/2-w.left,r.top-w.top,r.height]},
      first=at(lis[0]),last=at(lis[3]),line=document.createElement('i'),tag=document.createElement('div');
    line.className='jl';tag.className='jt';line.setAttribute('aria-hidden','true');tag.setAttribute('aria-hidden','true');
    line.style.cssText='left:'+first[0]+'px;top:'+(first[1]+first[2]/2)+'px;width:'+(last[0]-first[0])+'px';
    wall.appendChild(line);wall.appendChild(tag);
    function step(i){
      if(i>3)return setTimeout(end,1900);
      var c=at(lis[i]);lis[i].classList.add('jon');tag.textContent=STEPS[i][1];
      var half=tag.offsetWidth/2,x=Math.max(half+8,Math.min(W-half-8,c[0]));
      if(!i)tag.style.transition='none';tag.style.setProperty('--ax',(c[0]-x)+'px');tag.style.transform='translate('+(x-half)+'px,'+(c[1]-tag.offsetHeight-4)+'px)';
      if(!i){void tag.offsetWidth;tag.style.transition=''}line.style.transform='scaleX('+i/3+')';wall.classList.add('jgo');
      setTimeout(function(){step(i+1)},1050)}
    function end(){wall.classList.add('jend');lis.forEach(function(l){l.classList.remove('jon')});
      setTimeout(function(){wall.classList.remove('hold','jgo','jend');line.remove();tag.remove()},350)}
    setTimeout(function(){step(0)},350)}
  new IntersectionObserver(function(es,io){if(es[0].isIntersecting){io.disconnect();removeEventListener('resize',hold);play()}},{threshold:.75}).observe(wall);
})();
/* a service box carries its title and drawing to the next page */
(function(){
  if(!('onpagereveal' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var named=[];
  function name(el,n,fit){if(!el)return;el.style.viewTransitionName=n;if(fit)el.style.width='fit-content';named.push(el)}
  function clear(){named.forEach(function(el){el.style.viewTransitionName='';el.style.width=''});named=[]}
  /* leaving: the box or link you clicked lends its picture and title to the next page */
  document.addEventListener('click',function(e){
    var any=e.target.closest&&e.target.closest('a'),a=any&&any.closest('.opn a,.nx');
    if(!any)return;if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)a=null;
    try{navigation.updateCurrentEntry({state:{carry:a?a.className==='nx'?2:1:0}})}catch(x){}
    clear();if(!a)return;
    var h=document.querySelector('.sp h1'),k=document.querySelector('.sp .hd .sk');
    if(h){h.style.viewTransitionName='none';named.push(h)}
    if(k){k.style.viewTransitionName='none';named.push(k)}
    name(a.querySelector('h3,b'),'uv-h',true);
    var pic=a.querySelector('.pic');
    if(pic&&pic.offsetWidth)name(pic,'uv-pic');
  });
  /* coming back with the back button: start clean */
  addEventListener('pageshow',function(e){if(e.persisted)clear();try{navigation.updateCurrentEntry({state:{carry:0}})}catch(x){}});
  /* arriving from a box on home: the picture is already there, so it doesn't draw itself a second time */
  var from=0;try{from=navigation.activation.navigationType==='push'&&navigation.activation.from.getState().carry}catch(e){}
  var sk=document.querySelector('.sp .hd .sk');
  if(sk&&from===1&&innerWidth>760){sk.t=1;sk.classList.remove('wt');setTimeout(function(){sk.t=0},900)}
})();
/* the steps fill in as you scroll. Only for older browsers that can't tie an animation to scrolling by themselves */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||(window.CSS&&CSS.supports('animation-timeline:view()')))return;
  var g=document.querySelector('#how .g4'),hw=document.querySelector('.hw'),ask=0;if(!g&&!hw)return;
  var wide=matchMedia('(min-width:980px)'),row=matchMedia('(min-width:861px)');
  function set(e,x){e.style.setProperty('--p',Math.max(0,Math.min(1,x)).toFixed(3))}
  function run(){ask=0;var vh=innerHeight,r;
    if(g){if(wide.matches)set(g,(vh-200-g.getBoundingClientRect().top)/(.58*vh-200));else g.style.removeProperty('--p');
      [].forEach.call(g.children,function(s){if(wide.matches)s.style.removeProperty('--p');else set(s,(vh-40-s.getBoundingClientRect().top)/(.32*vh-40))})}
    if(hw){r=hw.getBoundingClientRect();set(hw,row.matches?(vh-60-r.top)/(.45*vh-60):(.75*vh-r.top)/(r.height+.05*vh))}}
  function on(){if(!ask)ask=requestAnimationFrame(run)}
  addEventListener('scroll',on,{passive:true});addEventListener('resize',on);run();
})();
