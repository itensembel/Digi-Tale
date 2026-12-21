// Turns src/ into a plain static website in dist/. No framework needed to host it.
import { mkdirSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { buildSync } from 'esbuild';
import { site, chapters, services, problems, steps, plans } from './src/content.mjs';
import { icon, mark, arrow } from './src/icons.mjs';
import { scenes, fan } from './src/scenes.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const byId = Object.fromEntries(services.map((s) => [s.id, s]));
const roll = (text) => `<span class="btn-in"><span>${text}</span><span aria-hidden="true">${text}</span></span>`;
const btn = (href, text) => `<a class="btn" href="${href}">${roll(text)}</a>`;
const more = (href, text) => `<a class="more" href="${href}">${text}${arrow}</a>`;
const list = (items) => `<ul>${items.map((g) => `<li>${g}</li>`).join('')}</ul>`;

// Opening film: one small shop, from a closed shutter to a busy counter
const story = [
  { text: 'This bakery is good, but few people know about it.' },
  { text: 'First, we give it a clear identity.', use: 'branding' },
  { text: 'Then we open it online.', use: 'web-development' },
  { text: 'We help people find it.', use: 'seo-analytics' },
  { text: 'And customers keep coming back.', use: 'lead-generation' },
];
const filmHead = (title, text, shot) => `<section class="film film-head" data-film="head" data-shot="${shot}">
  <div class="film-pin"><canvas aria-hidden="true"></canvas>
    <div class="shot shot-0"><h1>${title}</h1><p>${text}</p></div>
  </div>
</section>`;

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
<meta name="theme-color" content="#FFCB1F">
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/mona-sans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/anek-latin.woff2" as="font" type="font/woff2" crossorigin>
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
      <p>Tell us where you want your business to be. We will give you honest advice on how marketing can help.</p>
      ${more('index.html#contact', 'Start a project')}
    </div>
    ${chapters.map((c) => `<div><h2>${c.name}</h2><ul>${services.filter((s) => s.ch === c.id).map((s) => `<li><a href="services.html#${s.id}">${s.name}</a></li>`).join('')}</ul></div>`).join('\n    ')}
  </div>
  <p class="foot-word" aria-hidden="true"><span>Digi</span><span>Tale</span></p>
  <div class="foot-base">
    ${site.address ? `<address>Office: ${esc(site.address)}</address>` : ''}
    <p>Founded by <a href="about.html#founder">${site.founder}</a></p>
    ${social.length ? `<p class="soc">${social.map(([n, u]) => `<a href="${esc(u)}" rel="noopener" target="_blank">${n}</a>`).join('')}</p>` : ''}
    <p>© ${new Date().getFullYear()} ${site.name}. All rights reserved.</p>
  </div>
</footer>
<script>window.DT=${JSON.stringify({ email: site.email, whatsapp: site.whatsapp, endpoint: site.formEndpoint }).replace(/</g, '\\u003c')}</script>
<script src="assets/main.js"></script>
<script src="assets/film.js" defer></script>
</body>
</html>`);
};

const home = `
<section class="film" data-film="full" aria-label="Introduction">
  <div class="film-pin">
    <canvas aria-hidden="true"></canvas>
    <div class="shot shot-0" data-scene>
      <h1>Turning first impressions into loyal customers.</h1>
      <p>We help people discover your business, trust it and contact you.</p>
      <div class="acts">${btn('#contact', 'Start a project')}${more('services.html', 'See all services')}</div>
    </div>
    ${story.map((s) => `<div class="shot" data-scene><h2>${s.text}</h2>${s.use ? more(`services.html#${s.use}`, byId[s.use].name) : ''}</div>`).join('\n    ')}
    <div class="film-foot"><span class="reel" aria-hidden="true"><i></i></span><a href="#services">Skip to services</a></div>
    <div class="flood"></div>
  </div>
</section>

<section class="stack" id="services" aria-labelledby="stack-h">
  <div class="stack-head">
    <h2 id="stack-h">Sixteen services in four simple groups</h2>
    ${more('services.html', 'See full details')}
  </div>
  ${chapters.map((c, n) => `<article class="group ch-${c.id}" style="--i:${n};--n:${services.filter((s) => s.ch === c.id).length}"><div class="group-in">
    <div class="group-t"><h3>${c.name}</h3><p>${c.line}</p></div>
    <div class="group-b"><div class="frame"><i class="awn"></i>${scenes[c.id]}</div>
    <ul>${services.filter((s) => s.ch === c.id).map((s) => `<li><a href="services.html#${s.id}">${icon(s.icon)}<span><strong>${s.name}</strong><span>${s.short}</span></span></a></li>`).join('')}</ul></div>
  </div></article>`).join('\n  ')}
</section>

<section class="flip" aria-labelledby="flip-h">
  <div class="flip-pin">
    <h2 id="flip-h">Are you facing any of these challenges?</h2>
    <div class="cards">
      ${problems.map((p, n) => `<article class="card c${n}"><div class="card-in">
        <div class="face front">${icon(byId[p.use[0]].icon)}<p>${p.say}</p><button type="button" class="turn">See our solution</button></div>
        <div class="face back"><p>${p.fix}</p><div>${p.use.map((u) => more(`services.html#${u}`, byId[u].name)).join('')}</div></div>
      </div></article>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="process" id="process" aria-labelledby="proc-h">
  <h2 id="proc-h">How we work with you</h2>
  <div class="arc" aria-hidden="true"><i class="path"></i><i class="sun"></i></div>
  <ol>
    ${steps.map((s) => `<li><h3>${s.name}</h3><p>${s.text}</p><p class="out"><span>You get</span> ${s.out}</p></li>`).join('\n    ')}
  </ol>
</section>

<section class="tease" aria-labelledby="tease-h">
  ${fan}
  <div class="tease-t">
    <h2 id="tease-h">Led by ${site.founder}</h2>
    <p>${site.founder} founded ${site.name} to keep strategy, creative and technology in one team, so that clients do not have to manage several agencies.</p>
    ${more('about.html', 'About the agency')}
  </div>
</section>

<section class="contact" id="contact" aria-labelledby="contact-h">
  <div class="contact-side">
    <h2 id="contact-h">Tell us about your project.</h2>
    <p>Share a few details about your business, your customers and your goals. We will be glad to help.</p>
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
    <label>Tell us about your goals<textarea name="message" rows="4"></textarea></label>
    <p class="form-msg" role="status"></p>
    <button class="btn" type="submit">${roll('Send enquiry')}</button>
  </form>
</section>`;

const servicesPage = `
${filmHead('Everything your business needs to grow online.', 'Take one service or the full set. One team handles the planning, the work and the results.', 'services')}
${chapters.map((c) => `
<section class="chap ch-${c.id}" id="${c.id}" aria-labelledby="${c.id}-h">
  <div class="chap-side">${scenes[c.id]}<div><h2 id="${c.id}-h">${c.name}</h2><p>${c.line}</p></div></div>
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
${filmHead('Digital expertise, meaningful stories.', `${site.name} is a full-service digital marketing agency. We help startups and growing businesses reach the right customers and earn their trust.`, 'about')}
<section class="sides">
  <div class="side-a"><h2>Digi</h2><p>Research, tracking, search, ads and code. This helps us understand your customers, what interests them, and what each enquiry costs you.</p></div>
  <div class="side-b"><h2>Tale</h2><p>Branding, video, design and writing. This helps people notice your business, remember it and recommend it to others.</p></div>
</section>
<section class="founder" id="founder" aria-labelledby="f-h">
  ${fan}
  <div class="founder-t">
    <h2 id="f-h">${site.founder}</h2>
    <p class="role">Founder, ${site.name}</p>
    <p>${site.founder} founded ${site.name} on a simple idea: data and creativity work best together. Every project follows this approach, whether it is a first website or a national campaign.</p>
  </div>
</section>
<section class="promise" aria-labelledby="pr-h">
  <h2 id="pr-h">What you can expect from us</h2>
  <dl>
    <div><dt>Strategy first</dt><dd>We agree on your goals and how to measure them before any budget is spent.</dd></div>
    <div><dt>One dedicated team</dt><dd>Design, content, ads and development work together, so you need to explain your business only once.</dd></div>
    <div><dt>Clear reporting</dt><dd>You will know what we did, what it cost, what results it achieved and what we plan next.</dd></div>
    <div><dt>Honest advice</dt><dd>We recommend only the services that will genuinely help your business.</dd></div>
  </dl>
  ${btn('index.html#contact', 'Start a project')}
</section>`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/assets', { recursive: true });
page({ file: 'index.html', title: `${site.name} | Digital marketing agency`, desc: 'Digital marketing agency for strategy, branding, websites, apps, content, SEO, performance marketing and lead generation.', body: home });
page({ file: 'services.html', title: `Services | ${site.name}`, desc: 'Sixteen digital marketing services: research, branding, web and app development, video, social media, SEO, ads, lead generation and more.', body: servicesPage });
page({ file: 'about.html', title: `About | ${site.name}`, desc: `${site.name} is a full-service digital marketing agency founded by ${site.founder}.`, body: about });
for (const f of ['style.css', 'main.js', 'favicon.svg']) copyFileSync(`src/assets/${f}`, `dist/assets/${f}`);
copyFileSync('node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2', 'dist/assets/poppins.woff2');
copyFileSync('node_modules/@fontsource-variable/anek-latin/files/anek-latin-latin-wdth-normal.woff2', 'dist/assets/anek-latin.woff2');
copyFileSync('node_modules/@fontsource-variable/mona-sans/files/mona-sans-latin-wdth-normal.woff2', 'dist/assets/mona-sans.woff2');
buildSync({ entryPoints: ['src/assets/film.js'], outfile: 'dist/assets/film.js', bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'none' });
console.log('Built dist/ (3 pages)');
if (!site.email && !site.whatsapp && !site.formEndpoint)
  console.warn('Note: no email, WhatsApp or formEndpoint in src/content.mjs, so the contact form cannot deliver messages yet.');
