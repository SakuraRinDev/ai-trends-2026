// Fade-in observer
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('v');
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.fi').forEach((el) => fadeObserver.observe(el));

// Slide elements
const slides = document.querySelectorAll('.slide');
const nav = document.getElementById('nav');
const prog = document.getElementById('prog');
const cnt = document.getElementById('cnt');

// Generate nav dots
slides.forEach((slide) => {
  const dot = document.createElement('div');
  dot.className = 'nav-dot';
  dot.onclick = () => slide.scrollIntoView({ behavior: 'smooth' });
  nav.appendChild(dot);
});

const dots = document.querySelectorAll('.nav-dot');

// Slide tracking observer
const slideObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = Array.from(slides).indexOf(entry.target);
        dots.forEach((d) => d.classList.remove('active'));
        dots[index]?.classList.add('active');
        cnt.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      }
    });
  },
  { threshold: 0.5 }
);
slides.forEach((s) => slideObserver.observe(s));

// Progress bar
window.addEventListener('scroll', () => {
  const progress = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
  prog.style.width = progress + '%';
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  const current = Array.from(slides).findIndex((s) => {
    const r = s.getBoundingClientRect();
    return r.top >= -100 && r.top < innerHeight / 2;
  });

  if (['ArrowDown', 'ArrowRight', ' '].includes(e.key)) {
    e.preventDefault();
    slides[Math.min(current + 1, slides.length - 1)].scrollIntoView({ behavior: 'smooth' });
  }

  if (['ArrowUp', 'ArrowLeft'].includes(e.key)) {
    e.preventDefault();
    slides[Math.max(current - 1, 0)].scrollIntoView({ behavior: 'smooth' });
  }
});
