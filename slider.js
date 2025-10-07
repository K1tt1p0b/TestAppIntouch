// ===== Scroll-snap slider (เสถียร ไม่ต้องคำนวณความกว้าง) =====
const slider   = document.querySelector('.slider');
const track    = document.querySelector('.track');
const prevBtn  = document.querySelector('.nav-btn.prev');
const nextBtn  = document.querySelector('.nav-btn.next');
const dotsWrap = document.querySelector('.dots');

const cards = Array.from(track.querySelectorAll('.card'));
let index = 0;

// ตำแหน่งซ้ายของการ์ดเทียบกับต้นแทร็ก (กัน offset เพี้ยน)
const leftFromTrackStart = (el) => el.offsetLeft - track.firstElementChild.offsetLeft;

// เลื่อนไปที่สไลด์ i
function goTo(i){
  index = Math.max(0, Math.min(cards.length - 1, i));
  slider.scrollTo({ left: leftFromTrackStart(cards[index]), behavior: 'smooth' });
  updateDots();
}

// ปุ่ม
prevBtn?.addEventListener('click', () => goTo(index - 1));
nextBtn?.addEventListener('click', () => goTo(index + 1));

// Dots
function buildDots(){
  dotsWrap.innerHTML = '';
  cards.forEach((_, i) => {
    const b = document.createElement('button');
    b.className = 'dot' + (i===index ? ' active' : '');
    b.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(b);
  });
}
function updateDots(){
  [...dotsWrap.children].forEach((d,i)=>d.classList.toggle('active', i===index));
}
buildDots();

// อัปเดต index อัตโนมัติเมื่อผู้ใช้ลาก/ปัดเอง
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      index = cards.indexOf(e.target);
      updateDots();
    }
  });
},{
  root: slider,
  threshold: 0.6   // เห็น ≥60% ถือว่าอยู่สไลด์นั้น
});
cards.forEach(c=>io.observe(c));

// เฟรมแรกหลังโหลดรูป
window.addEventListener('load', ()=>goTo(0));

// effet click
cards.forEach(card=>{
  card.addEventListener('click', (e)=>{
    const r = document.createElement('span');
    r.className = 'ripple';
    const rect = card.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    r.style.width = r.style.height = size + 'px';
    r.style.left = (e.clientX - rect.left - size/2) + 'px';
    r.style.top  = (e.clientY - rect.top  - size/2) + 'px';
    card.appendChild(r);
    setTimeout(()=>r.remove(), 650);
  });
});
