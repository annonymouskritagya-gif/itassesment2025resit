// scripts.js
document.addEventListener('DOMContentLoaded',function(){
  const slides = document.querySelectorAll('.slide-item');
  let idx=0;
  if(slides.length){
    slides[idx].style.display='block';
    setInterval(()=>{
      slides[idx].style.display='none';
      idx=(idx+1)%slides.length;
      slides[idx].style.display='block';
    },3500);
  }
  const form=document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const name=form.name.value.trim(), email=form.email.value.trim(), message=form.message.value.trim();
      let err=[];
      if(name.length<3) err.push('Name must be at least 3 characters.');
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) err.push('Please enter a valid email.');
      if(message.length<10) err.push('Message must be at least 10 characters.');
      const fb=document.getElementById('formFeedback');
      if(err.length){ fb.innerHTML='<div style="color:#b83232"><strong>Errors:</strong><br>'+err.join('<br>')+'</div>'; return; }
      fb.innerHTML='<div style="color:green"><strong>Success!</strong> Your message has been recorded locally.</div>';
      form.reset();
    });
  }
});