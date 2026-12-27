/* phone.js — kOS: the portfolio as a phone. Renders js/content.js into #phone.
   Every route (/, /work/, /work/<slug>/, /about/, /writing/, /uses/) loads the same shell;
   the URL decides which app is open. Non-route apps use a hash on / (e.g. /#messages). */
(function () {
  'use strict';
  const K = window.KOS;
  const P = K.person;
  const doc = document, root = doc.documentElement;
  const $ = (s, r = doc) => r.querySelector(s);
  const $$ = (s, r = doc) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const safe = (fn) => { try { return fn(); } catch (e) { return null; } };
  const local = { get: (k, d) => safe(() => localStorage.getItem(k)) ?? d, set: (k, v) => safe(() => localStorage.setItem(k, v)) };
  const sess = { get: (k, d) => safe(() => sessionStorage.getItem(k)) ?? d, set: (k, v) => safe(() => sessionStorage.setItem(k, v)) };
  const calm = () => root.classList.contains('calm') || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- icons */
  const I = {
    gallery: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9.5" r="1.8"/><path d="M3.5 17l5-5 4 4 2.5-2.5L20.5 19"/></svg>',
    person: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.8 4-5.6 7.5-5.6s6.3 1.8 7.5 5.6"/></svg>',
    wallet: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M6 6l9.5-2.5L17 6"/><circle cx="16.5" cy="14.5" r="1.2"/></svg>',
    notes: '<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/></svg>',
    terminal: '<svg viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M7 10l3 2.5L7 15M12.5 15.5h4.5"/></svg>',
    music: '<svg viewBox="0 0 24 24"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></svg>',
    folder: '<svg viewBox="0 0 24 24"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2.5h6.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/></svg>',
    sliders: '<svg viewBox="0 0 24 24"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="9" cy="17" r="2.2"/></svg>',
    chat: '<svg viewBox="0 0 24 24"><path d="M20 11.5c0 4-3.6 7-8 7-1.2 0-2.3-.2-3.3-.6L4 19.5l1.3-3.6C4.5 14.6 4 13.1 4 11.5c0-4 3.6-7 8-7s8 3 8 7z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
    github: '<svg viewBox="0 0 24 24" class="fill"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.2-1.2-3.2-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.2-4.3-1.1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.2-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.3.1 2.5.6.7 1 1.5 1 2.6 0 3.7-2.2 4.5-4.3 4.7.3.3.6.8.6 1.6v2.4c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" class="fill"><path d="M6.5 8.8v10.2H3.3V8.8zM4.9 3.5a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM9 8.8h3v1.4c.5-.9 1.7-1.7 3.4-1.7 3.3 0 3.9 2.1 3.9 4.9V19H16v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V19H9z"/></svg>',
    back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="fill"><path d="M7 4.5v15l13-7.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" class="fill"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>',
    next: '<svg viewBox="0 0 24 24" class="fill"><path d="M5 5v14l10-7zM16 5h3v14h-3z"/></svg>',
    prev: '<svg viewBox="0 0 24 24" class="fill"><path d="M19 5v14L9 12zM5 5h3v14H5z"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
    doc: '<svg viewBox="0 0 24 24"><path d="M6.5 3h7L19 8.5V19a2 2 0 0 1-2 2H6.5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M13 3v6h6"/></svg>',
    trash: '<svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M4 12l16-7.5-6 15.5-2.5-6.5z"/></svg>'
  };

  /* ----------------------------------------------------------------- apps */
  const APPS = {
    work:     { name: 'Projects', icon: 'gallery',  g: ['#ffb25b', '#ff3d7f'], path: '/work/',    title: 'Work' },
    about:    { name: 'Kaushal',  icon: 'person',   g: ['#8f7bff', '#4b6bff'], path: '/about/',   title: 'About' },
    career:   { name: 'Career',   icon: 'wallet',   g: ['#3a3f4b', '#0e1116'], hash: 'career',    title: 'Career' },
    notes:    { name: 'Notes',    icon: 'notes',    g: ['#ffe27a', '#ffb020'], path: '/writing/', title: 'Writing', ink: '#5a3d00' },
    terminal: { name: 'Terminal', icon: 'terminal', g: ['#2f3640', '#0b0d10'], hash: 'terminal',  title: 'Terminal', ink: '#7CFFB2' },
    tunes:    { name: 'Tunes',    icon: 'music',    g: ['#ff6a88', '#b833ff'], hash: 'tunes',     title: 'Tunes' },
    files:    { name: 'Files',    icon: 'folder',   g: ['#5cc8ff', '#2b6cff'], hash: 'files',     title: 'Files' },
    settings: { name: 'Settings', icon: 'sliders',  g: ['#b7bec7', '#646d78'], path: '/uses/',    title: 'Uses' },
    messages: { name: 'Messages', icon: 'chat',     g: ['#5ff09b', '#11b765'], hash: 'messages',  title: 'Messages', badge: 1 },
    mail:     { name: 'Mail',     icon: 'mail',     g: ['#70b5ff', '#1f6fff'], href: 'mailto:' + P.email },
    github:   { name: 'GitHub',   icon: 'github',   g: ['#454b55', '#14171b'], href: P.links.github },
    linkedin: { name: 'LinkedIn', icon: 'linkedin', g: ['#3d9bff', '#0a66c2'], href: P.links.linkedin },
    notfound: { name: 'Oops', hidden: true, title: 'Not found' }
  };
  const GRID = ['work', 'about', 'career', 'notes', 'terminal', 'tunes', 'files', 'settings'];
  const DOCK = ['messages', 'mail', 'github', 'linkedin'];

  const urlFor = (app, sub) => {
    if (!app) return '/';
    const a = APPS[app];
    if (a.path) return a.path + (sub ? sub + '/' : '');
    if (a.hash) return '/#' + a.hash;
    return location.pathname;
  };
  function parseUrl() {
    let p = location.pathname.replace(/index\.html$/, '');
    if (!p.endsWith('/')) p += '/';
    if (p === '/') {
      const h = location.hash.slice(1);
      return { app: Object.keys(APPS).find((k) => APPS[k].hash && APPS[k].hash === h) || null, sub: null };
    }
    const m = p.match(/^\/work\/([\w-]+)\/$/);
    if (m) return K.projects.some((x) => x.slug === m[1] && !x.noPage) ? { app: 'work', sub: m[1] } : { app: 'notfound', sub: null };
    const app = Object.keys(APPS).find((k) => APPS[k].path === p);
    return { app: app || 'notfound', sub: null };
  }

  /* ------------------------------------------------------------ helpers */
  const tile = (id, size) => {
    const a = APPS[id];
    return `<span class="tile${size ? ' tile--' + size : ''}" style="--g1:${a.g[0]};--g2:${a.g[1]};${a.ink ? '--ink:' + a.ink : ''}">${I[a.icon]}</span>`;
  };
  function iconHTML(id) {
    const a = APPS[id];
    const inner = `${tile(id)}${a.badge ? `<span class="badge" data-badge="${id}">${a.badge}</span>` : ''}<span class="icon__x" aria-hidden="true">×</span><span class="icon__label">${a.name}</span>`;
    return a.href
      ? `<a class="icon" href="${a.href}" ${a.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} data-icon="${id}" aria-label="${a.name}">${inner}</a>`
      : `<button class="icon" type="button" data-go="${id}" data-icon="${id}" aria-label="Open ${a.name}">${inner}</button>`;
  }
  const bar = (title, back, extra = '') => `
    <header class="appbar">
      <button class="appbar__back" type="button" ${back ? `data-go="${back[0]}"${back[1] ? ` data-sub="${back[1]}"` : ''}` : 'data-home'}>${I.back}<span>${esc(back ? back[2] : 'Home')}</span></button>
      <div class="appbar__title">${esc(title)}</div>
      <div class="appbar__extra">${extra}</div>
    </header>`;
  const fmtTime = (d, tz) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', ...(tz ? { timeZone: tz } : {}) });
  const istHour = () => Number(new Date().toLocaleString('en-GB', { hour: '2-digit', hour12: false, timeZone: P.tz }));
  function doing(h) {
    if (h < 7) return ['asleep', 'probably dreaming in tensors 💤'];
    if (h < 10) return ['booting up', 'coffee first, then stand-up ☕'];
    if (h < 13) return ['deep work', 'shipping something 🚀'];
    if (h < 14) return ['lunch', 'away from keyboard 🍛'];
    if (h < 19) return ['deep work', 'probably debugging a prompt 🐛'];
    if (h < 22) return ['tinkering', 'reading papers / side projects 📄'];
    return ['night owl', 'just one more experiment… 🌙'];
  }

  /* --------------------------------------------------------------- shell */
  const phone = $('#phone');
  const desk = $('#desk');
  desk.insertAdjacentHTML('afterbegin', `
    <aside class="side side--left" aria-label="Introduction">
      <p class="hand hand--lg">psst… you found<br>${esc(P.first)}'s phone.</p>
      <h1 class="side__name">${esc(P.name)}</h1>
      <p class="side__lede">${esc(P.role)} at ${esc(P.org)}. Builds LLM, RAG &amp; audio-ML systems that actually ship.</p>
      <p class="hand hand--sm">go on, snoop around.<br>he said it's fine.</p>
      <svg class="side__arrow" viewBox="0 0 160 80" aria-hidden="true"><path d="M6 20 C 50 70, 100 72, 148 44"/><path d="M134 36 L150 43 L138 56"/></svg>
    </aside>`);
  desk.insertAdjacentHTML('beforeend', `
    <aside class="side side--right" aria-label="Quick links">
      <p class="hand">in a hurry?</p>
      <ul class="quick">
        <li><a href="${P.resume}" download>Résumé <span>PDF ↓</span></a></li>
        <li><a href="mailto:${P.email}">Email <span>${esc(P.email)}</span></a></li>
        <li><a href="${P.links.linkedin}" target="_blank" rel="noopener">LinkedIn <span>/in/kaushal-shukla-ai ↗</span></a></li>
        <li><a href="${P.links.github}" target="_blank" rel="noopener">GitHub <span>@kaushvl ↗</span></a></li>
      </ul>
      <p class="hand hand--sm">psst: open Terminal &amp; type<br><code>sudo hire kaushal</code></p>
      <p class="keys"><kbd>Esc</kbd> home &nbsp;·&nbsp; <kbd>↑</kbd> unlock</p>
      <p class="fine">© <span data-year></span> ${esc(P.name)} · kOS 2.6<br>hand-built, no frameworks</p>
    </aside>`);
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  phone.innerHTML = `
    <div class="screen" id="screen">
      <div class="wallpaper" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="statusbar" aria-hidden="true">
        <span class="statusbar__time" data-clock></span>
        <span class="statusbar__cam" title="👀"></span>
        <span class="statusbar__right">
          <span class="signal"><i></i><i></i><i></i><i></i></span>
          <span class="net">kOS</span>
          <button class="battery" type="button" tabindex="-1" title="Caffeine level — tap to refill"><span class="battery__cup">☕</span><span data-batt>87%</span></button>
        </span>
      </div>

      <main class="home" id="home" aria-label="Home screen">
        <button class="widget widget--hero" type="button" data-go="about">
          <img src="${P.photo}" alt="" class="widget__avatar" width="64" height="64">
          <span class="widget__hi">Hi, I'm ${esc(P.first)} <span class="wave">👋</span></span>
          <span class="widget__role">${esc(P.role)} @ ${esc(P.org)}</span>
          <span class="widget__tag">LLMs · RAG · audio ML · shipping</span>
        </button>
        <div class="widgets">
          <button class="widget widget--clock" type="button" data-go="messages" aria-label="Kaushal's local time">
            <span class="widget__label">${esc(P.first)}'s time · IST</span>
            <span class="widget__big" data-ist></span>
            <span class="widget__status" data-doing></span>
          </button>
          <button class="widget widget--now" type="button" data-now aria-label="What Kaushal is doing now">
            <span class="widget__label">now <span class="dot-live"></span></span>
            <span class="widget__nowk" data-nowk></span>
            <span class="widget__nowv" data-nowv></span>
          </button>
        </div>
        <nav class="grid" aria-label="Apps">${GRID.map(iconHTML).join('')}</nav>
        <p class="home__hint">tip: long-press an icon 😉</p>
        <button class="jiggle-done" type="button">Done</button>
        <div class="home__spacer"></div>
        <div class="widget widget--music">
          <button type="button" class="mini__open" data-go="tunes" aria-label="Open Tunes"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="mini__t"><b data-mt></b><small data-ma></small></span></button>
          <button type="button" class="mini__play" data-mplay aria-label="Play"></button>
        </div>
        <button class="ask" type="button" data-go="messages"><span>✦</span> Ask ${esc(P.first)} anything…</button>
        <nav class="dock" aria-label="Dock">${DOCK.map(iconHTML).join('')}</nav>
      </main>

      <div class="apps" id="apps"></div>

      <section class="lock" id="lock" aria-label="Lock screen" hidden>
        <div class="lock__top">
          <div class="lock__date" data-date></div>
          <div class="lock__time" data-clock></div>
          <div class="lock__owner">${I.lock}<span>${esc(P.first)}'s phone · no passcode, he trusts you</span></div>
        </div>
        <div class="lock__notifs">
          ${notif('career', '#3a3f4b', 'Career', 'now', `New role unlocked 🎉 <b>AI Engineer</b> @ ${esc(P.org)}.`)}
          ${notif('messages', '#11b765', 'Messages', '2m ago', `<b>${esc(P.first)}:</b> hey, you found my phone 👀 come say hi`)}
          ${notif('work', '#ff3d7f', 'Projects', '1h ago', `${K.projects.length} projects inside. Enterprise RAG cut query latency ~50%.`)}
          ${notif('files', '#2b6cff', 'Files', 'yesterday', 'Kaushal_Resume.pdf is ready to download.')}
        </div>
        <div class="lock__bottom">
          <div class="lock__faceid" aria-live="polite"><span class="faceid"></span><span class="faceid__text"></span></div>
          <button class="lock__unlock" type="button"><span class="chev">⌃</span><span>swipe up or tap to unlock</span></button>
        </div>
      </section>

      <div class="banners" id="banners" aria-live="polite"></div>
      <button class="home-bar" type="button" aria-label="Go to home screen"><i></i></button>
    </div>`;

  function notif(app, color, from, when, html) {
    return `<button class="notif" type="button" data-unlock-go="${app}">
      <span class="notif__icon" style="background:${color}">${I[APPS[app].icon]}</span>
      <span class="notif__body"><span class="notif__head"><b>${esc(from)}</b><span>${esc(when)}</span></span><span class="notif__text">${html}</span></span>
    </button>`;
  }

  const screen = $('#screen'), home = $('#home'), appsLayer = $('#apps'), lock = $('#lock'), banners = $('#banners');

  /* ------------------------------------------------------- phone scaling */
  function fit() {
    const small = matchMedia('(max-width: 640px)').matches;
    const s = small ? 1 : Math.min(1, (innerHeight - 40) / 868);
    root.style.setProperty('--s', s.toFixed(4));
  }
  fit();
  addEventListener('resize', fit);
  const scale = () => screen.getBoundingClientRect().width / screen.offsetWidth || 1;

  /* --------------------------------------------------------------- clock */
  let nowIdx = 0;
  function tick() {
    const d = new Date();
    $$('[data-clock]').forEach((el) => { el.textContent = fmtTime(d); });
    $$('[data-date]').forEach((el) => { el.textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }); });
    const ist = $('[data-ist]');
    if (ist) ist.textContent = fmtTime(d, P.tz);
    const dd = $('[data-doing]');
    if (dd) { const [a, b] = doing(istHour()); dd.innerHTML = `<b>${a}</b> — ${b}`; }
  }
  function showNow(i) {
    nowIdx = (i + K.now.length) % K.now.length;
    const w = $('[data-now]');
    w.classList.remove('is-swap'); void w.offsetWidth; w.classList.add('is-swap');
    $('[data-nowk]').textContent = K.now[nowIdx].k;
    $('[data-nowv]').textContent = K.now[nowIdx].v;
  }
  tick(); showNow(0);
  setInterval(tick, 10000);
  let nowTimer = setInterval(() => showNow(nowIdx + 1), 5000);
  $('[data-now]').addEventListener('click', () => { clearInterval(nowTimer); showNow(nowIdx + 1); nowTimer = setInterval(() => showNow(nowIdx + 1), 5000); });

  /* ------------------------------------------------------------- banners */
  function banner(app, title, html, action, ms = 5200) {
    const el = doc.createElement('button');
    el.type = 'button';
    el.className = 'banner';
    const a = APPS[app] || APPS.messages;
    el.innerHTML = `<span class="notif__icon" style="background:linear-gradient(135deg,${a.g[0]},${a.g[1]})">${I[a.icon]}</span>
      <span class="notif__body"><span class="notif__head"><b>${esc(title)}</b><span>now</span></span><span class="notif__text">${html}</span></span>`;
    const kill = () => { el.classList.remove('is-in'); setTimeout(() => el.remove(), 400); };
    el.addEventListener('click', () => { kill(); if (action) action(); });
    banners.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-in')));
    setTimeout(kill, ms);
  }

  /* ------------------------------------------------- battery = caffeine */
  let batt = Number(sess.get('kos-batt', 87));
  const drawBatt = () => {
    $('[data-batt]').textContent = batt + '%';
    $('.battery').classList.toggle('is-low', batt <= 20);
  };
  drawBatt();
  setInterval(() => {
    if (batt <= 5) return;
    batt -= 1; sess.set('kos-batt', batt); drawBatt();
    if (batt === 20) banner('messages', 'Low caffeine', `${esc(P.first)} is at 20% ☕. Tap the battery to refill.`, refill);
  }, 20000);
  function refill() {
    batt = 100; sess.set('kos-batt', batt); drawBatt();
    $('.battery').classList.add('is-refill'); setTimeout(() => $('.battery').classList.remove('is-refill'), 900);
    banner('messages', 'Caffeine', '☕ Refilled to 100%. Productivity restored.', null, 3000);
  }
  $('.battery').addEventListener('click', refill);

  /* ---------------------------------------------------------------- lock */
  const FACES = ['future colleague', 'curious human', 'definitely not a bot', 'person with great taste', 'recruiter (probably) 👀'];
  let locked = false;
  function showLock() {
    locked = true;
    lock.hidden = false;
    screen.classList.add('is-locked');
    syncInert();
    $('.lock__unlock').focus({ preventScroll: true });
  }
  async function unlock(then) {
    if (!locked || lock.classList.contains('is-unlocking')) return;
    lock.classList.add('is-unlocking');
    const t = $('.faceid__text', lock);
    t.textContent = 'scanning face…';
    lock.classList.add('is-scanning');
    await wait(calm() ? 150 : 750);
    t.textContent = '✓ recognised: ' + FACES[Math.floor(Math.random() * FACES.length)];
    lock.classList.add('is-ok');
    await wait(calm() ? 150 : 650);
    lock.classList.add('is-gone');
    screen.classList.remove('is-locked');
    locked = false;
    sess.set('kos-unlocked', '1');
    syncInert();
    if (!then) $('.grid .icon', home).focus({ preventScroll: true });
    home.classList.add('is-arrive');
    setTimeout(() => { lock.hidden = true; lock.className = 'lock'; lock.style.transform = ''; home.classList.remove('is-arrive'); }, 600);
    if (then) then();
    scheduleBanners();
  }
  $('.lock__unlock').addEventListener('click', () => unlock());
  $$('[data-unlock-go]', lock).forEach((n) => n.addEventListener('click', () => {
    const app = n.dataset.unlockGo;
    unlock(() => setTimeout(() => go(app), 350));
  }));
  // swipe up anywhere on the lock screen
  (function swipe() {
    let y0 = null, dy = 0;
    lock.addEventListener('pointerdown', (e) => { if (e.target.closest('.notif')) return; y0 = e.clientY; dy = 0; lock.style.transition = 'none'; });
    addEventListener('pointermove', (e) => {
      if (y0 === null) return;
      dy = Math.min(0, (e.clientY - y0) / scale());
      lock.style.transform = `translateY(${dy * 0.6}px)`;
    });
    addEventListener('pointerup', () => {
      if (y0 === null) return;
      y0 = null; lock.style.transition = ''; lock.style.transform = '';
      if (dy < -70) unlock();
    });
  })();

  /* --------------------------------------------------- open/close apps */
  let current = { app: null, sub: null, el: null };
  const IMPL = {};

  function go(app, sub, originEl) {
    if (app && APPS[app].href) { window.open(APPS[app].href, APPS[app].href.startsWith('http') ? '_blank' : '_self'); return; }
    const url = urlFor(app, sub || null);
    if (url !== location.pathname + location.hash) history.pushState(null, '', url);
    show(app, sub || null, originEl);
  }

  function show(app, sub, originEl) {
    if (locked && app) { lock.hidden = true; screen.classList.remove('is-locked'); locked = false; sess.set('kos-unlocked', '1'); syncInert(); scheduleBanners(); }
    const proj = app === 'work' && sub && K.projects.find((x) => x.slug === sub);
    doc.title = proj ? `${proj.title} — ${P.name}` : app ? `${APPS[app].title} — ${P.name}` : `${P.name} — ${P.role}, based in India`;
    if (!app) { closeApp(); return; }
    if (current.app === app && current.el) {
      current.sub = sub;
      IMPL[app](current.el, sub, false);
      return;
    }
    if (current.el) closeApp(true);
    openApp(app, sub, originEl);
  }

  function syncInert() { home.inert = locked || !!current.el; }
  function openApp(app, sub, originEl) {
    stopJiggle();
    const el = doc.createElement('section');
    el.className = `app app--${app}`;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', APPS[app].name);
    el.tabIndex = -1;
    let ox = '50%', oy = '60%';
    if (originEl) {
      const s = screen.getBoundingClientRect(), r = originEl.getBoundingClientRect(), k = scale();
      ox = ((r.left + r.width / 2 - s.left) / k) + 'px';
      oy = ((r.top + r.height / 2 - s.top) / k) + 'px';
    }
    el.style.transformOrigin = `${ox} ${oy}`;
    appsLayer.appendChild(el);
    current = { app, sub, el, origin: originEl };
    IMPL[app](el, sub, true);
    screen.dataset.app = app;
    home.classList.add('is-behind');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-open')));
    el.focus({ preventScroll: true });
    if (APPS[app].badge) { const b = $(`[data-badge="${app}"]`); if (b) b.remove(); APPS[app].badge = 0; }
    syncInert();
  }

  function closeApp(instant) {
    const { el, origin } = current;
    current = { app: null, sub: null, el: null };
    delete screen.dataset.app;
    home.classList.remove('is-behind');
    syncInert();
    if (!el) return;
    if (el._cleanup) el._cleanup();
    if (!instant && origin && origin.isConnected) origin.closest('.icon, .widget')?.focus({ preventScroll: true });
    if (instant || calm()) { el.remove(); return; }
    el.classList.remove('is-open');
    el.classList.add('is-closing');
    setTimeout(() => el.remove(), 420);
  }

  window.addEventListener('popstate', () => { const r = parseUrl(); show(r.app, r.sub); });

  /* ------------------------------------------------- global interaction */
  let suppressClick = false;
  screen.addEventListener('click', (e) => {
    if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopPropagation(); return; }
    const jig = home.classList.contains('jiggle');
    if (jig && e.target.closest('.home .icon')) {
      e.preventDefault();
      if (e.target.closest('.icon__x')) banner('settings', 'kOS', 'Can\'t delete this app — it\'s load-bearing. 🏗️', null, 3200);
      return;
    }
    if (jig && !e.target.closest('.jiggle-done')) return;
    const t = e.target.closest('[data-go], [data-home]');
    if (!t) return;
    e.preventDefault();
    if (t.hasAttribute('data-home')) { go(null); return; }
    go(t.dataset.go, t.dataset.sub, t.closest('.icon')?.querySelector('.tile') || t.closest('.widget') || null);
  });
  $('.home-bar').addEventListener('click', goHomeOrBack);
  function goHomeOrBack() {
    if (locked) { unlock(); return; }
    if (home.classList.contains('jiggle')) { stopJiggle(); return; }
    go(null);
  }
  doc.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) { if (e.key === 'Escape') e.target.blur(); return; }
    const onControl = e.target.closest('a, button, input, [tabindex]') && !lock.contains(e.target);
    if (locked && !onControl && (e.key === 'ArrowUp' || (['Enter', ' '].includes(e.key) && !e.target.closest('button')))) { e.preventDefault(); unlock(); return; }
    if (e.key === 'Escape') {
      const back = current.el && $('.appbar__back:not([data-home])', current.el);
      if (back) back.click(); else goHomeOrBack();
    }
  });

  // long-press → jiggle mode
  (function jiggle() {
    let timer = null, x0 = 0, y0 = 0;
    home.addEventListener('pointerdown', (e) => {
      if (!e.target.closest('.icon')) return;
      x0 = e.clientX; y0 = e.clientY;
      timer = setTimeout(() => {
        timer = null;
        if (!home.classList.contains('jiggle')) { home.classList.add('jiggle'); suppressClick = true; if (navigator.vibrate) navigator.vibrate(15); }
      }, 550);
    });
    const cancel = (e) => { if (timer && (!e || e.type !== 'pointermove' || Math.hypot(e.clientX - x0, e.clientY - y0) > 8)) { clearTimeout(timer); timer = null; } };
    home.addEventListener('pointermove', cancel);
    home.addEventListener('pointerup', () => cancel());
    const release = () => { if (suppressClick) setTimeout(() => { suppressClick = false; }, 80); };
    addEventListener('pointerup', release);
    addEventListener('pointercancel', release);
    home.addEventListener('pointerleave', () => cancel());
    home.addEventListener('contextmenu', (e) => { if (e.target.closest('.icon')) e.preventDefault(); });
    $('.jiggle-done').addEventListener('click', stopJiggle);
  })();
  function stopJiggle() { home.classList.remove('jiggle'); }

  let bannersScheduled = false;
  function scheduleBanners() {
    if (bannersScheduled || sess.get('kos-banners')) return;
    bannersScheduled = true;
    sess.set('kos-banners', '1');
    setTimeout(() => banner('linkedin', 'LinkedIn', 'Someone is viewing Kaushal\'s profile. Oh wait — it\'s you 👀', () => window.open(P.links.linkedin, '_blank')), 7000);
    setTimeout(() => banner('messages', P.first, 'hey! got a question? I reply fast (well, my phone does).', () => go('messages')), 24000);
  }

  /* ================================================================ APPS */

  /* ---------- Projects (gallery) ---------- */
  let workFilter = 'all';
  IMPL.work = (el, sub) => {
    if (sub) {
      const i = K.projects.findIndex((p) => p.slug === sub);
      const p = K.projects[i];
      if (!p) { IMPL.notfound(el); return; }
      const pages = K.projects.filter((x) => !x.noPage);
      const pi = pages.indexOf(p);
      const prev = pages[pi - 1], next = pages[pi + 1];
      el.innerHTML = `${bar('', ['work', null, 'Projects'])}
        <div class="app__body view-in">
          <div class="cover cover--xl" style="--c1:${p.colors[0]};--c2:${p.colors[1]}"><span>${p.glyph}</span><em>${p.year}</em></div>
          <article class="case">
            <p class="kicker">case study · ${esc(p.year)} · ${esc(p.status)}</p>
            <h1>${esc(p.title)}</h1>
            <p class="lede">${esc(p.lede)}</p>
            <dl class="meta"><div><dt>Role</dt><dd>${esc(p.role)}</dd></div><div><dt>Status</dt><dd>${esc(p.status)}</dd></div></dl>
            <div class="pills">${p.stack.map((s) => `<span>${esc(s)}</span>`).join('')}</div>
            ${p.outcomes.length ? `<div class="stats">${p.outcomes.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
            <div class="prose">${p.body}</div>
            ${p.quote ? `<blockquote>${esc(p.quote)}</blockquote>` : ''}
            ${p.repo ? `<a class="btn" href="${p.repo}" target="_blank" rel="noopener">${I.github} View code on GitHub</a>` : ''}
          </article>
          <nav class="pager">
            ${prev ? `<button type="button" data-go="work" data-sub="${prev.slug}"><small>← previous</small>${esc(prev.title)}</button>` : '<span></span>'}
            ${next ? `<button type="button" data-go="work" data-sub="${next.slug}"><small>next →</small>${esc(next.title)}</button>` : '<span></span>'}
          </nav>
        </div>`;
      return;
    }
    const TAGS = { all: 'All', llm: 'LLM', rag: 'RAG', audio: 'Audio', ml: 'ML', backend: 'Backend', automation: 'Automation' };
    const tags = Object.keys(TAGS);
    const list = K.projects.filter((p) => workFilter === 'all' || p.tags.includes(workFilter));
    el.innerHTML = `${bar('Projects')}
      <div class="app__body">
        <h1 class="big-title">Projects <small>${K.projects.length} items</small></h1>
        <div class="chips" role="toolbar" aria-label="Filter projects">${tags.map((t) => `<button type="button" data-filter="${t}" aria-pressed="${t === workFilter}">${TAGS[t]}</button>`).join('')}</div>
        <div class="gallery">
          ${list.map((p) => `
            <button type="button" class="shot" ${p.noPage ? `data-peek="${p.slug}"` : `data-go="work" data-sub="${p.slug}"`}>
              <span class="cover" style="--c1:${p.colors[0]};--c2:${p.colors[1]}"><span>${p.glyph}</span><em>${p.year}</em></span>
              <span class="shot__title">${esc(p.title)}</span>
              <span class="shot__desc">${esc(p.short)}</span>
            </button>`).join('')}
        </div>
        <p class="footnote">Pulled from production, not screenshots.</p>
      </div>`;
    if (!el._bound) {
      el._bound = true;
      el.addEventListener('click', (e) => {
        const f = e.target.closest('[data-filter]');
        if (f) { workFilter = f.dataset.filter; const st = $('.app__body', el).scrollTop; IMPL.work(el, null); $('.app__body', el).scrollTop = st; return; }
        const pk = e.target.closest('[data-peek]');
        if (pk) sheet(el, K.projects.find((p) => p.slug === pk.dataset.peek));
      });
    }
  };
  function sheet(el, p) {
    const s = doc.createElement('div');
    s.className = 'sheet';
    s.innerHTML = `<div class="sheet__panel" role="dialog" aria-label="${esc(p.title)}">
      <span class="sheet__grab"></span>
      <div class="cover" style="--c1:${p.colors[0]};--c2:${p.colors[1]}"><span>${p.glyph}</span><em>${p.year}</em></div>
      <h2>${esc(p.title)}</h2>
      <p class="kicker">${esc(p.role)} · ${esc(p.year)}</p>
      <p>${esc(p.lede)}</p>
      <div class="pills">${p.stack.map((x) => `<span>${esc(x)}</span>`).join('')}</div>
      ${p.outcomes.length ? `<div class="stats">${p.outcomes.map(([n, l]) => `<div><b>${esc(n)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}
      <p class="footnote">Full case study coming soon.</p>
      <button class="btn btn--ghost" type="button" data-close>Close</button>
    </div>`;
    const close = () => { s.classList.remove('is-in'); setTimeout(() => s.remove(), 350); };
    s.addEventListener('click', (e) => { if (e.target === s || e.target.closest('[data-close]')) close(); });
    el.appendChild(s);
    requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('is-in')));
    $('[data-close]', s).focus({ preventScroll: true });
  }

  /* ---------- Kaushal (contact card) ---------- */
  IMPL.about = (el) => {
    el.innerHTML = `${bar('Contact')}
      <div class="app__body">
        <div class="contact">
          <img class="contact__photo" src="${P.photo}" alt="Portrait of ${esc(P.name)}" width="120" height="120">
          <h1>${esc(P.name)}</h1>
          <p class="contact__role">${esc(P.role)} · ${esc(P.org)}</p>
          <div class="contact__actions">
            <button type="button" data-go="messages">${I.chat}<span>message</span></button>
            <a href="mailto:${P.email}">${I.mail}<span>mail</span></a>
            <a href="${P.resume}" download>${I.doc}<span>résumé</span></a>
            <a href="${P.links.linkedin}" target="_blank" rel="noopener">${I.linkedin}<span>linkedin</span></a>
          </div>
        </div>
        <div class="group">
          <div class="row"><small>email</small><a href="mailto:${P.email}">${esc(P.email)}</a></div>
          <div class="row"><small>location</small><span>${esc(P.location)}</span></div>
          <div class="row"><small>currently</small><span>${esc(P.role)} @ ${esc(P.org)}</span></div>
          <div class="row"><small>experience</small><span>2+ years of production GenAI</span></div>
          <div class="row"><small>phone</small><span class="muted">ask nicely 😄</span></div>
        </div>
        <h2 class="group-title">notes</h2>
        <div class="group prose prose--card">${K.bio.map((b) => `<p>${b}</p>`).join('')}</div>
        <h2 class="group-title">how I work</h2>
        <div class="group">${K.values.map(([a, b]) => `<div class="row row--stack"><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>
        <h2 class="group-title">stack I actually reach for</h2>
        <div class="group stack">${K.stack.map(([g, xs]) => `<div><small>${esc(g)}</small><div class="pills">${xs.map((x) => `<span>${esc(x)}</span>`).join('')}</div></div>`).join('')}</div>
        <div class="group">
          <button type="button" class="row row--link" data-go="career">${tile('career', 'sm')}<span>Career history</span>${I.chevron}</button>
          <button type="button" class="row row--link" data-go="work">${tile('work', 'sm')}<span>Projects</span>${I.chevron}</button>
        </div>
        <h2 class="group-title">also on</h2>
        <div class="group">
          <a class="row row--link" href="${P.links.github}" target="_blank" rel="noopener"><span>GitHub</span><small>@kaushvl ↗</small></a>
          <a class="row row--link" href="${P.links.linkedin}" target="_blank" rel="noopener"><span>LinkedIn</span><small>/in/kaushal-shukla-ai ↗</small></a>
          <a class="row row--link" href="${P.links.leetcode}" target="_blank" rel="noopener"><span>LeetCode</span><small>530-ish solved ↗</small></a>
          <a class="row row--link" href="${P.links.x}" target="_blank" rel="noopener"><span>X</span><small>@kaushvl ↗</small></a>
        </div>
      </div>`;
  };

  /* ---------- Career (wallet) ---------- */
  let walletSel = null;
  IMPL.career = (el, sub, first) => {
    if (first) walletSel = null;
    const card = (j, i) => `
      <button type="button" class="card${walletSel === i ? ' is-sel' : ''}" data-card="${i}" style="--c1:${j.colors[0]};--c2:${j.colors[1]};--i:${i}">
        <span class="card__top"><b>${esc(j.org)}</b><span class="card__chip"></span></span>
        <span class="card__num">••••  ••••  ••••  ${j.short === 'NOW' ? '2026' : j.short.replace('/', '')}</span>
        <span class="card__bottom"><span><small>role</small>${esc(j.role)}</span><span><small>valid thru</small>${esc(j.short)}</span></span>
      </button>`;
    if (walletSel === null) {
      el.innerHTML = `${bar('Career')}
        <div class="app__body">
          <h1 class="big-title">Wallet <small>${K.jobs.length} cards · 2+ yrs</small></h1>
          <div class="wallet">${K.jobs.map(card).join('')}</div>
          <a class="card card--add" href="mailto:${P.email}?subject=Let's%20build%20something">+ add a collaboration</a>
          <p class="footnote">Tap a card to see its transactions — measured in impact, not rupees.</p>
        </div>`;
    } else {
      const j = K.jobs[walletSel];
      el.innerHTML = `${bar(j.org, ['career', null, 'Wallet'])}
        <div class="app__body view-in">
          <div class="wallet wallet--one">${card(j, walletSel)}</div>
          <div class="group">
            <div class="row"><small>role</small><span>${esc(j.role)}</span></div>
            <div class="row"><small>period</small><span>${esc(j.when)}</span></div>
            <div class="row"><small>where</small><span>${esc(j.place)}</span></div>
          </div>
          <p class="summary">${esc(j.summary)}</p>
          <h2 class="group-title">recent impact</h2>
          <div class="group tx">${j.tx.map(([t, d, a]) => `<div class="row"><span><b>${esc(t)}</b><small>${esc(d)}</small></span><em class="${/^[−-]/.test(a) ? 'down' : /^\+|↑/.test(a) ? 'up' : ''}">${esc(a)}</em></div>`).join('')}</div>
        </div>`;
      $('.appbar__back', el).removeAttribute('data-go');
      $('.appbar__back', el).dataset.wallet = '';
    }
    if (!el._bound) {
      el._bound = true;
      el.addEventListener('click', (e) => {
        const c = e.target.closest('[data-card]');
        if (c && walletSel === null) { walletSel = Number(c.dataset.card); IMPL.career(el); return; }
        if (e.target.closest('[data-wallet]')) { e.stopPropagation(); walletSel = null; IMPL.career(el); }
      });
    }
  };

  /* ---------- Notes (writing) ---------- */
  let noteSel = null;
  IMPL.notes = (el, sub, first) => {
    if (first) noteSel = null;
    const notes = [
      { pin: true, title: 'How I work', when: 'pinned', preview: K.values[0][0] + ' ' + K.values[0][1], body: `<ul>${K.values.map(([a, b]) => `<li><strong>${esc(a)}</strong> ${esc(b)}</li>`).join('')}</ul>` },
      { pin: true, title: 'Now', when: 'pinned', preview: K.now[0].v, body: `<ul>${K.now.map((n) => `<li><strong>${esc(n.k)}:</strong> ${esc(n.v)}</li>`).join('')}</ul>` },
      ...K.posts.map((p) => ({ title: p.title, when: `draft · ${p.year}`, preview: `${p.read} read · coming soon`, draft: p }))
    ];
    if (noteSel === null) {
      el.innerHTML = `${bar('Notes')}
        <div class="app__body">
          <h1 class="big-title">Writing <small>notes from the middle of shipping</small></h1>
          <p class="summary">Occasional posts on RAG, evaluation, inference, and the parts of building AI nobody puts on a landing page. The drafts are real; the publish dates aren't.</p>
          <div class="group notes">${notes.map((n, i) => `<button type="button" class="note-row" data-note="${i}"><b>${n.pin ? '📌 ' : ''}${esc(n.title)}</b><span><em>${esc(n.when)}</em> ${esc(n.preview)}</span></button>`).join('')}</div>
          <p class="footnote">Posts will appear here as they ship. Meanwhile: <a href="${P.links.x}" target="_blank" rel="noopener">@kaushvl on X</a>.</p>
        </div>`;
    } else {
      const n = notes[noteSel];
      el.innerHTML = `${bar('', ['notes', null, 'Notes'])}
        <div class="app__body view-in paper">
          <p class="kicker">${esc(n.when)}</p>
          <h1>${esc(n.title)}</h1>
          ${n.draft
            ? `<div class="prose"><p>This one's still a draft — roughly a ${esc(n.draft.read)} read once it's done.</p><p class="muted">The title is real. The publish date isn't. If you want it sooner, <a href="mailto:${P.email}?subject=${encodeURIComponent('Please publish: ' + n.title)}">nudge me by email</a> — peer pressure works.</p></div>`
            : `<div class="prose">${n.body}</div>`}
        </div>`;
      $('.appbar__back', el).removeAttribute('data-go');
      $('.appbar__back', el).dataset.notesBack = '';
    }
    if (!el._bound) {
      el._bound = true;
      el.addEventListener('click', (e) => {
        const r = e.target.closest('[data-note]');
        if (r) { noteSel = Number(r.dataset.note); IMPL.notes(el); return; }
        if (e.target.closest('[data-notes-back]')) { e.stopPropagation(); noteSel = null; IMPL.notes(el); }
      });
    }
  };

  /* ---------- Settings (uses) ---------- */
  IMPL.settings = (el) => {
    const dark = root.dataset.theme === 'dark';
    const tog = (id, on, label, sub) => `<label class="row row--toggle"><span>${label}${sub ? `<small>${sub}</small>` : ''}</span><input type="checkbox" role="switch" data-tog="${id}" ${on ? 'checked' : ''}><i class="switch"></i></label>`;
    el.innerHTML = `${bar('Settings')}
      <div class="app__body">
        <h1 class="big-title">Settings <small>what I actually use, every day</small></h1>
        <button type="button" class="group profile" data-go="about">
          <img src="${P.photo}" alt="" width="56" height="56">
          <span><b>${esc(P.name)}</b><small>kOS account · ${esc(P.role)}</small></span>${I.chevron}
        </button>
        <div class="group">
          ${tog('dark', dark, 'Dark mode')}
          ${tog('calm', root.classList.contains('calm'), 'Reduce motion')}
          ${tog('vim', true, 'Vim mode', 'non-negotiable')}
          ${tog('dnd', false, 'Do not disturb', 'he still answers email')}
        </div>
        ${K.uses.map(([g, rows]) => `
          <h2 class="group-title">${esc(g)}</h2>
          <div class="group">${rows.map(([k, v]) => `<div class="row"><span>${esc(k)}</span><small class="right">${esc(v)}</small></div>`).join('')}</div>`).join('')}
        <h2 class="group-title">about this phone</h2>
        <div class="group">
          <div class="row"><span>Software</span><small class="right">kOS 2.6</small></div>
          <div class="row"><span>Owner</span><small class="right">${esc(P.name)}</small></div>
          <div class="row"><span>Storage</span><small class="right">92% model weights, 8% memes</small></div>
          <div class="row"><span>Built with</span><small class="right">HTML, CSS, vanilla JS. No frameworks.</small></div>
          <div class="row"><span>Warranty</span><small class="right">void if you ask it to center a div</small></div>
        </div>
      </div>`;
    if (el._bound) return;
    el._bound = true;
    el.addEventListener('change', (e) => {
      const t = e.target.closest('[data-tog]');
      if (!t) return;
      const id = t.dataset.tog;
      if (id === 'dark') { const v = t.checked ? 'dark' : 'light'; root.dataset.theme = v; local.set('ks-theme', v); }
      if (id === 'calm') { root.classList.toggle('calm', t.checked); local.set('ks-calm', t.checked ? '1' : ''); }
      if (id === 'vim') { setTimeout(() => { t.checked = true; }, 350); banner('terminal', 'vim', ':q! — nice try. Vim mode is permanent.', null, 3000); }
      if (id === 'dnd' && t.checked) banner('settings', 'Do not disturb', 'On. Notifications silenced. (His email still works.)', null, 3000);
    });
  };

  /* ---------- Messages ---------- */
  const chatLog = [];          // persists while the page is open
  let chatAsked = new Set(), jokeIdx = Math.floor(Math.random() * K.jokes.length), typing = false, chatUI = null;
  IMPL.messages = (el) => {
    el.innerHTML = `
      <header class="appbar appbar--chat">
        <button class="appbar__back" type="button" data-home>${I.back}<span>Home</span></button>
        <div class="chat-head"><img src="${P.photo}" alt="" width="34" height="34"><b>${esc(P.first)}</b><small>usually replies instantly</small></div>
        <div class="appbar__extra"></div>
      </header>
      <div class="app__body thread" aria-live="polite"></div>
      <div class="composer">
        <div class="replies"></div>
      </div>`;
    const thread = $('.thread', el), replies = $('.replies', el);
    const renderMsg = (m) => {
      const d = doc.createElement('div');
      d.className = 'msg msg--' + m.who;
      if (typeof m.body === 'string') d.innerHTML = `<span class="bubble">${esc(m.body)}</span>`;
      else {
        const c = m.body;
        const inner = `<span class="linkcard__t">${esc(c.label)}</span><span class="linkcard__m">${esc(c.meta || '')}</span>`;
        d.innerHTML = c.go
          ? `<button type="button" class="bubble linkcard" data-go="${c.go}"${c.sub ? ` data-sub="${c.sub}"` : ''}>${inner}</button>`
          : `<a class="bubble linkcard" href="${c.href}"${c.download ? ' download' : ''}${c.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${inner}</a>`;
      }
      thread.appendChild(d);
      thread.scrollTop = thread.scrollHeight;
    };
    const drawReplies = () => {
      replies.innerHTML = K.chat.map((c, i) => (chatAsked.has(i) && !c.repeat) ? '' : `<button type="button" data-q="${i}" ${typing ? 'disabled' : ''}>${esc(c.q)}</button>`).join('');
    };
    const say = async (lines) => {
      typing = true; chatUI.drawReplies();
      for (const body of lines) {
        const ui = chatUI;
        const dots = doc.createElement('div');
        dots.className = 'msg msg--them';
        dots.innerHTML = '<span class="bubble typing"><i></i><i></i><i></i></span>';
        ui.thread.appendChild(dots); ui.thread.scrollTop = ui.thread.scrollHeight;
        await wait(calm() ? 120 : 450 + Math.min(900, (typeof body === 'string' ? body.length : 30) * 14));
        dots.remove();
        const m = { who: 'them', body }; chatLog.push(m);
        if (chatUI.el.isConnected) chatUI.renderMsg(m);
      }
      typing = false;
      if (chatUI.el.isConnected) chatUI.drawReplies();
    };
    chatUI = { el, thread, renderMsg, drawReplies };
    chatLog.forEach(renderMsg);
    drawReplies();
    if (!chatLog.length && !typing) say(['hey 👋', 'you found my phone. it\'s fine — everything on it is public.', 'ask me something:']);
    replies.addEventListener('click', (e) => {
      const b = e.target.closest('[data-q]');
      if (!b || typing) return;
      const i = Number(b.dataset.q), c = K.chat[i];
      chatAsked.add(i);
      const m = { who: 'me', body: c.q }; chatLog.push(m); renderMsg(m);
      const answer = c.joke ? [K.jokes[jokeIdx++ % K.jokes.length], ['😄', '🥁 ba-dum-tss', 'I\'ll see myself out.'][Math.floor(Math.random() * 3)]] : c.a;
      say(answer);
    });
  };

  /* ---------- Terminal ---------- */
  const termLog = [];
  IMPL.terminal = (el) => {
    el.innerHTML = `${bar('kaushal@kos: ~')}
      <div class="app__body term" role="log">
        <div class="term__out"></div>
        <form class="term__line"><span class="term__ps">kaushal@kos:~$</span><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal input"></form>
      </div>`;
    const out = $('.term__out', el), input = $('input', el), body = $('.term', el);
    const hist = []; let hi = 0;
    const print = (html, cls = '') => { termLog.push([html, cls]); const d = doc.createElement('div'); d.className = 'term__row ' + cls; d.innerHTML = html; out.appendChild(d); body.scrollTop = body.scrollHeight; };
    const cmds = {
      help: () => print(['whoami', 'about', 'now', 'projects', 'open &lt;app&gt;', 'stack', 'contact', 'resume', 'joke', 'clear', 'exit'].map((c) => `<span class="k">${c}</span>`).join('  ')),
      whoami: () => print(`${esc(P.name.toLowerCase())} — ${esc(P.role.toLowerCase())} @ ${esc(P.org.toLowerCase())} · ${esc(P.location.toLowerCase())}`),
      about: () => print(esc(K.tagline)),
      now: () => K.now.forEach((n) => print(`<span class="k">${n.k.padEnd(10, ' ')}</span>${esc(n.v)}`)),
      ls: () => print('projects/  notes/  resume.pdf  secrets/  <span class="dim">.vimrc</span>'),
      projects: () => K.projects.forEach((p) => print(`<span class="k">${p.year}</span>  ${esc(p.title)}`)),
      stack: () => K.stack.forEach(([g, xs]) => print(`<span class="k">${g.padEnd(10, ' ')}</span>${esc(xs.join(', '))}`)),
      contact: () => print(`<a href="mailto:${P.email}">${P.email}</a> · <a href="${P.links.linkedin}" target="_blank" rel="noopener">linkedin</a> · <a href="${P.links.github}" target="_blank" rel="noopener">github</a>`),
      resume: () => { print('opening résumé…'); window.open(P.resume, '_blank'); },
      joke: () => print(esc(K.jokes[Math.floor(Math.random() * K.jokes.length)])),
      clear: () => { out.innerHTML = ''; termLog.length = 0; },
      exit: () => go(null),
      open: (a) => {
        const id = Object.keys(APPS).find((k) => k === a || APPS[k].name.toLowerCase() === a);
        if (!id || APPS[id].hidden) return print(`open: no such app: ${esc(a || '')}. try: ${GRID.join(', ')}`, 'err');
        go(id);
      },
      sudo: (rest) => {
        if (/hire\s+kaushal/.test(rest)) { print('[sudo] password for recruiter: ********', 'dim'); print('✓ permission granted. drafting the email for you…', 'ok'); setTimeout(() => { location.href = `mailto:${P.email}?subject=${encodeURIComponent('We should work together')}`; }, 900); }
        else print('nice try. this incident will be reported. 🚨', 'err');
      },
      cat: (f) => {
        if (/secrets/.test(f)) return print('cat: secrets/: permission denied 🔒', 'err');
        if (/resume/.test(f)) return cmds.resume();
        if (/vimrc/.test(f)) return print('set number<br>set relativenumber<br>" you can check out any time you like, but you can never leave', 'dim');
        print(`cat: ${esc(f || '')}: try <span class="k">ls</span> first`, 'err');
      },
      cd: () => print('you\'re already where you need to be.', 'dim'),
      rm: () => print('rm: refusing to delete anything. this portfolio is load-bearing.', 'err'),
      vim: () => print('you\'re in. good luck getting out. (kidding — type <span class="k">exit</span>)', 'dim'),
      hello: () => print('hey 👋 type <span class="k">help</span>'),
      hi: () => cmds.hello()
    };
    const run = (raw) => {
      const line = raw.trim();
      print(`<span class="term__ps">kaushal@kos:~$</span> ${esc(line)}`, 'in');
      if (!line) return;
      hist.push(line); hi = hist.length;
      const [c, ...rest] = line.split(/\s+/);
      const k = c.toLowerCase();
      const fn = Object.prototype.hasOwnProperty.call(cmds, k) ? cmds[k] : null;
      if (fn) fn(rest.join(' ').toLowerCase());
      else print(`command not found: ${esc(c)}. type <span class="k">help</span>`, 'err');
    };
    $('form', el).addEventListener('submit', (e) => { e.preventDefault(); run(input.value); input.value = ''; });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); hi = Math.max(0, hi - 1); input.value = hist[hi]; }
      if (e.key === 'ArrowDown' && hist.length) { e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ''; }
    });
    body.addEventListener('click', (e) => { if (!e.target.closest('a')) input.focus({ preventScroll: true }); });
    if (termLog.length) termLog.slice().forEach(([h, c]) => { const d = doc.createElement('div'); d.className = 'term__row ' + c; d.innerHTML = h; out.appendChild(d); });
    else { print('kOS terminal 2.6 — type <span class="k">help</span> to see what I can do.', 'dim'); run('whoami'); }
    setTimeout(() => input.focus({ preventScroll: true }), 450);
  };

  /* ---------- Tunes ---------- */
  const player = { i: 0, playing: false, t: 0, timer: null, draw: null };
  function drawMini() {
    const [t, a] = K.tracks[player.i];
    $('[data-mt]').textContent = t;
    $('[data-ma]').textContent = player.playing ? a : `${a} · paused`;
    const b = $('[data-mplay]');
    b.innerHTML = player.playing ? I.pause : I.play;
    b.setAttribute('aria-label', player.playing ? 'Pause' : 'Play');
    home.classList.toggle('is-playing', player.playing);
  }
  function playerStep() {
    player.t += 1;
    if (player.t >= secs(K.tracks[player.i][2])) { player.i = (player.i + 1) % K.tracks.length; player.t = 0; }
    if (player.draw) player.draw();
    drawMini();
  }
  function setPlaying(on) {
    player.playing = on;
    clearInterval(player.timer);
    if (on) player.timer = setInterval(playerStep, 1000);
    if (player.draw) player.draw();
    drawMini();
  }
  function skip(d) { player.i = (player.i + d + K.tracks.length) % K.tracks.length; player.t = 0; if (player.draw) player.draw(); drawMini(); }
  $('[data-mplay]').addEventListener('click', (e) => { e.stopPropagation(); setPlaying(!player.playing); });
  const secs = (s) => { const [m, x] = s.split(':').map(Number); return m * 60 + x; };
  const mmss = (n) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`;
  IMPL.tunes = (el) => {
    el.innerHTML = `${bar('Tunes')}
      <div class="app__body">
        <div class="player">
          <div class="player__art"><span class="vinyl"></span></div>
          <div class="player__meta"><b data-tt></b><span data-ta></span></div>
          <div class="player__bar"><i data-tp></i></div>
          <div class="player__times"><span data-tc>0:00</span><span data-td></span></div>
          <div class="player__ctl">
            <button type="button" data-p="prev" aria-label="Previous">${I.prev}</button>
            <button type="button" data-p="play" class="big" aria-label="Play">${I.play}</button>
            <button type="button" data-p="next" aria-label="Next">${I.next}</button>
          </div>
          <p class="footnote">no audio — your colleagues thank you. 🎧</p>
        </div>
        <h2 class="group-title">${esc(P.first)}'s deep-work playlist</h2>
        <ol class="group tracks">${K.tracks.map(([t, a, d], i) => `<li><button type="button" data-track="${i}"><em>${i + 1}</em><span><b>${esc(t)}</b><small>${esc(a)}</small></span><small>${d}</small></button></li>`).join('')}</ol>
      </div>`;
    const draw = () => {
      if (!el.isConnected) return;
      const [t, a, d] = K.tracks[player.i];
      $('[data-tt]', el).textContent = t; $('[data-ta]', el).textContent = a; $('[data-td]', el).textContent = d;
      $('[data-tc]', el).textContent = mmss(player.t);
      $('[data-tp]', el).style.width = (player.t / secs(d) * 100) + '%';
      const pb = $('[data-p="play"]', el); pb.innerHTML = player.playing ? I.pause : I.play; pb.setAttribute('aria-label', player.playing ? 'Pause' : 'Play');
      el.classList.toggle('is-playing', player.playing);
      $$('[data-track]', el).forEach((b) => b.classList.toggle('is-cur', Number(b.dataset.track) === player.i));
    };
    player.draw = draw;
    draw();
    if (el._bound) return;
    el._bound = true;
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-p]'), tr = e.target.closest('[data-track]');
      if (tr) { player.i = Number(tr.dataset.track); player.t = 0; setPlaying(true); return; }
      if (!b) return;
      if (b.dataset.p === 'play') setPlaying(!player.playing);
      if (b.dataset.p === 'next') skip(1);
      if (b.dataset.p === 'prev') skip(-1);
    });
  };

  /* ---------- Files ---------- */
  IMPL.files = (el) => {
    el.innerHTML = `${bar('Files')}
      <div class="app__body">
        <h1 class="big-title">Files <small>on kOS drive</small></h1>
        <div class="files">
          <a class="file" href="${P.resume}" download><span class="file__ico file__ico--pdf">PDF</span><b>Resume.pdf</b><small>tap to download</small></a>
          <button class="file" type="button" data-go="work"><span class="file__ico file__ico--dir">${I.folder}</span><b>projects/</b><small>${K.projects.length} items</small></button>
          <button class="file" type="button" data-go="notes"><span class="file__ico file__ico--dir">${I.folder}</span><b>drafts/</b><small>${K.posts.length} items</small></button>
          <button class="file" type="button" data-file="secrets"><span class="file__ico file__ico--lock">${I.lock}</span><b>secrets/</b><small>locked</small></button>
          <button class="file" type="button" data-file="bugs"><span class="file__ico file__ico--bin">${I.trash}</span><b>old_bugs/</b><small>0 items</small></button>
          <button class="file" type="button" data-file="weights"><span class="file__ico">${I.doc}</span><b>model.safetensors</b><small>70 GB</small></button>
        </div>
      </div>`;
    if (el._bound) return;
    el._bound = true;
    el.addEventListener('click', (e) => {
      const f = e.target.closest('[data-file]');
      if (!f) return;
      const msg = { secrets: 'Nice try 🔒 This folder needs a coffee-based passcode.', bugs: 'Empty. All bugs fixed. (Allegedly.) 🐛', weights: 'Downloading 70 GB on a portfolio site? Bold. Maybe not. 😅' }[f.dataset.file];
      banner('files', 'Files', msg, null, 3200);
    });
  };

  /* ---------- Not found ---------- */
  IMPL.notfound = (el) => {
    el.innerHTML = `${bar('')}
      <div class="app__body notfound">
        <div class="notfound__ico">404</div>
        <h1>App not installed</h1>
        <p>This page didn't make it through training. The link you opened doesn't exist on this phone.</p>
        <button type="button" class="btn" data-home>Back to home</button>
        <button type="button" class="btn btn--ghost" data-go="work">See my work</button>
      </div>`;
  };

  /* ---------------------------------------------------------------- boot */
  drawMini();
  if (local.get('ks-calm')) root.classList.add('calm');
  const start = parseUrl();
  if (!start.app && !sess.get('kos-unlocked')) showLock();
  else if (!start.app) scheduleBanners();
  if (start.app) show(start.app, start.sub);
  requestAnimationFrame(() => root.classList.add('is-ready'));
})();
