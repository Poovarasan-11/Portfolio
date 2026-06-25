const obs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('up')}})
},{threshold:0.1});
document.querySelectorAll('.reveal').forEach((el,i)=>{obs.observe(el)});

const secs=document.querySelectorAll('section[id]');
const links=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',()=>{
  let cur='';
  secs.forEach(s=>{if(window.scrollY>=s.offsetTop-100)cur=s.id});
  links.forEach(a=>{
    const isActive=a.getAttribute('href')==='#'+cur;
    a.style.color=isActive?'var(--text)':'';
  });
});

const badge=document.querySelector('.hero-badge');
const roles=['Fresh Graduate · Available Immediately','Open to Full-Stack &amp; AI Roles'];
let ri=0;
setInterval(()=>{ri=(ri+1)%roles.length;badge.style.opacity='0';setTimeout(()=>{badge.innerHTML='<span style="width:6px;height:6px;border-radius:50%;background:var(--accent2);display:inline-block;margin-right:4px;animation:pulse 2s infinite"></span>'+roles[ri];badge.style.opacity='1';},300)},4000);
badge.style.transition='opacity 0.3s';