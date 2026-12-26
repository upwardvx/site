/* the free audit form. Sends the three answers to siddharth@upwardvx.com through Web3Forms (data-key is its public form id, not a secret).
   It says "sent" only when the service confirms it. No email goes to the visitor. The private preview sets data-sample and sends nothing */
(function(){
  var f=document.getElementById('pass');if(!f)return;
  var err=f.querySelector('.pe'),note=f.querySelector('.pn'),btn=f.querySelector('button'),trap=f.querySelector('.pt input'),label=btn.innerHTML,busy=false,
    ins=[].slice.call(f.querySelectorAll('label:not(.pt) input')),sample=f.hasAttribute('data-sample'),key=f.getAttribute('data-key'),
    ASK={biz:'Add your business\u00a0name.',web:'Add your website, or your\u00a0town.',mail:'Add an email I can send it\u00a0to.'};
  function good(i){var v=i.value.trim();return i.type==='email'?/^\S+@\S+\.\S+$/.test(v):!!v}
  function say(head,rest){var b=document.createElement('b');b.textContent=head;note.replaceChildren(b,rest)}
  function failed(){
    var a=document.createElement('a'),s=document.createElement('span');a.href='mailto:siddharth@upwardvx.com?subject=Free%20audit';a.textContent='siddharth@upwardvx.com';
    s.append('Try again, or write to ',a,'.');say('That didn\u2019t\u00a0send.',s);busy=false;btn.disabled=false;btn.innerHTML=label}
  function sent(to){f.classList.add('done');f.style.setProperty('--p','100%');ins.forEach(function(i){i.readOnly=true});
    note.tabIndex=-1;note.focus({preventScroll:true});
    if(sample)say('Sample, nothing was\u00a0sent.','On the real site, this says your audit is on its\u00a0way.');
    else say('Got it. I\u2019ll get\u00a0started.','Your audit will reach '+to+' within 3\u00a0business\u00a0days.')}
  if(sample)note.textContent='Sample, nothing is\u00a0sent.';
  f.addEventListener('input',function(e){if(e.target===trap)return;f.style.setProperty('--p',8+Math.min(92,ins.filter(good).length*28)+'%');e.target.removeAttribute('aria-invalid');err.textContent=''});
  f.addEventListener('submit',function(e){e.preventDefault();
    if(busy||f.classList.contains('done'))return;
    var bad=ins.filter(function(i){return!good(i)});
    ins.forEach(function(i){if(bad.indexOf(i)>-1)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')});
    if(bad.length){err.textContent=ASK[bad[0].name];bad[0].focus();return}
    var v=ins.map(function(i){return i.value.trim()});
    if(sample){sent(v[2]);return}
    if(!key||trap.value){failed();return}
    busy=true;btn.disabled=true;btn.textContent='Sending';note.textContent='';
    var c=new AbortController(),t=setTimeout(function(){c.abort()},15000);
    fetch('https://api.web3forms.com/submit',{method:'POST',signal:c.signal,referrerPolicy:'strict-origin-when-cross-origin',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({access_key:key,subject:'Free audit request: '+v[0],'Business name':v[0],'Website or town':v[1],email:v[2]})})
      .then(function(r){return r.json().then(function(j){if(!r.ok||j.success!==true)throw 0})})
      .then(function(){clearTimeout(t);sent(v[2])},function(){clearTimeout(t);failed()})});
})();
