(() => {
  const html = document.documentElement;
  const nav = document.querySelector('.nav');

  /* ---------- Theme ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  const isDark = () => {
    const t = html.getAttribute('data-theme');
    return t ? t === 'dark' : prefersDark.matches;
  };
  const syncTheme = () => {
    const dark = isDark();
    html.setAttribute('data-dark', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  };
  themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncTheme();
  });
  prefersDark.addEventListener?.('change', syncTheme);
  syncTheme();

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById('menu-toggle');
  const menu = document.getElementById('mobile-menu');
  const setMenu = open => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll('.nav-links a')];
  const navObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${e.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['top', 'projects', 'journey', 'contact'].forEach(id => {
    const el = document.getElementById(id);
    if (el) navObs.observe(el);
  });

  /* ---------- Career bar ---------- */
  // Months are 1-based. `end: null` means "now".
  const career = [
    { company: 'PT KK Indonesia', short: 'KK Indonesia', start: [2020, 1], end: [2022, 1], label: '2020 – 2022' },
    { company: 'PT Ramayana Lestari Sentosa', short: 'Ramayana', start: [2022, 1], end: [2023, 1], label: '2022 – 2023' },
    { company: 'PT Sinar Sukses Mandiri', short: 'Sinar Sukses Mandiri', start: [2023, 1], end: [2025, 5], label: '2023 – 2025' },
    { company: 'PT IDStar Cipta Teknologi', short: 'IDStar', start: [2025, 5], end: [2025, 12], label: 'May–Dec 2025' },
    { company: 'PT Alta Thomas Mandiri', short: 'Alta Thomas Mandiri', start: [2025, 12], end: null, label: 'Dec 2025 – now' },
  ];
  const now = new Date();
  const toMonths = ([y, m]) => y * 12 + (m - 1);
  const nowM = now.getFullYear() * 12 + now.getMonth() + 1;
  const firstM = toMonths(career[0].start);
  const totalM = nowM - firstM;

  const bar = document.getElementById('career-bar');
  career.forEach((c, i) => {
    const endM = c.end ? toMonths(c.end) : nowM;
    const len = Math.max(1, endM - toMonths(c.start));
    const li = document.createElement('li');
    li.style.setProperty('--len', len);
    li.style.setProperty('--start', `${((toMonths(c.start) - firstM) / totalM) * 100}%`);
    li.style.setProperty('--pct', `${(len / totalM) * 100}%`);
    li.style.setProperty('--i', i);
    if (!c.end) li.classList.add('current');
    li.title = `${c.company}, ${c.label}`;
    li.innerHTML = `<span class="seg-track" aria-hidden="true"></span><span class="seg-name"><span class="sr-only">${c.company}</span><span aria-hidden="true">${c.short}</span></span><span class="seg-time">${c.label}</span>`;
    bar.appendChild(li);
  });
  requestAnimationFrame(() => bar.classList.add('ready'));

  const years = Math.floor(totalM / 12);
  const months = totalM % 12;
  document.getElementById('career-total').textContent =
    `${years} years${months ? ` ${months} month${months > 1 ? 's' : ''}` : ''} in production`;

  /* ---------- Projects ---------- */
  const projects = [
    { title: 'System Admin for Product & Digital Marketing', desc: 'Admin system to manage products and digital marketing at PT KK Indonesia.', role: 'Fullstack Developer', tech: ['Laravel', 'PHP'], thumb: 'public/thumb-system-admin-digital-marketing.svg' },
    { title: 'System Services & Informations for Imigrasi Bogor', desc: 'Information and service application for Imigrasi Bogor Kelas I Non TPI.', role: 'Fullstack Developer', tech: ['Laravel', 'J-Query', 'PHP'], thumb: 'public/thumb-imigrasi-bogor.svg' },
    { title: 'E-Meterai Digital System', desc: 'E-Meterai integration system built with Laravel and Golang.', role: 'Fullstack Developer', tech: ['Laravel', 'J-Query', 'PHP'], thumb: 'public/thumb-e-meterai.svg' },
    { title: 'Ramayana Dashboard', desc: 'Reporting dashboard for Ramayana built with Angular and Golang.', role: 'Backend Developer', tech: ['Laravel', 'Angular.js', 'Golang'], thumb: 'public/thumb-ramayana-dashboard.svg' },
    { title: 'Ramayana E-Recruitment', desc: 'Internal e-recruitment system for Ramayana built with Laravel.', role: 'Fullstack Developer', tech: ['Laravel', 'PHP', 'Golang'], thumb: 'public/thumb-ramayana-e-recruitment.svg' },
    { title: 'ERP Beeloft', desc: 'Beeloft ERP migrated to Angular and Golang.', role: 'Fullstack Developer', tech: ['Angular.js', 'Golang'], thumb: 'public/thumb-erp-beeloft.svg' },
    { title: 'ERP Sinar Sukses Mandiri', desc: 'Internal ERP for Sinar Sukses Mandiri built with Vue.', role: 'Fullstack Developer', tech: ['Vue.js', 'Java Spring Boot'], thumb: 'public/thumb-erp-sinar-sukses-mandiri.svg' },
    { title: 'ERP DFEO Indico Telkomsel', desc: 'DFEO ERP for Telkomsel as part of INDICO.', role: 'Fullstack Developer', tech: ['React.js', 'Golang'], thumb: 'public/thumb-erp-dfeo-indico.svg' },
    { title: 'System Indiana Indico Telkomsel', desc: 'Indiana system application for Indico Telkomsel.', role: 'Fullstack Developer', tech: ['React.js', 'Golang'], thumb: 'public/thumb-system-indiana-indico.svg' },
    { title: 'Farm Recommendation System', desc: 'Recommendation system for agriculture (Mobile Farm).', role: 'Fullstack Developer', tech: ['React.js', 'Golang'], thumb: 'public/thumb-farm-recommendation.svg' },
    { title: 'Buyer Experience Mobile DFEO', desc: 'Buyer experience for DFEO mobile platform.', role: 'Fullstack Developer', tech: ['React.js', 'Golang'], thumb: 'public/thumb-buyer-experience-dfeo.svg' },
    { title: 'Budget Controller', desc: 'Budget controller system for Scuro Group.', role: 'Fullstack Developer', tech: ['PHP Native'], thumb: 'public/thumb-budget-controller.svg' },
    { title: 'Quotation Payment', desc: 'Payment history notes for quotations at Scuro Group.', role: 'Fullstack Developer', tech: ['PHP Native'], thumb: 'public/thumb-quotation-payment.svg' },
    { title: 'LLM + Messenger', desc: 'LLM + Messenger for Scuro Group.', role: 'Fullstack Developer', tech: ['React.js', 'Golang'], thumb: 'public/thumb-llm-messenger.svg' },
    { title: 'Budget Family', desc: 'Household budgeting app with monthly/yearly filters, income/expense tracking, and balance insights.', role: 'Fullstack Developer', tech: ['React.js', 'Golang'], thumb: 'public/thumb-budget-family.svg', live: 'https://budget.medgrup.my.id' },
    { title: 'Din Store', desc: 'Mobile-first e-commerce app for showcasing products, cart flow, and simplified ordering experience.', role: 'Fullstack Developer', tech: ['React.js', 'Golang'], thumb: 'public/thumb-din-store.svg', live: 'https://mobile.medgroup.my.id' },
    { title: 'Scuro Work — Attendance Mobile App', desc: 'Employee attendance mobile app for Scuro Group with check-in/check-out, location tracking, and shift management.', role: 'Fullstack Developer', tech: ['Flutter', 'Golang'], thumb: 'public/thumb-scuro-work-attendance.svg' },
  ].reverse(); // newest first

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  const list = document.getElementById('project-list');
  list.innerHTML = projects.map(p => `
    <li class="project" data-tech="${esc(p.tech.join('|'))}">
      <div class="project-thumb"><img src="${esc(p.thumb)}" alt="" loading="lazy" decoding="async" width="1200" height="675" /></div>
      <h3>${esc(p.title)}</h3>
      <p class="desc">${esc(p.desc)}</p>
      <div class="meta">
        <span class="role">As ${esc(p.role)}</span>
        ${p.tech.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
        ${p.live ? `<a class="live" href="${esc(p.live)}" target="_blank" rel="noopener noreferrer">Open live app</a>` : ''}
      </div>
    </li>`).join('');

  // Filter chips, ordered by how many projects use each tech
  const counts = {};
  projects.forEach(p => p.tech.forEach(t => { counts[t] = (counts[t] || 0) + 1; }));
  const techs = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));

  const filters = document.getElementById('filters');
  const countEl = document.getElementById('filter-count');
  const chip = (label, value, n) =>
    `<button type="button" class="chip" data-value="${esc(value)}" aria-pressed="false">${esc(label)}<span class="n">${n}</span></button>`;
  filters.innerHTML = chip('All', '', projects.length) + techs.map(t => chip(t, t, counts[t])).join('');

  const applyFilter = value => {
    filters.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.value === value)));
    let shown = 0;
    list.querySelectorAll('.project').forEach(card => {
      const match = !value || card.dataset.tech.split('|').includes(value);
      card.hidden = !match;
      if (match) shown++;
    });
    countEl.textContent = value
      ? `Showing ${shown} project${shown > 1 ? 's' : ''} built with ${value}`
      : `Showing all ${shown} projects, newest first`;
  };
  filters.addEventListener('click', e => {
    const btn = e.target.closest('.chip');
    if (btn) applyFilter(btn.dataset.value);
  });
  applyFilter('');

  /* ---------- Footer year ---------- */
  document.getElementById('year').textContent = now.getFullYear();
})();
