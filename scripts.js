const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav a')];
const sections = navLinks.map(link => document.querySelector(link.hash));

function closeNavigation() {
  if (!navToggle || !siteNav) return;
  navToggle.setAttribute('aria-expanded', 'false');
  siteNav.classList.remove('open');
}

if (navToggle && siteNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!isOpen));
    siteNav.classList.toggle('open', !isOpen);
  });

  document.querySelectorAll('.topbar a').forEach((link) => {
    link.addEventListener('click', closeNavigation);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && siteNav.classList.contains('open')) {
      closeNavigation();
      navToggle.focus();
    }
  });
}

function updateNavigation() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const next = sections.findIndex(section => section.getBoundingClientRect().top > 90);
  let active = next === -1 ? navLinks.at(-1) : navLinks[Math.max(0, next - 1)];
  // Several sections can share the final scroll position on tall screens.
  if (atBottom) {
    const target = sections.findIndex(section => '#' + section.id === location.hash && section.getBoundingClientRect().top >= 0);
    active = target === -1 ? navLinks.at(-1) : navLinks[target];
  }
  for (const link of navLinks) {
    if (link === active) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
window.addEventListener('hashchange', updateNavigation);
updateNavigation();

const year = document.querySelector('#current-year');
if (year) year.textContent = new Date().getFullYear();
