/* playable demos. The page's own story is the JSON in #story; without this file the same story reads as plain text */
document.querySelectorAll('.pl').forEach(function(box){
  var src=box.querySelector('script[type="application/json"]');if(!src)return;
  var N=JSON.parse(src.textContent),calm=matchMedia('(prefers-reduced-motion:reduce)').matches,
    log=box.querySelector('.pl-l'),opts=box.querySelector('.pl-o'),road=box.querySelector('.rd'),
    time=box.querySelector('.pl-h b'),who=box.querySelector('.pl-h span'),V={},run=0;
  function el(t,c,s){var e=document.createElement(t);if(c)e.className=c;if(s)e.textContent=s;return e}
  function fill(s){return s.replace(/\{(\w+)\}/g,function(_,k){return V[k]||''})}
  function scene(s){road.setAttribute('data-s',s);road.setAttribute('aria-label',N.alt[s])}
  log.addEventListener('scroll',function(){log.classList.toggle('sc',log.scrollTop>6)},{passive:true});
  function add(e){e.classList.add('new');log.appendChild(e);log.scrollTop=log.scrollHeight;return e}
  function wait(ms){return new Promise(function(r){setTimeout(r,calm?0:ms)})}
  function say(l){
    var k=l[0],t=fill(l[1]);
    if(k==='me'||k==='a')return el('p','b'+(k==='me'?' o':''),t);
    if(k==='t'){var x=el('div','pl-t');x.append(el('b','',l[2]||'Text message'),t);return x}
    return el('p','pl-n'+(k==='big'?' big':''),t)}
  function card(c){
    var d=el('div'),dl=el('dl','kv');
    c.rows.forEach(function(r){var v=fill(r[1]);if(v)dl.append(el('dt','',r[0]),el('dd','',v))});
    var o=el('div','do');o.append(el('b','',c.do[0]),el('p','',c.do[1]));
    d.append(dl,o);if(c.cmp)d.append(el('p','cmp',c.cmp));return d}
  function go(id,byUser){
    var n=N[id],me=++run,i=0;
    box.classList.toggle('first',id==='start');box.classList.toggle('early',!!n.early);
    if(byUser){log.focus({preventScroll:true});keep()}
    if(n.reset){log.textContent='';V={};road.removeAttribute('data-art')}if(n.art)road.setAttribute('data-art',n.art);if(n.clear)log.textContent='';
    if(n.time){time.textContent=fill(n.time);who.textContent=n.who}
    opts.textContent='';
    function next(){
      if(me!==run)return;
      if(i<n.say.length){
        var l=n.say[i++],dots=null;
        if(l[0]==='a'){dots=el('p','b dt');dots.innerHTML='<i></i><i></i><i></i>';dots.setAttribute('aria-hidden','true');add(dots)}
        return wait(l[0]==='a'?850:i>1?700:60).then(function(){if(me!==run)return;if(dots)dots.remove();if(l[3])scene(l[3]);add(say(l));next()})}
      if(n.scene)scene(n.scene);
      if(n.card)add(card(n.card));
      n.opts.forEach(function(o){
        var b;
        if(o.href){b=el('a','mid',o.label);b.href=o.href}
        else{b=el('button',o.main?'go1':o.mid?'mid':'',o.label);b.type='button';
          b.addEventListener('click',function(){if(o.set)for(var k in o.set)V[k]=o.set[k];if(o.me!==0&&!o.main&&!o.mid)add(el('p','b o',fill(o.me||o.label)));go(o.to,true)})}
        opts.appendChild(b)});
      log.scrollTop=n.card?0:log.scrollHeight;
      if(byUser&&opts.firstChild&&(document.activeElement===log||document.activeElement===document.body))opts.firstChild.focus({preventScroll:true});
    }
    next()}
  // small screens: keep the whole panel in view under the header, unless it already is
  function keep(){var h=document.querySelector('header'),t=box.getBoundingClientRect(),top=(h?h.offsetHeight:0)+8;
    if(t.top<top-2||(t.bottom>innerHeight&&t.top>top+2))scrollTo({top:Math.max(0,scrollY+t.top-top),behavior:calm?'auto':'smooth'})}
  go('start');
  var s=box.parentNode.querySelector('[data-play]');
  if(s)s.addEventListener('click',function(e){e.preventDefault();go('start');go(N.start.opts[0].to,true)});
});
/* one question about their own shop */
(function(){
  document.querySelectorAll('ul.yr').forEach(function(ul){
  var li=[].slice.call(ul.children),row=document.createElement('div'),an=document.createElement('p');
  row.className='ch';an.className='an';an.setAttribute('aria-live','polite');row.setAttribute('role','group');row.setAttribute('aria-labelledby',ul.parentNode.querySelector('h2').id);
  var box=document.createElement('div');box.className='yr';
  li.forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x.querySelector('h3').textContent;b.setAttribute('aria-pressed',false);
    b.addEventListener('click',function(){row.querySelectorAll('button').forEach(function(c){c.setAttribute('aria-pressed',c===b)});an.textContent=x.querySelector('p').textContent});row.appendChild(b)});
  row.firstChild.setAttribute('aria-pressed',true);an.textContent=li[0].querySelector('p').textContent;box.append(row,an);ul.replaceWith(box)});
})();
/* their number against the price of one build */
(function(){
  document.querySelectorAll('.mt').forEach(function(m){var r=m.querySelector('input');
  var out=m.querySelector('output'),rs=m.querySelector('.rs'),tk=m.querySelector('.tk'),one=tk.firstElementChild.outerHTML,cost=+m.getAttribute('data-cost'),w=m.getAttribute('data-one').split('|');
  function set(){var n=Math.ceil(cost/r.value),h='';out.textContent='$'+(+r.value).toLocaleString('en-US');rs.textContent=n+' '+(n===1?w[0]:w[2])+' at '+out.textContent+' '+(n===1?w[1]:w[3])+' a\u00a0$'+cost.toLocaleString('en-US')+'\u00a0build.';for(var i=0;i<n;i++)h+=one;tk.innerHTML=h;r.setAttribute('aria-valuetext',out.textContent+'. '+rs.textContent)}
  r.addEventListener('input',set);set()});
})();
