/* service pages: headline and drawings. Underlines, dots and menus are in accents.js. Without this file each page is complete and still */
(function(){
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* headline: letters near the pointer rise and turn blue; one wave when the page opens */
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
    h.appendChild(said);h.appendChild(show);h.classList.add('lift');
    /* the title just travelled here from the box you clicked (motion.css), so it doesn't wave as well */
    var came=0;try{came=navigation.activation.navigationType==='push'&&navigation.activation.from.getState().carry}catch(e){}
    if(!(came&&'onpagereveal' in window))h.classList.add('hello');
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
})();
/* service pages: each picture draws itself from the bottom up when seen and again when pointed at or tapped; at the top, pieces near the pointer rise */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
  var S='path,rect,circle,ellipse,text';
  function play(b){if(b.t)return;b.classList.remove('wt');b.classList.add('dr');b.t=setTimeout(function(){b.classList.remove('dr');b.t=0},1900)}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting||(e.intersectionRatio<.35&&!e.target.closest('.md')))return;io.unobserve(e.target);e.target.classList.contains('cl')?e.target.classList.add('in'):play(e.target)})},{threshold:[.05,.35]});
  document.querySelectorAll('.sp .sk').forEach(function(b){
    var a=b.querySelectorAll(S);a.forEach(function(x,i){x.style.setProperty('--i',(i/a.length).toFixed(3));if(x.getAttribute('stroke-dasharray')===null&&x.nodeName!=='text')x.setAttribute('pathLength',1)});
    b.classList.add('wt');io.observe(b);
    var top=b.parentNode.classList.contains('hd'),hit=top?b:b.closest('li');
    if(!top)hit.addEventListener('pointerenter',function(){if(!b.classList.contains('wt'))play(b)});
    hit.addEventListener('click',function(){play(b)});
    if(!top||!matchMedia('(hover:hover)').matches)return;
    var ps=[].slice.call(b.querySelectorAll('.r,.v path')),pos=null,q=0,mx,my;
    function near(){q=0;var o=b.getBoundingClientRect();ps.forEach(function(p,i){var v=p.nodeName==='path',d=v?Math.abs(mx-o.left-pos[i][0]):Math.hypot(Math.max(0,Math.abs(mx-o.left-pos[i][0])-pos[i][2]/2),Math.max(0,Math.abs(my-o.top-pos[i][1])-pos[i][3]/2)),k=Math.max(0,1-d/(v?46:60));p.style.setProperty('--k',(k*k*(3-2*k)).toFixed(3));if(v)p.classList.toggle('hot',k>.35)})}
    b.addEventListener('pointerenter',function(){var o=b.getBoundingClientRect();pos=ps.map(function(p){var r=p.getBoundingClientRect();return[r.left-o.left+r.width/2,r.top-o.top+r.height/2,r.width,r.height]})});
    b.addEventListener('pointermove',function(e){if(!pos)return;mx=e.clientX;my=e.clientY;if(!q)q=requestAnimationFrame(near)});
    b.addEventListener('pointerleave',function(){if(q)cancelAnimationFrame(q);q=0;ps.forEach(function(p){p.style.setProperty('--k',0);p.classList.remove('hot')})});
  });
  document.querySelectorAll('.cl').forEach(function(c){io.observe(c)});
})();
