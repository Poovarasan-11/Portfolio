/* Light / dark theme */
var root = document.documentElement, themeBtn = document.getElementById('theme');
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === 'dark' ? 'Light mode' : 'Dark mode';
}
setTheme(root.dataset.theme || 'light');
themeBtn.addEventListener('click', function () {
  var t = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(t);
  try { localStorage.setItem('theme', t); } catch (e) {}
});

/* Resume download */
document.getElementById('dl').addEventListener('click', function () {
  var bytes = Uint8Array.from(atob(window.RESUME_B64), function (c) { return c.charCodeAt(0); });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
  a.download = 'Poovarasan_M_Resume.pdf';
  document.body.appendChild(a); a.click(); a.remove();
});

/* Quick questions */
document.querySelectorAll('[data-a]').forEach(function (b) {
  b.addEventListener('click', function () {
    document.getElementById('answer').textContent = b.dataset.a;
  });
});

/* Scroll progress bar */
var bar = document.getElementById('progress');
function onScroll() {
  var h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%';
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* Reveal on scroll + stat count-up */
var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function count(el) {
  var n = parseFloat(el.dataset.n), d = el.dataset.d || el.dataset.c || 0, t0 = null;
  if (still) { el.textContent = n.toFixed(d); return; }
  (function step(t) {
    t0 = t0 || t;
    var p = Math.min((t - t0) / 1200, 1);
    el.textContent = (n * (1 - Math.pow(1 - p, 3))).toFixed(d);
    if (p < 1) requestAnimationFrame(step);
  })(performance.now());
}
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    e.target.classList.add('seen');
    e.target.querySelectorAll('[data-n]').forEach(count);
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });

/* Active nav link */
var links = document.querySelectorAll('nav a');
var so = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (e.isIntersecting) links.forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id);
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach(function (s) { so.observe(s); });