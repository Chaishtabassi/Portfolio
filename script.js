// ===== Edit your social links here =====
const LINKS = {
  linkedin: 'https://www.linkedin.com/in/chaishta-bassi-247b1420a',
  github: 'https://github.com/Chaishtabassi/Portfolio',
};
// A button without a real link is hidden, so it never opens this page in a new tab
[['linkedinLink', LINKS.linkedin], ['githubLink', LINKS.github]].forEach(([id, url]) => {
  const el = document.getElementById(id);
  if (url && url !== '#') el.href = url;
  else el.remove();
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Sticky nav style
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  links.classList.toggle('open');
  toggle.classList.toggle('open');
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  toggle.classList.remove('open');
}));

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      io.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  io.observe(el);
});

// Active nav link
const sections = document.querySelectorAll('main section[id]');
const navAnchors = document.querySelectorAll('.nav-links a:not(.btn)');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => spy.observe(s));

// Typing effect
const words = ['Mobile Application Engineer', 'Android & iOS Developer', 'Real-Time Systems Builder', 'UI/UX Enthusiast'];
const typed = document.getElementById('typed');
let w = 0, c = words[0].length, deleting = true;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (deleting) {
    c--;
    if (c < 0) { deleting = false; w = (w + 1) % words.length; c = 0; }
  } else {
    c++;
    if (c > words[w].length) { deleting = true; setTimeout(type, 1800); return; }
  }
  setTimeout(type, deleting ? 40 : 85);
}
setTimeout(type, 2200);
