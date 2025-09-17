function updateNavbarScheme() {
  const nav = document.querySelector('.custom-navbar');
  if (!nav) return;

  const scrolled = window.scrollY > 0;

  // keep your existing background/blur toggle
  nav.classList.toggle('scrolled', scrolled);

  // swap Bootstrap color schemes
  nav.classList.toggle('navbar-dark', !scrolled);
  nav.classList.toggle('navbar-light', scrolled);
}

// run once on load (so it’s correct if page loads mid-scroll), then on scroll
window.addEventListener('load', updateNavbarScheme);
window.addEventListener('scroll', updateNavbarScheme);

document.getElementById('year').textContent = new Date().getFullYear();