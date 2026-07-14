// MatrosDMS Landing — JS

// Email protection — address assembled at runtime, never in plain HTML
(function () {
  const email = ['cb9ik', '69v8', '@', 'mozmail', '.com'].join('');
  const href  = 'mai' + 'lto:' + email;

  const text = document.getElementById('email-text');
  if (text) text.textContent = email;

  const wrap = document.getElementById('email-wrap');
  if (wrap) {
    wrap.style.cursor = 'pointer';
    wrap.addEventListener('click', () => { window.location.href = href; });
    wrap.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') window.location.href = href;
    });
  }
}());

// Nav scroll
const nav = document.getElementById('nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 20
      ? 'rgba(7,9,13,0.96)'
      : 'rgba(7,9,13,0.75)';
  }, { passive: true });
}

// Scroll reveal with per-sibling stagger
const revealEls = document.querySelectorAll(
  '.feat-card, .wf-step, .stack-card, .deploy-card, .port-row'
);
revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const siblings = [...e.target.parentElement.children];
      const idx = siblings.indexOf(e.target);
      e.target.style.transitionDelay = (idx * 0.055) + 's';
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
revealEls.forEach(el => observer.observe(el));

// Copy buttons
function copyCode(btn) {
  const code = btn.closest('.codeblock').querySelector('pre').textContent;
  navigator.clipboard.writeText(code).then(() => {
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('copied'); }, 2000);
  });
}
window.copyCode = copyCode;
