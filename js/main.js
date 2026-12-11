// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));


// Title word animations
function splitTitle(el){
  let i=0;
  const walk=node=>{[...node.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();
      c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(w);return}
        const o=document.createElement('span');o.className='tw';const s=document.createElement('span');s.textContent=w;s.style.setProperty('--i',i++);o.append(s);f.append(o)});
      c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};
  walk(el);el.classList.add('ttl');
}
const tio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('go');tio.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('h1,section h2').forEach(t=>{splitTitle(t);tio.observe(t)});

// Branch filter
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{
  document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');
  const f=t.dataset.f;document.querySelectorAll('.br').forEach(b=>b.style.display=(f==='all'||b.dataset.c===f)?'':'none');
});

// Prefill branch from card
document.querySelectorAll('[data-s]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('s').value=a.dataset.s}));

// Study search
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'')}
function buscar(){
  const q=norm(document.getElementById('q').value.trim());const cards=document.querySelectorAll('.svc');let n=0;
  cards.forEach(c=>{const hit=!q||norm(c.dataset.k+' '+c.textContent).includes(q);c.style.display=hit?'':'none';if(hit)n++});
  document.getElementById('qres').textContent=q?(n?n+' categoría(s) encontradas':'No encontramos ese estudio. Escríbenos y te ayudamos.'):'';
}
document.getElementById('q').addEventListener('input',buscar);

// Booking (demo)
const d=document.getElementById('f');d.min=new Date().toISOString().slice(0,10);
function agendar(e){e.preventDefault();
  const v=id=>document.getElementById(id).value;
  const msg='Hola, quiero agendar una cita.\nNombre: '+v('n')+'\nTeléfono: '+v('t')+'\nSucursal: '+v('s')+'\nFecha: '+v('f')+'\nEstudios: '+v('e');
  window.open('https://wa.me/522281008268?text='+encodeURIComponent(msg),'_blank');
  return false}
