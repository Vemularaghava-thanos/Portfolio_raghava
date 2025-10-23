document.addEventListener('DOMContentLoaded', function(){
  // Header scroll effect
  const header = document.getElementById('header');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 20) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  });

  // Smooth scroll for nav links and active highlight
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const id = this.getAttribute('href').slice(1);
      if(!id) return window.scrollTo({top:0, behavior:'smooth'});
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });

  // IntersectionObserver for reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting) entry.target.classList.add('revealed');
    });
  }, {threshold: 0.15});

  document.querySelectorAll('.reveal-up').forEach(el=> io.observe(el));

  // Mobile menu placeholder
  const menuBtn = document.getElementById('menuBtn');
  menuBtn && menuBtn.addEventListener('click', ()=> alert('Mobile menu placeholder — UI only.'));
});
