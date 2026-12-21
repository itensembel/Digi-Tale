(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
  const rad = Math.PI / 180;
  const motion = document.documentElement.classList.contains('motion');

  /* ---------- Layout positions, unaffected by transforms ---------- */
  const pageTop = (el) => { let y = 0; if (el instanceof SVGElement) el = el.parentElement; for (; el; el = el.offsetParent) y += el.offsetTop; return y; };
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
  // Over a film the header is clear with light text
  const film = $('.film');
  const tint = () => top.classList.toggle('over', !!film && scrollY < film.offsetTop + film.offsetHeight - 70);
  addEventListener('scroll', tint, { passive: true }); addEventListener('resize', tint); tint();
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) < 6) return;
    top.classList.toggle('away', y > lastY && y > 120 && !top.classList.contains('open'));
    lastY = y;
  }, { passive: true });

  /* ---------- Process: the sun crosses the sky and lights each step ---------- */
  function arc(sec) {
    const box = $('.arc', sec), list = $$('li', sec); let y0, W, H, at = 0;
    measures.push(() => { y0 = pageTop(sec); W = box.clientWidth; H = box.clientHeight; });
    frames.push((y, t, dt) => {
      if (y0 > y + innerHeight || y0 + sec.offsetHeight < y) return;
      const goal = clamp((y + innerHeight * 0.72 - y0) / (sec.offsetHeight * 0.95));
      at += (goal - at) * (1 - Math.exp(-dt * 5));
      const a = Math.PI * (1 - at), x = W / 2 + (W / 2) * Math.cos(a), h = H * Math.sin(a);
      sec.style.setProperty('--sx', x.toFixed(1) + 'px'); sec.style.setProperty('--sy', (H - h).toFixed(1) + 'px');
      list.forEach((li, i) => li.classList.toggle('lit', at > 0.06 + i * 0.235));
    });
  }

  /* ---------- Headings rise into frame ---------- */
  function reveal() {
    // Headings arrive word by word
    $$('main h1, main h2').forEach((h) => {
      h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w" style="--w:${i}"><i>${w}</i></span>`).join(' ');
      h.classList.add('split');
    });
    $$('.shot-0, .film-head .shot').forEach((el) => setTimeout(() => el.classList.add('on'), 250));
    const els = $$('main > section:not(.film) h2, .contact .sheet, .tease-t > p, .founder-t > p, .card, .plan, .promise dl > div, .svc');
    const io = new IntersectionObserver((list) => list.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => { if (!el.matches('h2, .card, .plan')) el.classList.add('rv'); io.observe(el); });
  }

  /* ---------- Illustrated scenes: near layers travel further than distant ones ---------- */
  function depth(list) {
    if (!list.length) return;
    const set = list.map((el) => ({ el, seen: false, last: 9, layers: $$('[data-d]', el).map((g) => ({ g, d: +g.dataset.d })) }));
    const io = new IntersectionObserver((es) => es.forEach((e) => { const s = set.find((x) => x.el === e.target); s.seen = e.isIntersecting; s.el.classList.toggle('live', s.seen); }));
    set.forEach((s) => io.observe(s.el));
    let mx = 0, cx = 0;
    addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mx = e.clientX / innerWidth - 0.5; }, { passive: true });
    frames.push((y, t, dt) => {
      cx += (mx - cx) * (1 - Math.exp(-dt * 3));
      for (const s of set) {
        if (!s.seen) continue;
        const r = s.el.getBoundingClientRect(), c = clamp((r.top + r.height / 2) / innerHeight - 0.5, -0.8, 0.8), sum = c + cx * 3;
        if (Math.abs(sum - s.last) < 0.002) continue;
        s.last = sum;
        for (const l of s.layers) l.g.style.transform = `translate(${(-cx * 46 * l.d).toFixed(1)}px,${(c * 62 * l.d).toFixed(1)}px)`;
      }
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
      reveal();
      depth($$('.scene'));
      if ($('.arc')) arc($('.process'));
      if ($('.stack')) stack($('.stack'));
      if ($('.flip')) cards($('.flip'));
      unfold($$('.svc-pic, .plan, .sides > div, .scene, .fan'));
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
