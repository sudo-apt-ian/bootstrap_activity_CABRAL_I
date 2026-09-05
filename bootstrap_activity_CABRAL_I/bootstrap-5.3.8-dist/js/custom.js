document.addEventListener('DOMContentLoaded', function () {  /* ---------- Dark mode toggle (Bootstrap 5.3 native data-bs-theme) ---------- */
  var html = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  var themeIcon = document.getElementById('themeIcon');

  var MOON_CLASS = 'bi-moon-stars-fill';
  var SUN_CLASS  = 'bi-brightness-low-fill';

  var saved = localStorage.getItem('bs-theme');
  if (saved === 'dark') {
    html.setAttribute('data-bs-theme', 'dark');
    themeIcon.classList.remove(MOON_CLASS);
    themeIcon.classList.add(SUN_CLASS);
  } else {
    themeIcon.classList.add(MOON_CLASS);
  }

  themeToggle.addEventListener('click', function () {
    var isDark = html.getAttribute('data-bs-theme') === 'dark';
    var next = isDark ? 'light' : 'dark';
    html.setAttribute('data-bs-theme', next);
    themeIcon.classList.toggle(SUN_CLASS, next === 'dark');
    themeIcon.classList.toggle(MOON_CLASS, next === 'light');
    localStorage.setItem('bs-theme', next);
  });
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thanks! Your message has been noted (demo form — no backend connected).');
    form.reset();
  });

});
