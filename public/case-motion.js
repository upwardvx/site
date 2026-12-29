/* case study graphics: each plays once when it is seen, and again from its button or a mouse over its card.
   data-ms is how long it takes. Without this file, or with reduced motion, the finished picture is simply there */
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
  document.querySelectorAll('.cg').forEach(function(g){
    var card=g.closest('a'),t,busy=false;
    /* the finished picture */
    function done(){clearTimeout(t);busy=false;g.classList.remove('cgo','wait')}
    /* the first moment, held until it is seen */
    function ready(){busy=true;g.classList.add('cgo','wait')}
    function run(){g.classList.remove('wait');t=setTimeout(done,+g.getAttribute('data-ms')||6000)}
    function play(){if(busy)return;ready();void g.offsetWidth;run()}
    if(card)card.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')play()});
    else{var r=document.createElement('button');r.type='button';r.className='rep';r.setAttribute('aria-label','Play again');r.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.300-5.200M5 4v4h4"/></svg>';r.addEventListener('click',play);g.appendChild(r)}
    addEventListener('beforeprint',done);
    ready();
    new IntersectionObserver(function(es,io){if(es[0].isIntersecting){io.disconnect();setTimeout(function(){if(g.classList.contains('wait'))run()},250)}},{threshold:.5}).observe(g);
  });
})();
