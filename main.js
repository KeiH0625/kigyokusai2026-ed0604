// ===========================
// Opening animation
// ===========================
(function () {
  const overlay = document.getElementById('openingOverlay');
  if (!overlay) return;

  // トップページへ戻ってきた場合はスキップ
  if (sessionStorage.getItem('ks_seen_intro')) {
    overlay.style.display = 'none';
    return;
  }

  setTimeout(() => { overlay.classList.add('fade-out'); }, 1200);
  setTimeout(() => {
    overlay.classList.add('hidden');
    sessionStorage.setItem('ks_seen_intro', '1'); // 次回以降はスキップ
  }, 2200);
})();

// ===========================
// Cursor glow
// ===========================
(function () {
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top  = e.clientY + 'px';
  });
})();

// ===========================
// Countdown（トップページのみ）
// ===========================
(function () {
  const cdDays  = document.getElementById('cd-days');
  if (!cdDays) return; // サブページはスキップ

  const target = new Date('2026-09-20T10:00:00+09:00');

  function updateCountdown() {
    const diff = target - new Date();
    if (diff <= 0) {
      cdDays.textContent = document.getElementById('cd-hours').textContent =
      document.getElementById('cd-mins').textContent = document.getElementById('cd-secs').textContent = '0';
      return;
    }
    cdDays.textContent                               = Math.floor(diff / 86400000);
    document.getElementById('cd-hours').textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2,'0');
    document.getElementById('cd-mins').textContent  = String(Math.floor((diff % 3600000)  / 60000)).padStart(2,'0');
    document.getElementById('cd-secs').textContent  = String(Math.floor((diff % 60000)    / 1000)).padStart(2,'0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
})();

// ===========================
// Nav toggle (mobile)
// ===========================
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const nav    = document.querySelector('.global-nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
})();

// ===========================
// Day tabs (Schedule)
// ===========================
(function () {
  document.querySelectorAll('.day-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.day-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.day-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById('day' + btn.dataset.day);
      if (target) target.classList.add('active');
    });
  });
})();

// ===========================
// Food & Goods tabs
// ===========================
(function () {
  document.querySelectorAll('.fg-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.fg-tab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.fg-content').forEach(c => c.classList.remove('active'));
      btn.classList.add('active');
      const target = document.getElementById('fg-' + btn.dataset.fg);
      if (target) target.classList.add('active');
    });
  });
})();

// ===========================
// Group filter（index.html 用）
// ===========================
(function () {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      const grid   = document.querySelector('.groups-grid');
      if (!grid) return;
      const cards  = grid.querySelectorAll('.group-card');

      let visible = 0;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
      });

      const existing = grid.querySelector('.preparing-filter');
      if (existing) existing.remove();

      if (visible === 0) {
        const msg = document.createElement('div');
        msg.className = 'preparing preparing-filter';
        msg.textContent = 'ただいま準備中です、お楽しみに';
        grid.appendChild(msg);
      }
    });
  });
})();

// ===========================
// Scroll reveal
// ===========================
(function () {
  const opts = { threshold: 0.1, rootMargin: '0px 0px -60px 0px' };

  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      revealObs.unobserve(entry.target);
    });
  }, opts);
  document.querySelectorAll('.reveal, .reveal-group, .reveal-clip, .reveal-left, .reveal-right')
    .forEach(el => revealObs.observe(el));

  const eyebrowObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('line-visible');
      eyebrowObs.unobserve(entry.target);
    });
  }, opts);
  document.querySelectorAll('.section-eyebrow').forEach(el => eyebrowObs.observe(el));

  const titleObs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('underline-visible');
      titleObs.unobserve(entry.target);
    });
  }, opts);
  document.querySelectorAll('.section-title').forEach(el => titleObs.observe(el));
})();

// ===========================
// Nav highlight on scroll
// ===========================
(function () {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.global-nav a');
  if (!sections.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? 'var(--navy)' : '';
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => observer.observe(s));
})();
