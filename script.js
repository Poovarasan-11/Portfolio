(function () {
  /* ============================================================
     EDIT THIS PART
     Paste your real links between the quotes. Empty means hidden.
     photo: put a picture (e.g. photo.jpg) in the same folder and
     write "photo.jpg" below.
     ============================================================ */
  var CONFIG = {
    photo: "",
    projects: {
      cognix:    { code: "", demo: "" },
      food:      { code: "", demo: "" },
      movie:     { code: "", demo: "" },
      agegender: { code: "", demo: "" }
    }
  };

  /* Photo */
  if (CONFIG.photo) {
    var img = document.createElement('img');
    img.className = 'avatar';
    img.src = CONFIG.photo;
    img.alt = 'Poovarasan M';
    document.getElementById('avatar-slot').appendChild(img);
  }

  /* Project links */
  Object.keys(CONFIG.projects).forEach(function (key) {
    var box = document.querySelector('[data-project="' + key + '"]');
    if (!box) return;
    var p = CONFIG.projects[key];
    [['code', 'View code'], ['demo', 'Live demo']].forEach(function (pair) {
      if (!p[pair[0]]) return;
      var a = document.createElement('a');
      a.href = p[pair[0]];
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = pair[1];
      box.appendChild(a);
    });
  });

  /* Resume download: the PDF data lives in resume.js, so no external link is shown */
  var RESUME_B64 = window.RESUME_B64 || "";
  document.getElementById('dl').addEventListener('click', function () {
    try {
      var bin = atob(RESUME_B64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      var a = document.createElement('a');
      a.href = url;
      a.download = 'Poovarasan_M_Resume.pdf';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
    } catch (e) {
      window.location.href = 'mailto:poovarasan200511@gmail.com?subject=Resume%20request';
    }
  });

  /* Header border on scroll, and highlight the current section in the nav */
  var header = document.getElementById('header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    var links = {};
    document.querySelectorAll('.nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].removeAttribute('aria-current'); });
          links[en.target.id].setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(links).forEach(function (id) { var el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* Resume Q&A */
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var log = document.getElementById('log');
  var input = document.getElementById('q');
  var sendBtn = document.getElementById('send');
  var chipsBox = document.getElementById('chips');

  var KB = [
    { keys: ['who', 'introduce', 'summary', 'hello', 'hi', 'profile', 'yourself', 'himself'],
      html: 'Poovarasan is a B.Tech AI and Data Science graduate (P.S.R. Engineering College, 2026). He builds full-stack web apps and AI features, from a React and Spring Boot food ordering platform to a RAG chatbot with vector search.',
      src: ['Objective', 'Education'] },
    { keys: ['ai', 'ml', 'rag', 'genai', 'llm', 'gemini', 'vector', 'chatbot', 'cognix', 'embedding', 'embeddings', 'machine', 'artificial'],
      html: 'His AI work has two parts:<ul><li><b>Cognix AI</b>: a RAG chatbot that answers questions from uploaded PDF, DOCX and image files, using MongoDB Atlas Vector Search and Gemini embeddings. It keeps chat history, scopes answers to a chosen file, and understands images through Gemini vision.</li><li><b>Age and Gender Detection</b>: a computer vision app built with Python, OpenCV and deep learning.</li></ul>',
      src: ['Project: Cognix AI', 'Project: Age and Gender Detection'] },
    { keys: ['vision', 'opencv', 'age', 'gender', 'face', 'facial', 'haar', 'detection', 'deep'],
      html: 'The Age and Gender Detection project finds faces with Haar cascades and deep learning-based detectors, then predicts age group and gender from the facial region. It is written in Python with OpenCV.',
      src: ['Project: Age and Gender Detection'] },
    { keys: ['project', 'projects', 'built', 'build', 'portfolio', 'made', 'apps'],
      html: 'He has built four projects:<ul><li>Cognix AI, a RAG document chatbot</li><li>Food Ordering Application (React and Spring Boot)</li><li>Movie Ticket Booking System (MERN stack)</li><li>Age and Gender Detection (Python and OpenCV)</li></ul>Scroll down to the Projects section for details.',
      src: ['Projects'] },
    { keys: ['fullstack', 'full-stack', 'full', 'mern', 'movie', 'ticket', 'booking', 'food', 'ordering', 'spring', 'react', 'node', 'express', 'web'],
      html: 'For full-stack work he has two projects. The <b>Food Ordering Application</b> uses a React front end with Spring Boot REST APIs for authentication, orders and menu syncing. The <b>Movie Ticket Booking System</b> uses the MERN stack with seat selection and real-time availability.',
      src: ['Project: Food Ordering', 'Project: Movie Ticket Booking'] },
    { keys: ['skill', 'skills', 'tech', 'stack', 'technologies', 'language', 'languages', 'java', 'python', 'javascript', 'database', 'mongodb', 'sql', 'git', 'tools'],
      html: '<ul><li><b>Languages</b>: Java, JavaScript, Python</li><li><b>Frontend</b>: React, HTML5, CSS3</li><li><b>Backend</b>: Spring Boot, REST API, Node.js, Express.js</li><li><b>Data and tools</b>: MongoDB, MS SQL Server, Git</li><li><b>AI and ML</b>: OpenCV, deep learning, computer vision</li></ul>',
      src: ['Skills'] },
    { keys: ['education', 'cgpa', 'college', 'degree', 'marks', 'hsc', 'sslc', 'school', 'btech', 'b.tech', 'study', 'studied', 'graduate', 'gpa', 'psr'],
      html: 'B.Tech in Artificial Intelligence and Data Science from P.S.R. Engineering College, Sivakasi (Nov 2022 to May 2026) with a <b>CGPA of 8.7 / 10</b>. HSC: 88%. SSLC: 81%.',
      src: ['Education'] },
    { keys: ['experience', 'intern', 'internship', 'job', 'vini', 'infotech', 'company', 'work', 'worked', 'employment'],
      html: 'He completed a web development internship at <b>Vini Infotech Solutions</b> in 2024, focused on front-end development: semantic HTML and modern CSS styling.',
      src: ['Internship'] },
    { keys: ['why', 'hire', 'hiring', 'strength', 'strengths', 'strong', 'fit', 'choose'],
      html: 'From his resume: he has built complete projects across React, Spring Boot, Node.js and MongoDB, added AI features such as RAG and computer vision, and finished his B.Tech with a CGPA of 8.7. His objective focuses on user-focused solutions and problem-solving.',
      src: ['Projects', 'Education', 'Objective'] },
    { keys: ['leetcode', 'dsa', 'problem', 'coding', 'algorithms', 'solving'],
      html: 'His resume links a LeetCode profile: <a href="https://leetcode.com/u/9MNDbuzE3g/" target="_blank" rel="noopener">leetcode.com/u/9MNDbuzE3g</a>. His objective also highlights problem-solving as a core strength.',
      src: ['Header', 'Objective'] },
    { keys: ['contact', 'email', 'mail', 'phone', 'call', 'reach', 'linkedin', 'github', 'available', 'availability', 'join', 'resume', 'cv', 'number'],
      html: 'You can reach Poovarasan at <a href="mailto:poovarasan200511@gmail.com">poovarasan200511@gmail.com</a> or +91 86673 07804. Profiles: <a href="https://github.com/Poovarasan-11" target="_blank" rel="noopener">GitHub</a>, <a href="https://www.linkedin.com/in/poovarasan-m-3467a7344/" target="_blank" rel="noopener">LinkedIn</a>.',
      src: ['Header'] },
    { keys: ['where', 'location', 'based', 'city', 'rajapalayam', 'tamil', 'live', 'from'],
      html: 'Poovarasan is based in Rajapalayam, Tamil Nadu.',
      src: ['Header'] }
  ];

  var FALLBACK = 'I can only answer from Poovarasan\'s resume. Try asking about his AI projects, tech stack, education, internship, or how to contact him.';
  var CHIPS = ['Which projects use AI?', 'What is his tech stack?', 'Education and CGPA?', 'Any work experience?', 'Why should we hire him?', 'How can I contact him?'];

  function tokens(s) { return (s.toLowerCase().match(/[a-z0-9+#.\-]+/g) || []); }

  function answer(q) {
    var t = tokens(q), best = null, bestScore = 0;
    KB.forEach(function (e) {
      var score = 0;
      e.keys.forEach(function (k) {
        for (var i = 0; i < t.length; i++) {
          if (t[i] === k || (k.length >= 5 && t[i].indexOf(k) === 0)) { score++; break; }
        }
      });
      if (score > bestScore) { bestScore = score; best = e; }
    });
    return best ? { html: best.html, src: best.src } : { html: FALLBACK, src: [] };
  }

  function addMsg(kind, html, src) {
    var d = document.createElement('div');
    d.className = 'msg ' + kind;
    d.innerHTML = html;
    if (src && src.length) {
      var s = document.createElement('div');
      s.className = 'src';
      src.forEach(function (x) { var sp = document.createElement('span'); sp.textContent = x; s.appendChild(sp); });
      d.appendChild(s);
    }
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function botSays(html, src) {
    var typing = addMsg('bot', '<span class="dots" aria-label="Typing"><b></b><b></b><b></b></span>');
    setTimeout(function () {
      typing.remove();
      addMsg('bot', html, src);
    }, reduce ? 0 : 650);
  }

  function ask(text) {
    text = (text || '').trim();
    if (!text) return;
    var d = document.createElement('div');
    d.className = 'msg me';
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    input.value = '';
    var a = answer(text);
    botSays(a.html, a.src);
  }

  CHIPS.forEach(function (c) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'chip';
    b.textContent = c;
    b.addEventListener('click', function () { ask(c); });
    chipsBox.appendChild(b);
  });
  sendBtn.addEventListener('click', function () { ask(input.value); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Enter') ask(input.value); });

  setTimeout(function () {
    botSays('Hi! I answer questions using Poovarasan\'s resume. Ask what a recruiter would ask, or pick a question below.', ['Objective']);
  }, reduce ? 0 : 500);
})();