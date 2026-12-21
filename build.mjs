// Turns src/ into a plain static website in dist/. No framework needed to host it.
import { mkdirSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { site, chapters, services, problems, steps, plans } from './src/content.mjs';
import { icon, mark, arrow } from './src/icons.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const byId = Object.fromEntries(services.map((s) => [s.id, s]));
const roll = (text) => `<span class="btn-in"><span>${text}</span><span aria-hidden="true">${text}</span></span>`;
const btn = (href, text) => `<a class="btn" href="${href}">${roll(text)}</a>`;
const more = (href, text) => `<a class="more" href="${href}">${text}${arrow}</a>`;
const list = (items) => `<ul>${items.map((g) => `<li>${g}</li>`).join('')}</ul>`;

// Hero: one customer's journey, told in four pictures
const journey = [
  { cls: 'reel', text: 'They see your video', use: 'video', art: '<div class="phone"><i class="sun"></i><i class="loaf"></i><i class="play"></i><b>Fresh at 7am</b><i class="heart"></i><i class="bar"></i></div>' },
  { cls: 'find', text: 'They search for you', use: 'seo-analytics', art: '<div class="box"><span>bakery near me</span></div><div class="hits"><p class="you"><b>Your bakery</b><i></i></p><p><b></b><i></i></p><p><b></b><i></i></p></div>' },
  { cls: 'site', text: 'They visit your website', use: 'web-development', art: '<div class="win"><div class="dots"><i></i><i></i><i></i></div><b>Bread worth waking up for</b><em>Order now</em><i class="loaf"></i><svg class="ptr" viewBox="0 0 24 24"><path d="M4 2l16 9-7 2-3 7z"/></svg></div>' },
  { cls: 'chat', text: 'They get in touch', use: 'lead-generation', art: '<p class="in">Hi! Can I order a cake for Sunday?</p><p class="outg">Yes, of course. How many people?</p><p class="new">New customer</p>' },
];

const contactRows = () => {
  const r = [];
  if (site.email) r.push(['Email', `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`]);
  if (site.phone) r.push(['Phone', `<a href="tel:${site.phone.replace(/[^+\d]/g, '')}">${esc(site.phone)}</a>`]);
  if (site.whatsapp) r.push(['WhatsApp', `<a href="https://wa.me/${esc(site.whatsapp)}">Chat with us</a>`]);
  if (site.address) r.push(['Office', esc(site.address)]);
  if (site.hours) r.push(['Hours', esc(site.hours)]);
  return r.length ? `<dl class="reach">${r.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : '';
};

const nav = [['services.html', 'Services'], ['index.html#process', 'How we work'], ['about.html', 'About']];

const page = ({ file, title, desc, body }) => {
  const social = Object.entries(site.social).filter(([, u]) => u);
  writeFileSync(`dist/${file}`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta name="theme-color" content="#F5F4F9">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/style.css">
<script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="logo" href="index.html" aria-label="${site.name} home">${mark}<span>${site.name}</span></a>
  <nav id="nav" aria-label="Main">
    ${nav.map(([h, t]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('\n    ')}
    <a class="nav-cta" href="index.html#contact">Start a project</a>
  </nav>
  <button class="burger" type="button" aria-expanded="false" aria-controls="nav">Menu</button>
</header>
<main id="main">
${body}
</main>
<footer class="foot">
  <div class="foot-grid">
    <div class="foot-lead">
      <p>Tell us where you want your business to be. We’ll tell you honestly how marketing can help.</p>
      ${more('index.html#contact', 'Start a project')}
    </div>
    ${chapters.map((c) => `<div><h2>${c.name}</h2><ul>${services.filter((s) => s.ch === c.id).map((s) => `<li><a href="services.html#${s.id}">${s.name}</a></li>`).join('')}</ul></div>`).join('\n    ')}
  </div>
  <p class="foot-word" aria-hidden="true"><span>Digi</span><span>Tale</span></p>
  <div class="foot-base">
    <p>Founded by <a href="about.html#founder">${site.founder}</a></p>
    ${social.length ? `<p class="soc">${social.map(([n, u]) => `<a href="${esc(u)}" rel="noopener" target="_blank">${n}</a>`).join('')}</p>` : ''}
    <p>© ${new Date().getFullYear()} ${site.name}. All rights reserved.</p>
  </div>
</footer>
<script>window.DT=${JSON.stringify({ email: site.email, whatsapp: site.whatsapp, endpoint: site.formEndpoint })}</script>
<script src="assets/main.js"></script>
</body>
</html>`);
};

const home = `
<section class="hero">
  <div class="hero-t">
    <h1>From first look to loyal customer.</h1>
    <div class="hero-s">
      <p>${site.name} is a digital marketing agency. We help people find your business, like what they see and get in touch, the way this bakery’s next customer does.</p>
      <div class="acts">${btn('#contact', 'Start a project')}${more('services.html', 'See all services')}</div>
    </div>
  </div>
  <ol class="journey">
    ${journey.map((j) => `<li class="${j.cls}"><div class="pic-card" aria-hidden="true">${j.art}</div><i class="track" aria-hidden="true"></i><h2>${j.text}</h2>${more(`services.html#${j.use}`, byId[j.use].name)}</li>`).join('\n    ')}
  </ol>
</section>

<section class="stack" id="services" aria-labelledby="stack-h">
  <div class="stack-head">
    <h2 id="stack-h">Sixteen services in four simple groups</h2>
    ${more('services.html', 'See full details')}
  </div>
  ${chapters.map((c, n) => `<article class="group ch-${c.id}" style="--i:${n};--n:${services.filter((s) => s.ch === c.id).length}"><div class="group-in">
    <div class="group-t"><h3>${c.name}</h3><p>${c.line}</p></div>
    <ul>${services.filter((s) => s.ch === c.id).map((s) => `<li><a href="services.html#${s.id}">${icon(s.icon)}<span><strong>${s.name}</strong><span>${s.short}</span></span></a></li>`).join('')}</ul>
  </div></article>`).join('\n  ')}
</section>

<section class="flip" aria-labelledby="flip-h">
  <div class="flip-pin">
    <h2 id="flip-h">Does one of these sound like you?</h2>
    <div class="cards">
      ${problems.map((p, n) => `<article class="card c${n}"><div class="card-in">
        <div class="face front"><p>${p.say}</p><button type="button" class="turn">Turn it over</button></div>
        <div class="face back"><p>${p.fix}</p><div>${p.use.map((u) => more(`services.html#${u}`, byId[u].name)).join('')}</div></div>
      </div></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="process" id="process" aria-labelledby="proc-h">
  <h2 id="proc-h">How a project unfolds</h2>
  <ol>
    ${steps.map((s, n) => `<li class="flap f${n}"><div class="flap-in"><span class="num" aria-hidden="true">${n + 1}</span><h3>${s.name}</h3><p>${s.text}</p><p class="out"><span>You get</span> ${s.out}</p></div></li>`).join('\n    ')}
  </ol>
</section>

<section class="tease" aria-labelledby="tease-h">
  <h2 id="tease-h">Led by ${site.founder}</h2>
  <div>
    <p>${site.founder} founded ${site.name} to keep strategy, creative and technology in one team, so nothing gets lost between three different agencies.</p>
    ${more('about.html', 'About the agency')}
  </div>
</section>

<section class="contact" id="contact" aria-labelledby="contact-h">
  <div class="contact-side">
    <h2 id="contact-h">Tell us your side of it.</h2>
    <p>A few lines is enough. Say what you sell, who buys it and what you’d like to change.</p>
    ${contactRows()}
  </div>
  <form class="sheet" id="brief" novalidate>
    <div class="two">
      <label>Your name<input name="name" autocomplete="name" required></label>
      <label>Business name<input name="business" autocomplete="organization"></label>
    </div>
    <label>Email or phone<input name="reach" required></label>
    <fieldset>
      <legend>What do you need help with?</legend>
      <div class="chips">${services.map((s) => `<label><input type="checkbox" name="service" value="${esc(s.name)}" data-id="${s.id}"><span>${s.name}</span></label>`).join('')}</div>
    </fieldset>
    <label>What would you like to change?<textarea name="message" rows="4"></textarea></label>
    <p class="form-msg" role="status"></p>
    <button class="btn" type="submit">${roll('Send project brief')}</button>
  </form>
</section>`;

const servicesPage = `
<section class="page-head">
  <h1>Everything it takes to get chosen.</h1>
  <p>Take one service or the full set. The same team plans it, makes it and measures it.</p>
</section>
${chapters.map((c) => `
<section class="chap ch-${c.id}" id="${c.id}" aria-labelledby="${c.id}-h">
  <div class="chap-side"><h2 id="${c.id}-h">${c.name}</h2><p>${c.line}</p></div>
  <div class="chap-list">
    ${services.filter((s) => s.ch === c.id).map((s) => `<article class="svc" id="${s.id}">
      <div class="svc-pic">${icon(s.icon)}</div>
      <div class="svc-t"><h3>${s.name}</h3><p>${s.long}</p>${more(`index.html?service=${s.id}#contact`, 'Ask about this')}</div>
      ${list(s.get)}
    </article>`).join('\n    ')}
  </div>
</section>`).join('')}
<section class="plans" aria-labelledby="plans-h">
  <h2 id="plans-h">Three ways to start</h2>
  <div class="plan-row">
    ${plans.map((p, n) => `<article class="plan p${n}"><h3>${p.name}</h3><p>${p.who}</p>${list(p.get)}${more('index.html#contact', 'Ask for a quote')}</article>`).join('\n    ')}
  </div>
</section>`;

const about = `
<section class="page-head">
  <h1>Half digital, half storyteller.</h1>
  <p>${site.name} is a full-service digital marketing agency. We help startups and growing businesses get found, get understood and get chosen.</p>
</section>
<section class="sides">
  <div class="side-a"><h2>Digi</h2><p>Research, tracking, search, ads and code. This side tells us who your customers are, what they respond to, and what each enquiry costs you.</p></div>
  <div class="side-b"><h2>Tale</h2><p>Brand, film, design and words. This side gives people a reason to stop, a reason to care and something to repeat to a friend.</p></div>
</section>
<section class="founder" id="founder" aria-labelledby="f-h">
  <h2 id="f-h">${site.founder}</h2>
  <div class="founder-t">
    <p class="role">Founder, ${site.name}</p>
    <p>${site.founder} founded ${site.name} on a simple idea: the people who read the numbers and the people who tell the story should sit at the same table. Every project here starts that way, whether it is a first website or a national campaign.</p>
  </div>
</section>
<section class="promise" aria-labelledby="pr-h">
  <h2 id="pr-h">What you can expect from us</h2>
  <dl>
    <div><dt>Strategy before spend</dt><dd>We agree what success looks like and how we’ll measure it before any budget goes out.</dd></div>
    <div><dt>One team, one conversation</dt><dd>Design, content, ads and development work together, so you explain your business once.</dd></div>
    <div><dt>Plain reporting</dt><dd>What we did, what it cost, what it brought in and what we’ll change next month.</dd></div>
    <div><dt>Honest advice</dt><dd>If a service won’t help you, we’ll say so, even when it’s one of ours.</dd></div>
  </dl>
  ${btn('index.html#contact', 'Start a project')}
</section>`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/assets', { recursive: true });
page({ file: 'index.html', title: `${site.name} | Digital marketing agency`, desc: 'Digital marketing agency for strategy, branding, websites, apps, content, SEO, performance marketing and lead generation.', body: home });
page({ file: 'services.html', title: `Services | ${site.name}`, desc: 'Sixteen digital marketing services: research, branding, web and app development, video, social media, SEO, ads, lead generation and more.', body: servicesPage });
page({ file: 'about.html', title: `About | ${site.name}`, desc: `${site.name} is a full-service digital marketing agency founded by ${site.founder}.`, body: about });
for (const f of ['style.css', 'main.js', 'favicon.svg']) copyFileSync(`src/assets/${f}`, `dist/assets/${f}`);
copyFileSync('node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2', 'dist/assets/mona-sans.woff2');
console.log('Built dist/ (3 pages)');
if (!site.email && !site.whatsapp && !site.formEndpoint)
  console.warn('Note: no email, WhatsApp or formEndpoint in src/content.mjs, so the contact form cannot deliver messages yet.');
