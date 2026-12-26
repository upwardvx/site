/* the free audit form. There's no server behind it: it fills in an email for the visitor to send, and never says anything was sent.
   The private preview sets data-sample, and then it only says so */
(function(){
  var f=document.getElementById('pass');if(!f)return;
  var err=f.querySelector('.pe'),note=f.querySelector('.pn'),ins=[].slice.call(f.querySelectorAll('input')),sample=f.hasAttribute('data-sample'),
    ASK={biz:'Add your business\u00a0name.',web:'Add your website, or your\u00a0town.',mail:'Add an email I can send it\u00a0to.'};
  function good(i){var v=i.value.trim();return i.type==='email'?/^\S+@\S+\.\S+$/.test(v):!!v}
  function say(head,rest){var b=document.createElement('b');b.textContent=head;note.replaceChildren(b,rest)}
  if(sample)note.textContent='Sample, nothing is\u00a0sent.';
  f.addEventListener('input',function(e){f.style.setProperty('--p',8+Math.min(92,ins.filter(good).length*31)+'%');e.target.removeAttribute('aria-invalid');err.textContent=''});
  f.addEventListener('submit',function(e){e.preventDefault();
    var bad=ins.filter(function(i){return!good(i)});
    ins.forEach(function(i){if(bad.indexOf(i)>-1)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid')});
    if(bad.length){err.textContent=ASK[bad[0].name];bad[0].focus();return}
    if(sample){say('Sample, nothing is\u00a0sent.','On the real site, this is where your email\u00a0opens.');return}
    var v=ins.map(function(i){return i.value.trim()});
    location.href='mailto:siddharth@upwardvx.com?subject='+encodeURIComponent('Free audit for '+v[0])+'&body='+encodeURIComponent('Business name: '+v[0]+'\r\nWebsite or town: '+v[1]+'\r\nSend it to: '+v[2]);
    say('One step left: press\u00a0send.','No email opened? Write to siddharth@upwardvx.com with these\u00a0details.')});
})();
