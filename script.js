document.getElementById('year').textContent = new Date().getFullYear();

const phrases = ["Frontend Developer", "React Learner", "UI Enthusiast", "Problem Solver"];
const typedEl = document.getElementById('typed');
let pIndex = 0, cIndex = 0, deleting = false;
function typeLoop(){
  const current = phrases[pIndex];
  if(!deleting){
    typedEl.textContent = current.slice(0, cIndex+1);
    cIndex++;
    if(cIndex === current.length){ deleting = true; setTimeout(typeLoop, 1400); return; }
  } else {
    typedEl.textContent = current.slice(0, cIndex-1);
    cIndex--;
    if(cIndex === 0){ deleting = false; pIndex = (pIndex+1) % phrases.length; }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

const reveals = document.querySelectorAll('[data-reveal]');
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); } });
}, {threshold:0.12});
reveals.forEach(el=>obs.observe(el));

const bars = document.querySelectorAll('.bar-fill');
const barObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.style.width = e.target.dataset.pct + '%';
      barObs.unobserve(e.target);
    }
  });
}, {threshold:0.4});
bars.forEach(b=>barObs.observe(b));

document.querySelectorAll('.project-card').forEach(card=>{
  card.addEventListener('mousemove', (e)=>{
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(800px) rotateY(${x*4}deg) rotateX(${-y*4}deg)`;
  });
  card.addEventListener('mouseleave', ()=>{ card.style.transform = 'none'; });
});