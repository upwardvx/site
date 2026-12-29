/* reads the address that didn't work and finds the closest real page. Nothing leaves the browser */
var LOST=(function(){
  var P=[['/','the home page','Home',['home','index','main']],['/#pricing','Pricing','Pricing',['pricing','prices','price','cost','costs','plans','rates']],['/#how','How it works','How it works',['how','how-it-works','process']],['/#faq','the questions','Questions',['faq','faqs','questions','help']],
    ['/digital-presence/','Digital Presence','Digital Presence',['digital-presence','presence','websites','website','seo','google']],['/workflow-automation/','Workflow Automation','Workflow Automation',['workflow-automation','workflow','automation','automations','workflows']],['/ai-assistants/','AI Assistants','AI Assistants',['ai-assistants','ai-assistant','assistants','assistant','chatbot']],['/ai-consulting/','AI Consulting','AI Consulting',['ai-consulting','consulting','training','coaching']],
    ['/about/','About','About',['about','about-us','team','sidd']],['/digital-presence/#audit','the free audit','Free audit',['audit','free-audit']],['/sample-audit/','the sample audit','Sample audit',['sample-audit','sample']],
    ['/case-studies/','the case studies','Case studies',['case-studies','case-study','cases','examples','work','portfolio']],['/case-studies/sales-demos/','the deal flow case study','Deal flow',['sales-demos','demos','deal-flow','deals']],['/case-studies/slack-assistant/','the Slack assistant case study','Slack assistant',['slack-assistant','slack']],['/case-studies/customer-success/','the quiet customers case study','Quiet customers',['customer-success','customers','retention']],['/case-studies/working-demo/','the working demo case study','Customer demos',['working-demo','prototype']],
    ['/plumbing/','the plumbing example','Plumbing example',['plumbing','plumber']],['/hvac/','the heating and air example','Heating and air example',['hvac','heating','cooling','furnace']],['/truck-repair/','the truck repair example','Truck repair example',['truck-repair','truck','trucks','diesel','mechanic']],['/accounting/','the accounting example','Accounting example',['accounting','tax','accountant']],['/agencies/','the agency example','Agency example',['agencies','agency']],
    ['/terms/','Terms','Terms',['terms','guarantee','care','refund','tos']],['/privacy/','Privacy','Privacy',['privacy','privacy-policy']]];
  /* how many slips apart two words are: a missing, extra, wrong or swapped letter each count as one */
  function far(a,b){var d=[],i,j;for(i=0;i<=a.length;i++){d[i]=[i];for(j=1;j<=b.length;j++)d[i][j]=i?Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]!==b[j-1]),i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?d[i-2][j-2]+1:99):j}return d[a.length][b.length]}
  function find(raw){
    var t=raw;try{t=decodeURIComponent(raw)}catch(e){}
    t=t.split(/[?#]/)[0].replace(/\/+$/,'').replace(/^\/+/,'').slice(0,60);
    var bits=t.toLowerCase().replace(/\.(html?|php|aspx?)$/,'').replace(/[ _]+/g,'-').split('/').filter(Boolean),best=null;
    bits.reverse().forEach(function(w,n){P.forEach(function(p){p[3].forEach(function(k){var f=far(w,k),ok=f<=Math.max(k.length>3?1:0,Math.floor(k.length*.34));if(ok&&(!best||f+n<best.f))best={f:f+n,to:p[0],say:p[1],name:p[2],key:k,word:w}})})});
    var s=t.length>26?t.slice(0,25)+'\u2026':t;
    return{typed:'/'+s,hit:best}}
  return find(location.pathname)})();
(function(){
  /* the plain words at the top answer first, whatever plays below */
  var h=LOST.hit,p=document.querySelector('.lost-say'),b=document.querySelector('.lost-go');
  if(!p||LOST.typed==='/')return;
  var a=document.createElement('b');a.textContent=LOST.typed;
  p.textContent='';p.append('There’s nothing at\u00a0',a,h?'. The closest page is ':'. It may have moved, or the address has a\u00a0typo.');
  if(h){p.append(h.say.replace(/ (?=\S+$)/,'\u00a0')+'.');b.href=h.to;b.firstChild.textContent=h.to==='/'?'Go to the home\u00a0page':'Go to '+h.say.replace(/ (?=\S+$)/,'\u00a0');if(h.to!=='/')document.querySelector('.lost-home').hidden=false}
})();
/* the page fell apart: digits and links drop to the floor. Throw them around; a plain tap on a link still opens it */
(function(){
  var pit=document.querySelector('.pit'),w=pit.querySelector('.w'),M=window.Matter;if(!M||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  (document.fonts&&document.fonts.ready||Promise.resolve()).then(start,start);
  function start(){
    var els=[].slice.call(w.children),sz=els.map(function(e){return[e.offsetWidth,e.offsetHeight]});pit.classList.add('live');
    var E=M.Engine.create({enableSleeping:true,positionIterations:12,velocityIterations:8}),W=pit.clientWidth,H=pit.clientHeight,T=200,wall={isStatic:true,friction:.8},order=[0,3,1,6,2,4,9,7,5,8];E.gravity.y=1.5;
    var floor=M.Bodies.rectangle(W/2,H+T/2,9999,T,wall),lw=M.Bodies.rectangle(-T/2,H/2-2000,T,6000,wall),rw=M.Bodies.rectangle(W+T/2,H/2-2000,T,6000,wall);M.Composite.add(E.world,[floor,lw,rw]);
    var bs=els.map(function(e,i){var s=sz[i],o={restitution:.32,friction:.5,density:.0012,frictionAir:.012},k=order.indexOf(i),spot=[.26,.5,.74,.14,.36,.62,.86,.44,.2,.78][k]||.5,x=Math.max(s[0]/2+8,Math.min(W-s[0]/2-8,W*spot)),y=-140-k*150;
      var b=e.className==='p0'?M.Bodies.circle(x,y,s[0]/2,o):M.Bodies.rectangle(x,y,s[0],s[1],Object.assign({chamfer:{radius:e.nodeName==='A'?s[1]/2-1:22}},o));M.Body.setAngle(b,(i%2?1:-1)*(.05+.04*(i%4)));if(e.nodeName==='A')M.Body.setInertia(b,b.inertia*5);M.Composite.add(E.world,b);return b});
    function paint(){bs.forEach(function(b,i){els[i].style.transform='translate('+(b.position.x-sz[i][0]/2).toFixed(1)+'px,'+(b.position.y-sz[i][1]/2).toFixed(1)+'px) rotate('+b.angle.toFixed(4)+'rad)'})}
    /* links lean back toward level, so they stay readable */
    function upright(b,i){if(els[i].nodeName!=='A'||b.isSleeping||(held&&held.bodyB===b))return;var a=Math.atan2(Math.sin(b.angle),Math.cos(b.angle));if(Math.abs(a)>.12)M.Body.setAngularVelocity(b,b.angularVelocity*.92-a*.012)}
    var raf=0,last=0,acc=0,held=null;
    function loop(t){acc+=Math.min(60,t-last);last=t;while(acc>=1000/60){bs.forEach(upright);M.Engine.update(E,1000/60);acc-=1000/60}paint();raf=held||bs.some(function(b){return!b.isSleeping})?requestAnimationFrame(loop):0}
    function wake(){if(!raf){last=performance.now();acc=0;raf=requestAnimationFrame(loop)}}
    els.forEach(function(e,i){e.draggable=false;
      e.addEventListener('pointerdown',function(v){if(v.button)return;var r=pit.getBoundingClientRect(),p={x:v.clientX-r.left,y:v.clientY-r.top},b=bs[i];bs.forEach(function(q){M.Sleeping.set(q,false)});
        held=M.Constraint.create({pointA:p,bodyB:b,pointB:{x:p.x-b.position.x,y:p.y-b.position.y},length:0,stiffness:.16,damping:.12});held.s=[v.clientX,v.clientY];held.far=0;M.Composite.add(E.world,held);e.setPointerCapture(v.pointerId);wake()});
      e.addEventListener('pointermove',function(v){if(!held)return;var r=pit.getBoundingClientRect();held.pointA={x:v.clientX-r.left,y:Math.min(H-4,v.clientY-r.top)};held.far=Math.max(held.far,Math.hypot(v.clientX-held.s[0],v.clientY-held.s[1]))});
      function off(){if(!held)return;e.far=held.far;M.Composite.remove(E.world,held);held=null}
      e.addEventListener('pointerup',off);e.addEventListener('pointercancel',off);
      e.addEventListener('click',function(v){if(e.far>6){v.preventDefault();e.far=0}});
      e.addEventListener('focus',function(){if(e.matches(':focus-visible')){M.Sleeping.set(bs[i],false);M.Body.setAngle(bs[i],0);M.Body.setVelocity(bs[i],{x:0,y:-7});wake()}})});
    addEventListener('resize',function(){var n=pit.clientWidth;if(n===W)return;W=n;M.Body.setPosition(rw,{x:W+T/2,y:H/2-2000});bs.forEach(function(b,i){M.Sleeping.set(b,false);if(b.position.x>W-sz[i][0]/2)M.Body.setPosition(b,{x:W-sz[i][0]/2-4,y:b.position.y-60})});wake()});
    paint();setTimeout(wake,250);
  }
})();
