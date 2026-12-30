/* ==========================================================================
   MAIN MODULE — Navbar, drawer, toasts, 3D tilt cards, timeline, page transitions
   ========================================================================== */

window.initNavbar = function() {
  var navbar = document.querySelector('.navbar');
  var drawer = document.querySelector('.navbar__drawer');
  var overlay = document.querySelector('.navbar__overlay');
  var toggle = document.querySelector('.navbar__toggle');

  if (!navbar) return;

  window.addEventListener('scroll', function() {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });

  function openDrawer() {
    if (drawer) drawer.classList.add('open');
    if (overlay) overlay.classList.add('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    if (drawer) drawer.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle) toggle.addEventListener('click', function() {
    if (drawer && drawer.classList.contains('open')) closeDrawer(); else openDrawer();
  });

  if (overlay) overlay.addEventListener('click', closeDrawer);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeDrawer();
  });

  if (drawer) {
    var links = drawer.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener('click', closeDrawer);
    }
  }
};

window.initTiltCards = function() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var cards = document.querySelectorAll('[data-tilt]');
  var maxTilt = 10;

  cards.forEach(function(card) {
    card.style.transformStyle = 'preserve-3d';

    var onMove = function(e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;
      var y = (e.clientY - rect.top) / rect.height;

      var rotateX = (0.5 - y) * maxTilt;
      var rotateY = (x - 0.5) * maxTilt;

      card.style.transform = 'perspective(900px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateZ(6px)';
      card.style.setProperty('--tilt-x', rotateX + 'deg');
      card.style.setProperty('--tilt-y', rotateY + 'deg');
    };

    var onLeave = function() {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0)';
    };

    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
  });
};

window.initScrollReveal = function() {
  var elements = document.querySelectorAll('.timeline__item, [data-reveal]');

  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(function(el) { el.classList.add('visible'); });
    return;
  }

  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  elements.forEach(function(el) { observer.observe(el); });
};

window.initTimeline = function() {
  var container = document.querySelector('[data-timeline]');
  if (!container) return;

  var items = [
    { year: '2020', title: 'University Enrollment', desc: 'Enrolled in Computer Science program with focus on interactive media and human-computer interaction.' },
    { year: '2021', title: 'First Internship', desc: 'Interned at TechFlow Labs, contributing to a real-time collaboration platform used by 10k+ daily users.' },
    { year: '2022', title: 'Debut Project', desc: "Launched CodeCanvas, a digital whiteboard tool featured on Product Hunt with 5k+ early adopters." },
    { year: '2023', title: 'Research Assistantship', desc: 'Served as Research Assistant for AI-driven code review system, published paper at ACM CHI Conference.' },
    { year: '2024', title: 'Graduate Studies', desc: 'Started M.S. in Human-Computer Interaction, focusing on inclusive design and accessibility.' },
    { year: '2025', title: 'Course Project', desc: 'Building an interactive 3D-enhanced university portfolio showcasing academic and technical growth.' }
  ];

  var html = '';
  items.forEach(function(item, i) {
    html += '<div class="timeline__item" style="transition-delay: ' + (i * 80) + 'ms">' +
      '<div class="timeline__marker"></div>' +
      '<div class="timeline__content">' +
      '<span class="timeline__date">' + item.year + '</span>' +
      '<h3 class="timeline__title">' + item.title + '</h3>' +
      '<p class="timeline__desc">' + item.desc + '</p>' +
      '</div></div>';
  });
  container.innerHTML = html;
};

window.initFeaturedModules = function() {
  var container = document.querySelector('[data-featured-modules]');
  if (!container) return;

  var modules = [
    { icon: '📚', title: 'Course Catalog', desc: 'Browse available courses with filters, search, and instructor information.' },
    { icon: '📊', title: 'Skills Dashboard', desc: 'Visualize your technical skill progression with animated progress rings.' },
    { icon: '🚀', title: 'Project Showcase', desc: 'Explore featured projects with interactive 3D card previews.' }
  ];

  var html = '';
  modules.forEach(function(m, i) {
    html += '<div class="card card--3d glass" data-tilt style="animation-delay: ' + (i * 100) + 'ms">' +
      '<div class="card__body">' +
      '<div style="font-size: 2.5rem; margin-bottom: var(--space-2);">' + m.icon + '</div>' +
      '<h3 class="card__title">' + m.title + '</h3>' +
      '<p class="card__desc">' + m.desc + '</p>' +
      '</div></div>';
  });
  container.innerHTML = html;
};

window.initMotionToggle = function() {
  var toggle = document.querySelector('[data-motion-toggle]');
  if (!toggle) return;

  var KEY = 'motion-paused';
  var paused = localStorage.getItem(KEY) === 'true';
  var scene = window.__threeScene;

  function updateUI() {
    toggle.textContent = paused ? '▶ Resume 3D' : '⏸ Pause 3D';
    toggle.setAttribute('aria-pressed', String(paused));
  }

  function apply() {
    if (paused) {
      document.body.classList.add('motion-paused');
      if (window.__threeScene) window.__threeScene.pause();
    } else {
      document.body.classList.remove('motion-paused');
      if (window.__threeScene) window.__threeScene.resume();
    }
    updateUI();
  }

  toggle.addEventListener('click', function() {
    paused = !paused;
    localStorage.setItem(KEY, String(paused));
    apply();
  });

  apply();
};

window.initPageTransition = function() {
  document.body.classList.add('page-enter');
  requestAnimationFrame(function() {
    requestAnimationFrame(function() {
      document.body.classList.remove('page-enter');
    });
  });

  var links = document.querySelectorAll('a[href$=".html"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function(e) {
      var href = this.getAttribute('href');
      if (!href || href.indexOf('http') === 0 || href.indexOf('#') === 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;

      e.preventDefault();
      document.body.classList.add('page-leave');
      setTimeout(function() { window.location.href = href; }, 250);
    });
  }
};

window.openModal = function(contentHTML) {
  var modal = document.querySelector('.modal');
  if (!modal) return;

  var body = modal.querySelector('.modal__body');
  body.innerHTML = contentHTML;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  function close() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  var overlay = modal.querySelector('.modal__overlay');
  if (overlay) overlay.addEventListener('click', close, { once: true });

  var closeBtn = modal.querySelector('.modal__close');
  if (closeBtn) closeBtn.addEventListener('click', close, { once: true });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      close();
      document.removeEventListener('keydown', arguments.callee);
    }
  });
};

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', function() {
  initNavbar();
  initTiltCards();
  initScrollReveal();
  initTimeline();
  initFeaturedModules();
  initMotionToggle();
  initPageTransition();

  window.__threeScene = window.initHeroScene();
});
