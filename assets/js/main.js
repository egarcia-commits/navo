
document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',function(){
  var b=document.querySelector('.burger'), m=document.querySelector('.mnav');
  if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');document.body.classList.toggle('lock',o);b.setAttribute('aria-expanded',o);});}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
  document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){
    document.querySelectorAll('.chip').forEach(function(x){x.classList.remove('on');});c.classList.add('on');
    var f=c.dataset.f;document.querySelectorAll('.pcard').forEach(function(p){
      var ok=f==='all'||p.dataset.cat===f||p.dataset.mat===f;p.classList.toggle('hide',!ok);});});});
  document.querySelectorAll('.swatches').forEach(function(g){g.querySelectorAll('.swatch').forEach(function(s){s.addEventListener('click',function(){
    g.querySelectorAll('.swatch').forEach(function(x){x.classList.remove('on');});s.classList.add('on');
    var l=g.parentElement.querySelector('.val');if(l)l.textContent=s.dataset.name;});});});
  document.querySelectorAll('.strapsel').forEach(function(g){g.querySelectorAll('button').forEach(function(s){s.addEventListener('click',function(){
    g.querySelectorAll('button').forEach(function(x){x.classList.remove('on');});s.classList.add('on');});});});
  var form=document.getElementById('reserve-form');
  if(form){
    var q=new URLSearchParams(location.search), mp=q.get('modelo')||q.get('model'), sel=form.querySelector('select');
    if(mp&&sel){for(var i=0;i<sel.options.length;i++){if(sel.options[i].value.toLowerCase()===mp.toLowerCase())sel.options[i].selected=true;}}
    form.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(form);
      var subject=encodeURIComponent('NAVO — Reserva / Consulta: '+(d.get('model')||''));
      var body=encodeURIComponent('Nombre: '+(d.get('name')||'')+'\nEmail: '+(d.get('email')||'')+'\nModelo: '+(d.get('model')||'')+'\nCorrea: '+(d.get('strap')||'')+'\n\n'+(d.get('message')||''));
      var st=form.querySelector('.st');if(st)st.style.display='block';
      location.href='mailto:hola@navo.example?subject='+subject+'&body='+body;});
  }
});
