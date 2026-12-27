/* the free audit form. Sends the three answers to siddharth@upwardvx.com through Web3Forms (data-key is its public form id, not a secret).
   It says "sent" only when the service confirms it. No email goes to the visitor. The private preview sets data-sample and sends nothing */
(function(){
  var f=document.getElementById('pass');if(!f)return;
  var note=f.querySelector('.pn'),btn=f.querySelector('button'),trap=f.querySelector('.pt input'),label=btn.innerHTML,busy=false,
    ins=[].slice.call(f.querySelectorAll('label:not(.pt) input')),sample=f.hasAttribute('data-sample'),key=f.getAttribute('data-key'),
    ASK={biz:'Add your business\u00a0name.',web:'Add your website, or your town and\u00a0state.',mail:'Add an email I can send it\u00a0to.'};
  function clear(i){i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby');var e=document.getElementById('e-'+i.name);if(e)e.remove()}
  function ask(i){var p=document.createElement('p');p.className='pe';p.id='e-'+i.name;p.textContent=ASK[i.name];i.parentNode.after(p);i.setAttribute('aria-invalid','true');i.setAttribute('aria-describedby',p.id)}
  function good(i){var v=i.value.trim();return i.type==='email'?/^\S+@\S+\.\S+$/.test(v):!!v}
  function say(head,rest){var b=document.createElement('b');b.textContent=head;note.replaceChildren(b,rest)}
  function failed(){
    var a=document.createElement('a'),s=document.createElement('span');a.href='mailto:siddharth@upwardvx.com?subject=Free%20audit';a.textContent='siddharth@upwardvx.com';
    s.append('Try again, or write to ',a,'.');say('That didn\u2019t\u00a0send.',s);busy=false;btn.disabled=false;f.classList.remove('busy');btn.innerHTML=label}
  /* the form turns into a receipt: their own details, what happens next, and the free call as an extra */
  function sent(v){
    ins.forEach(function(i,n){f.querySelector('[data-o='+i.name+']').textContent=v[n]});
    f.querySelector('.pw').hidden=!site(v[1]);
    f.querySelector('.pf').hidden=true;var p=f.querySelector('.pr');p.hidden=false;f.querySelector('.px').hidden=false;
    f.classList.add('done');f.style.setProperty('--p','100%');note.textContent=sample?'Sample, nothing was\u00a0sent.':'';note.hidden=!sample;
    p.querySelector('h3').focus({preventScroll:true});
    var top=f.getBoundingClientRect().top;if(top<80)window.scrollBy({top:top-96,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  /* extras for the email Sidd gets: one tap to see the business, and the day the audit is due (Los Angeles time, weekends and US holidays skipped) */
  function site(w){return /^\S+\.[a-z]{2,}(\/\S*)?$/i.test(w)?(/^https?:/i.test(w)?w:'https://'+w):''}
  function off(d){var m=d.getMonth()+1,n=d.getDate(),w=d.getDay(),k=Math.ceil(n/7);
    return w%6===0||/^(1-1|6-19|7-4|11-11|12-25)$/.test(m+'-'+n)||(w===1&&((m===1||m===2)&&k===3||m===5&&n>24||m===9&&k===1||m===10&&k===2))||(m===11&&w===4&&k===4)}
  function dueOn(){var d=new Date(new Date().toLocaleString('en-US',{timeZone:'America/Los_Angeles'})),n=3;while(n){d.setDate(d.getDate()+1);if(!off(d))n--}return d}
  f.dueOn=dueOn; /* details.js shows the same day on the receipt */
  function due(){return dueOn().toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}
  function mail(v){var u=site(v[1]),o={access_key:key,from_name:'UpwardVX Free audit',subject:'Free audit for '+v[0],replyto:v[2],'Business':v[0]};
    o[u?'Website':'Town']=u||v[1];o.email=v[2];o['Send the audit by']=due();o['See them on Google']='https://www.google.com/search?q='+encodeURIComponent(v[0]+' '+v[1]);return o}
  if(sample)note.textContent='Sample, nothing is\u00a0sent.';
  f.addEventListener('input',function(e){if(e.target===trap)return;f.style.setProperty('--p',Math.min(100,ins.filter(good).length*34)+'%');clear(e.target)});
  f.addEventListener('submit',function(e){e.preventDefault();
    if(busy||f.classList.contains('done'))return;
    var bad=ins.filter(function(i){return!good(i)});
    ins.forEach(clear);if(bad.length){bad.forEach(ask);bad[0].focus();return}
    var v=ins.map(function(i){return i.value.trim()});
    if(sample){sent(v);return}
    if(!key||trap.value){failed();return}
    busy=true;btn.disabled=true;f.classList.add('busy');btn.firstChild.textContent='Sending';note.textContent='';
    var c=new AbortController(),t=setTimeout(function(){c.abort()},15000);
    fetch('https://api.web3forms.com/submit',{method:'POST',signal:c.signal,referrerPolicy:'strict-origin-when-cross-origin',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify(mail(v))})
      .then(function(r){return r.json().then(function(j){if(!r.ok||j.success!==true)throw 0})})
      .then(function(){clearTimeout(t);sent(v)},function(){clearTimeout(t);failed()})});
})();
