/* ============================================
   قائمة الموبايل
   ============================================ */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const icon = menuToggle.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-xmark');
});

/* إغلاق القائمة عند النقر على أي رابط */
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const icon = menuToggle.querySelector('i');
    icon.classList.add('fa-bars');
    icon.classList.remove('fa-xmark');
  });
});


/* ============================================
   فلترة المشاريع
   ============================================ */
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hide', !match);

      if (match) {
        // إعادة تشغيل أنيميشن الظهور
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = 'fadeIn .45s ease';
      }
    });
  });
});


/* ============================================
   سنة التذييل تلقائياً
   ============================================ */
document.getElementById('year').textContent = new Date().getFullYear();


/* ============================================
   العد التنازلي: 13 ساعة + إعادة تشغيل تلقائي
   ============================================ */
const COUNTDOWN_HOURS = 13;
const CYCLE_MS = COUNTDOWN_HOURS * 60 * 60 * 1000;

const hoursEl   = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

// نقطة بداية الدورة — تُحسب من لحظة فتح الصفحة
let cycleStart = Date.now();

function pad(num){
  return String(num).padStart(2, '0');
}

function updateCountdown(){
  const now = Date.now();
  let elapsed = now - cycleStart;

  // ✅ إعادة التشغيل التلقائي عند اكتمال الدورة
  if (elapsed >= CYCLE_MS) {
    cycleStart = now;
    elapsed = 0;
  }

  const remaining = CYCLE_MS - elapsed;
  const totalSeconds = Math.floor(remaining / 1000);

  const hours   = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  hoursEl.textContent   = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

updateCountdown();                    // عرض فوري
setInterval(updateCountdown, 1000);  // تحديث كل ثانية