(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  const rad = Math.PI / 180;
  const motion = document.documentElement.classList.contains('motion');

  /* ---------- Layout positions, unaffected by transforms ---------- */
  const pageTop = (el) => { let y = 0; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };
  const measures = [];
  const measure = () => measures.forEach((f) => f());
  const frames = [];           // each: (scrollY, seconds, dt) => void

  /* ---------- Header ---------- */
  const top = $('.top'), burger = $('.burger');
  const setMenu = (open) => {
    top.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
    burger.textContent = open ? 'Close' : 'Menu';
  };
  burger.addEventListener('click', () => setMenu(!top.classList.contains('open')));
  $('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && top.classList.contains('open')) { setMenu(false); burger.focus(); } });
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    top.classList.toggle('away', y > lastY && y > 120 && !top.classList.contains('open'));
    lastY = y;
  }, { passive: true });

  /* ---------- Hero: plays the customer journey twice, then rests ---------- */
  function journey(ol) {
    const items = [...ol.children], total = items.length * 2;
    let n = 0, timer;
    const show = (k) => items.forEach((li, i) => {
      li.classList.toggle('on', i === k);
      li.classList.toggle('done', i < k || k < 0);
    });
    const next = () => {
      if (n === total) { show(-1); return; }
      show(n++ % items.length);
      timer = setTimeout(next, 3000);
    };
    timer = setTimeout(next, 900);
    // Pointing at a card replays just that card
    items.forEach((li, i) => {
      li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); n = total; show(i); } });
      li.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') show(-1); });
    });
  }

  /* ---------- Services: each group slides over the one before it ---------- */
  function stack(sec) {
    const set = $$('.group', sec).map((el) => ({ el, inner: $('.group-in', el) }));
    frames.push(() => {
      const box = sec.getBoundingClientRect();
      if (box.top > innerHeight || box.bottom < 0) return;
      set.forEach((s, i) => {
        const after = set[i + 1];
        const stuck = getComputedStyle(s.el).position === 'sticky';
        const p = after && stuck ? smooth(1 - (after.el.getBoundingClientRect().top - s.el.getBoundingClientRect().top - 60) / (s.el.offsetHeight - 60)) : 0;
        s.inner.style.transform = p > 0.001 ? `perspective(1600px) rotateX(${(-4 * p).toFixed(2)}deg) scale(${(1 - 0.012 * p * (set.length - 1 - i)).toFixed(4)})` : '';
      });
    });
  }

  /* ---------- Two-sided cards: deal out, then turn over one by one ---------- */
  function cards(sec) {
    const row = $('.cards', sec), list = $$('.card', sec).map((el, i) => ({ el, i, inner: $('.card-in', el), user: 0, r: 0, top: 0 }));
    let y0, wide, step, cy;
    measures.push(() => {
      wide = innerWidth > 900;
      y0 = pageTop(sec); cy = pageTop(row);
      step = list[1].el.offsetLeft - list[0].el.offsetLeft;
      list.forEach((c) => { c.top = pageTop(c.el) + c.el.offsetHeight / 2; if (!wide) c.el.style.transform = ''; });
    });
    list.forEach((c) => {
      const turn = () => { c.user = c.goal ? -1 : 1; c.base = c.auto; };
      c.inner.addEventListener('click', (e) => { if (!e.target.closest('a')) turn(); });
      $('.back', c.el).addEventListener('focusin', () => { if (!c.goal) turn(); });
    });
    frames.push((y, t, dt) => {
      if (y0 > y + innerHeight || y0 + sec.offsetHeight < y) return;
      for (const c of list) {
        c.auto = c.top - y < innerHeight * (wide ? 0.52 - c.i * 0.07 : 0.42);
        if (c.user && c.auto !== c.base) c.user = 0;          // scrolling takes over again
        c.goal = c.user ? c.user > 0 : c.auto;
        c.r += ((c.goal ? 180 : 0) - c.r) * (1 - Math.exp(-dt * 6));
        const lift = Math.sin(c.r * rad) * 90;
        c.inner.style.transform = `translateZ(${lift.toFixed(1)}px) rotateY(${c.r.toFixed(2)}deg)`;
        if (wide) {
          const s = 1 - smooth((y + innerHeight - cy) / (innerHeight * 0.36)), o = 1.5 - c.i;
          c.el.style.transform = `translate3d(${(o * step * s).toFixed(1)}px,${(Math.abs(o) * 10 * s).toFixed(1)}px,${(-c.i * 14 * s).toFixed(1)}px) rotateZ(${(-o * 7 * s).toFixed(2)}deg)`;
        }
      }
    });
    row.classList.add('live');
  }

  /* ---------- Things that unfold into place ---------- */
  function unfold(els) {
    const set = els.map((el) => ({ el, y: 0, o: -1 }));
    measures.push(() => set.forEach((s) => { s.y = pageTop(s.el); }));
    frames.push((y) => {
      const end = document.documentElement.scrollHeight - innerHeight;
      for (const s of set) {
        const o = y >= end - 2 ? 1 : smooth((y + innerHeight - s.y) / (innerHeight * 0.5));
        if (Math.abs(o - s.o) < 0.001) continue;
        s.o = o; s.el.style.setProperty('--o', o.toFixed(3));
      }
    });
  }

  if (motion) {
    const start = () => {
      if ($('.journey')) journey($('.journey'));
      if ($('.stack')) stack($('.stack'));
      if ($('.flip')) cards($('.flip'));
      unfold($$('.flap, .svc-pic, .plan, .sides > div'));
      measure();
      let last = performance.now();
      const loop = (ms) => {
        const dt = Math.min(0.05, (ms - last) / 1000); last = ms;
        for (const f of frames) f(scrollY, ms / 1000, dt);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
      let timer;
      new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(measure, 120); }).observe(document.body);
      addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(measure, 120); });
      if (location.hash) { const target = document.getElementById(location.hash.slice(1)); if (target) target.scrollIntoView({ behavior: 'instant' }); }
    };
    // Positions depend on the font, so wait for it briefly.
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]).then(start, start);
  }

  /* ---------- Enquiry form ---------- */
  const form = $('#brief');
  if (form) {
    const want = new URLSearchParams(location.search).get('service');
    if (want) $$('[data-id]', form).forEach((c) => { if (c.dataset.id === want) c.checked = true; });
    const msg = $('.form-msg', form), conf = window.DT || {};
    form.addEventListener('input', (e) => e.target.removeAttribute('aria-invalid'));
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = new FormData(form), v = (k) => (f.get(k) || '').trim();
      const missing = [['name', 'your name'], ['reach', 'an email or phone number']].filter(([k]) => !v(k));
      if (missing.length) {
        missing.forEach(([k]) => form.elements[k].setAttribute('aria-invalid', 'true'));
        form.elements[missing[0][0]].focus();
        msg.textContent = `Please add ${missing.map((x) => x[1]).join(' and ')} so we can reply.`;
        return;
      }
      const data = { name: v('name'), business: v('business'), contact: v('reach'), services: f.getAll('service'), message: v('message') };
      const text = [`Name: ${data.name}`, data.business && `Business: ${data.business}`, `Contact: ${data.contact}`,
        data.services.length && `Services: ${data.services.join(', ')}`, data.message && `\n${data.message}`].filter(Boolean).join('\n');
      if (conf.endpoint) {
        msg.textContent = 'Sending your enquiry…';
        try {
          const r = await fetch(conf.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error(r.status);
          form.reset(); msg.textContent = 'Thank you. Your enquiry has been sent, and we will reply using the contact details you gave.';
        } catch { msg.textContent = 'Your enquiry could not be sent. Please check your connection and try again.'; }
      } else if (conf.whatsapp) {
        open(`https://wa.me/${conf.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
        msg.textContent = 'WhatsApp is open with your enquiry. Please press send there to finish.';
      } else if (conf.email) {
        location.href = `mailto:${conf.email}?subject=${encodeURIComponent('Website enquiry from ' + data.name)}&body=${encodeURIComponent(text)}`;
        msg.textContent = 'Your email app is open with your enquiry. Please press send there to finish.';
      } else {
        msg.textContent = 'This form is not connected yet, so your enquiry was not sent.';
      }
    });
  }
})();
