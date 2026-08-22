/* ============================================================
   RAJANI THAKAN — PORTFOLIO SCRIPT
   ============================================================ */
'use strict';

/* ── DOM REFERENCES ──────────────────────────────────────── */
const nav        = document.getElementById('nav');
const navBurger  = document.getElementById('navBurger');
const navMenu    = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');
const btt        = document.getElementById('btt');
const typedRole  = document.getElementById('typedRole');
const contactForm= document.getElementById('contactForm');

/* ── NAVBAR SCROLL ───────────────────────────────────────── */
function onScroll() {
  nav.classList.toggle('is-scrolled', window.scrollY > 40);
  btt.classList.toggle('is-visible',  window.scrollY > 400);
  setActiveNavLink();
}
window.addEventListener('scroll', onScroll, { passive: true });

/* ── ACTIVE NAV LINK ─────────────────────────────────────── */
const navLinks = navMenu.querySelectorAll('a');
function setActiveNavLink() {
  const scrollY  = window.scrollY + 90;
  document.querySelectorAll('section[id]').forEach(sec => {
    const link = navMenu.querySelector(`a[href="#${sec.id}"]`);
    if (!link) return;
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navLinks.forEach(l => l.classList.remove('is-active'));
      link.classList.add('is-active');
    }
  });
}

/* ── HAMBURGER ───────────────────────────────────────────── */
function openMenu() {
  navBurger.classList.add('is-open');
  navMenu.classList.add('is-open');
  navOverlay.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  navBurger.classList.remove('is-open');
  navMenu.classList.remove('is-open');
  navOverlay.classList.remove('is-open');
  document.body.style.overflow = '';
}
navBurger.addEventListener('click', () =>
  navMenu.classList.contains('is-open') ? closeMenu() : openMenu()
);
navOverlay.addEventListener('click', closeMenu);
navLinks.forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

/* ── SMOOTH SCROLL ───────────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h')) || 68;
    window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
  });
});

/* ── BACK TO TOP ─────────────────────────────────────────── */
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── TYPING EFFECT ───────────────────────────────────────── */
// NOTE: "AI / ML Intern" is intentionally excluded
const roles = [
  'Full-Stack Developer',
  'MERN Stack Engineer',
  'Software Developer (SDE)',
  'Java Developer',
  'React.js Developer',
  'DSA Enthusiast (900+)',
  'Problem Solver',
];

let roleIdx  = 0;
let charIdx  = 0;
let deleting = false;
let paused   = false;

function runTyper() {
  if (paused) return;
  const current = roles[roleIdx];

  if (!deleting) {
    typedRole.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      paused = true;
      setTimeout(() => { paused = false; deleting = true; runTyper(); }, 1800);
      return;
    }
    setTimeout(runTyper, 85);
  } else {
    typedRole.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      roleIdx  = (roleIdx + 1) % roles.length;
      setTimeout(runTyper, 400);
      return;
    }
    setTimeout(runTyper, 45);
  }
}
setTimeout(runTyper, 900);

/* ── COUNTER ANIMATION ───────────────────────────────────── */
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    counterObs.unobserve(entry.target);
    const target = +entry.target.dataset.target;
    const steps  = 120;
    const inc    = target / steps;
    let   cur    = 0;
    const tick   = () => {
      cur += inc;
      if (cur >= target) { entry.target.textContent = target; return; }
      entry.target.textContent = Math.floor(cur);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.counter[data-target]').forEach(c => counterObs.observe(c));

/* ── SCROLL REVEAL ───────────────────────────────────────── */
const fadeObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const delay = +(entry.target.dataset.delay || 0);
    setTimeout(() => entry.target.classList.add('is-visible'), delay);
    fadeObs.unobserve(entry.target);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
document.querySelectorAll('.fade-up').forEach(el => fadeObs.observe(el));

/* ── CONTACT FORM — mailto ───────────────────────────────── */
contactForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in your name, email, and message.');
    return;
  }

  const btn          = document.getElementById('formSubmitBtn');
  const originalHTML = btn.innerHTML;
  const body         = `Name: ${name}\nEmail: ${email}\n\n${message}`;
  const mailtoLink   = `mailto:thakanrajani@gmail.com`
    + `?subject=${encodeURIComponent(subject || 'Portfolio Contact — ' + name)}`
    + `&body=${encodeURIComponent(body)}`;

  window.location.href = mailtoLink;
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Opening Mail App…';
  btn.disabled  = true;
  setTimeout(() => {
    btn.innerHTML = originalHTML;
    btn.disabled  = false;
    contactForm.reset();
  }, 3000);
});

/* ── INIT ────────────────────────────────────────────────── */
nav.querySelector('.nav__logo').addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);
onScroll();
