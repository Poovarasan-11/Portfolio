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
var ans = document.getElementById('answer');
document.querySelectorAll('[data-a]').forEach(function (b) {
  b.addEventListener('click', function () { ans.textContent = b.dataset.a; });
});

var QA = [
  [/salary|ctc|notice|relocat|docker|aws|angular|typescript|php|c\+\+/, ''],
  [/project/, 'Cognix AI, Food Ordering App, Movie Ticket Booking, Age and Gender Detection.'],
  [/skill|stack|tech|language|java|react|spring|node|python|sql|mongo/, 'Java, JavaScript, Python, SQL, React, Spring Boot, Node.js, Express.js, MongoDB, MS SQL Server, Git.'],
  [/experience|intern/, 'Web Development Intern, Vini Infotech Solutions (2024).'],
  [/education|college|degree|cgpa|mark|hsc|sslc|school/, 'B.Tech AI & DS, P.S.R. Engineering College (2026), CGPA 8.7. HSC 88%, SSLC 81%.'],
  [/hire|strength/, 'Full-stack projects, AI features like RAG, CGPA 8.7.'],
  [/location|where|address|from/, 'Rajapalayam, Tamil Nadu.'],
  [/contact|mail|phone|number|call/, 'poovarasan200511@gmail.com, +91 86673 07804.']
];

var box = document.createElement('input');
box.placeholder = 'Type your question and press Enter';
box.setAttribute('aria-label', 'Type your question');
box.style.cssText = 'width:100%;margin-top:.6rem;font:inherit;padding:.4rem .9rem;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--ink)';
ans.before(box);

box.addEventListener('keydown', function (e) {
  if (e.key !== 'Enter' || !box.value.trim()) return;
  var q = box.value.toLowerCase();
  var hit = QA.find(function (x) { return x[0].test(q); });
  ans.textContent = (hit && hit[1]) || 'Please email me at poovarasan200511@gmail.com or call +91 86673 07804.';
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