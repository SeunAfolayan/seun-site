// Behaviour only. All content is already in index.html.
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  /* Clips play only while on screen, to save data and battery */
  const play = v => { v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? play(e.target) : e.target.pause()), { threshold: 0.2 });
    $$('video').forEach(v => io.observe(v));
  } else {
    $$('video').forEach(v => { v.preload = 'metadata'; play(v); });
  }
  // iOS sometimes needs a first touch before muted clips will start
  document.addEventListener('touchstart', () => $$('video').forEach(v => {
    const r = v.getBoundingClientRect();
    if (v.offsetParent && r.bottom > 0 && r.top < innerHeight) play(v);
  }), { once: true, passive: true });

  /* Index: full-screen contents sheet */
  const ix = $('.ix'), sheet = $('#sheet');
  const setSheet = open => {
    if (open) { sheet.hidden = false; void sheet.offsetWidth; sheet.classList.add('open'); sheet.focus({ preventScroll: true }); }
    else { sheet.classList.remove('open'); setTimeout(() => { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 260); ix.focus({ preventScroll: true }); }
    ix.setAttribute('aria-expanded', open);
    document.body.classList.toggle('locked', open);
  };
  ix.addEventListener('click', () => setSheet(true));
  sheet.querySelector('.x').addEventListener('click', () => setSheet(false));
  sheet.querySelectorAll('ol a').forEach(a => a.addEventListener('click', () => setSheet(false)));
  addEventListener('keydown', e => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') setSheet(false);
    if (e.key === 'Tab') { // keep focus inside the sheet
      const f = [...sheet.querySelectorAll('a,button')], first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Status labels such as "next" come off after their date */
  $$('.st[data-until]').forEach(s => { if (s.dataset.until && new Date() > new Date(s.dataset.until)) s.remove(); });

  /* My world arrows */
  const car = $('#car');
  $('.cnav').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) car.scrollBy({ left: b.dataset.dir * car.clientWidth * 0.72, behavior: smooth });
  });

  /* Work tabs */
  const tabs = $$('[role=tab]');
  const bar = $('.tabs');
  const fade = () => {
    const w = bar.parentNode;
    w.classList.toggle('end', bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 4);
    w.classList.toggle('mid', bar.scrollLeft > 4);
  };
  const show = (tab, focus) => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    bar.scrollTo({ left: Math.max(0, tab.offsetLeft - bar.offsetLeft - 22), behavior: smooth });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) { e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });
  bar.addEventListener('scroll', fade, { passive: true });
  addEventListener('resize', fade);
  fade();

  /* Full timeline, optionally filtered to one type */
  const tl = $('#timeline'), clear = $('[data-clear]');
  const NAMES = { Speaking: 'All speaking', Hosting: 'All hosting', Podcast: 'All podcasts', Writing: 'All writing', Press: 'All press' };
  const years = $$('.yr');
  const filter = tag => {
    years.forEach(y => {
      let n = 0;
      y.querySelectorAll('.it').forEach(it => { const on = !tag || it.dataset.tag === tag; it.hidden = !on; n += on; });
      y.hidden = !n;
      const s = y.querySelector('summary span');
      s.textContent = (tag ? n : s.dataset.n) + ' ' + ((tag ? n : +s.dataset.n) === 1 ? 'entry' : 'entries');
    });
    years.forEach((y, i) => { y.open = tag ? true : i === 0; });
    clear.hidden = !tag;
    $('#tl-label').textContent = tag ? NAMES[tag] + ', by year' : 'Everything, by year';
  };

  $('#work').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.r) { // swipe arrows inside a card
      const r = $('#' + b.dataset.r);
      r.scrollBy({ left: b.dataset.d * (r.firstElementChild.getBoundingClientRect().width + 10), behavior: smooth });
    } else if (b.dataset.yt) { // play the YouTube talk in place
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?start=${b.dataset.t}&autoplay=1&playsinline=1&rel=0`;
      f.title = b.getAttribute('aria-label').replace(/^Play | here$/g, '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      const vis = b.parentNode;
      vis.querySelector('img')?.remove();
      b.replaceWith(f);
    } else if (b.classList.contains('tog')) { // podcast episodes
      const eps = $('#' + b.getAttribute('aria-controls')), open = eps.hidden;
      eps.hidden = !open;
      b.setAttribute('aria-expanded', open);
      b.textContent = open ? 'Hide selected episodes' : 'Explore selected episodes';
    } else if ('filter' in b.dataset) { // "View all" and "Full timeline"
      filter(b.dataset.filter);
      tl.hidden = false;
      tl.scrollIntoView({ behavior: smooth, block: 'start' });
    } else if ('clear' in b.dataset) {
      filter('');
    } else if ('close' in b.dataset) {
      tl.hidden = true;
      $('.tabs').scrollIntoView({ behavior: smooth, block: 'center' });
    }
  });

  /* Enquiry form: sends through /api/enquire, falls back to the visitor's email app */
  const E = $('.direct a').textContent.trim();
  const form = $('#enq');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const v = id => $('#' + id).value.trim(), st = $('#status'), btn = form.querySelector('.send');
    if (!v('f-name') || !/^\S+@\S+\.\S+$/.test(v('f-email'))) { st.textContent = 'Please add your name and a valid email.'; return; }
    const subject = `${v('f-type')} enquiry${v('f-org') ? ': ' + v('f-org') : ''}`;
    const body = [`Name: ${v('f-name')}`, `Email: ${v('f-email')}`, `Organisation: ${v('f-org') || '-'}`, `Date: ${v('f-date') || '-'}`, '', v('f-msg')].join('\n');
    const viaMail = () => {
      st.textContent = 'Opening your email app with this filled in. If nothing opens, write to ' + E + '.';
      try { location.href = `mailto:${E}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; } catch (err) {}
    };
    btn.disabled = true; st.textContent = 'Sending…';
    try {
      const r = await fetch('/api/enquire', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: v('f-name'), email: v('f-email'), org: v('f-org'), date: v('f-date'), type: v('f-type'), msg: v('f-msg'), website: v('f-web') }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.ok) { form.innerHTML = '<p class="thanks">Thank you, I’ll be in touch.</p>'; return; }
      btn.disabled = false;
      if (r.status === 400) { st.textContent = 'Please add your name and a valid email.'; return; }
      viaMail();
    } catch (err) { btn.disabled = false; viaMail(); }
  });
})();
