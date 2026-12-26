(function(){
  var root=document.documentElement;

  /* light and dark */
  var btn=document.getElementById('theme'),mq=matchMedia('(prefers-color-scheme: dark)');
  function now(){return root.getAttribute('data-theme')||(mq.matches?'dark':'light')}
  function label(){btn.textContent=now()==='dark'?'Light mode':'Dark mode'}
  if(btn){
    btn.hidden=false;label();mq.addEventListener('change',label);
    btn.addEventListener('click',function(){
      var next=now()==='dark'?'light':'dark';
      root.setAttribute('data-theme',next);
      try{localStorage.setItem('uvx-theme',next)}catch(e){}
      label();
    });
  }

  /* sample approve buttons: nothing is sent, the label just changes */
  document.querySelectorAll('.ok').forEach(function(b){
    var note=b.parentNode.querySelector('[data-after]'),before=note&&note.textContent;
    b.addEventListener('click',function(){
      var on=b.getAttribute('aria-pressed')!=='true';
      b.setAttribute('aria-pressed',on);
      b.textContent=on?'Approved':'Approve';
      if(note)note.textContent=on?note.getAttribute('data-after'):before;
    });
  });

  /* tool logos: repeat each row so it can drift without a gap; without this they simply wrap */
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelectorAll('.works .lg').forEach(function(row){
    var run=document.createElement('div'),ul=row.querySelector('ul');
    run.className='run';row.appendChild(run);run.appendChild(ul);
    for(var i=0;i<3;i++){var copy=ul.cloneNode(true);copy.setAttribute('aria-hidden','true');run.appendChild(copy)}
  });

  /* tool logos: the name shows above the one you point at */
  var wall=document.querySelector('.works .lgs');
  if(wall&&matchMedia('(hover:hover)').matches){
    var tip=document.createElement('div');tip.className='tip';tip.setAttribute('aria-hidden','true');document.body.appendChild(tip);
    wall.querySelectorAll('li').forEach(function(li){
      var name=li.title;li.removeAttribute('title');
      li.addEventListener('pointerenter',function(){var r=li.getBoundingClientRect();tip.textContent=name;tip.style.left=Math.min(innerWidth-70,Math.max(70,r.left+r.width/2))+'px';tip.style.top=r.top-4+'px';tip.classList.add('on')});
      li.addEventListener('pointerleave',function(){tip.classList.remove('on')});
    });
    addEventListener('scroll',function(){tip.classList.remove('on')},{passive:true});
  }

  /* demo tabs: without this script every example shows, one after another */
  document.querySelectorAll('.lab').forEach(function(lab){
    var tabs=[].slice.call(lab.querySelectorAll('.tabs button')),panes=[].slice.call(lab.querySelectorAll('.pane'));
    lab.querySelector('.tabs').setAttribute('role','tablist');
    function show(n,focus){
      tabs.forEach(function(t,i){
        var on=i===n;
        t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;
        panes[i].hidden=!on;panes[i].classList.toggle('play',on);
      });
      if(focus)tabs[n].focus();
    }
    tabs.forEach(function(t,i){
      t.setAttribute('role','tab');t.setAttribute('aria-controls',panes[i].id);
      panes[i].setAttribute('role','tabpanel');panes[i].setAttribute('aria-labelledby',t.id);
      t.addEventListener('click',function(){show(i)});
      t.addEventListener('keydown',function(ev){
        var k=ev.key,n=k==='ArrowRight'?i+1:k==='ArrowLeft'?i-1:k==='Home'?0:k==='End'?tabs.length-1:null;
        if(n===null)return;
        ev.preventDefault();show((n+tabs.length)%tabs.length,true);
      });
    });
    show(0);
  });
})();
