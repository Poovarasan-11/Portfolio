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

/* Photo tilts toward the mouse */
var pw = document.querySelector('.pwrap');
if (pw && !still && matchMedia('(pointer: fine)').matches) {
  var ph = pw.querySelector('.tilt');
  pw.addEventListener('pointermove', function (e) {
    var r = pw.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    ph.style.transform = 'rotateY(' + (x * 14) + 'deg) rotateX(' + (-y * 14) + 'deg)';
  });
  pw.addEventListener('pointerleave', function () { ph.style.transform = ''; });
}

/* Typing line in the hero */
var typed = document.getElementById('typed');
if (typed && !still) {
  var words = ['React', 'Spring Boot', 'Node.js', 'MongoDB', 'RAG chatbots', 'OpenCV'], w = 0, i = 0, del = false;
  (function tick() {
    var word = words[w];
    typed.textContent = word.slice(0, i);
    if (!del && i === word.length) { del = true; return setTimeout(tick, 1400); }
    if (del && i === 0) { del = false; w = (w + 1) % words.length; }
    i += del ? -1 : 1;
    setTimeout(tick, del ? 45 : 90);
  })();
}