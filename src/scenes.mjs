// Cut-paper scenes, one for each service group. Layers marked data-d move at different speeds, and --o (0 to 1) assembles the scene.
const sky = (id, stops) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><rect x="-60" y="-120" width="1720" height="940" fill="url(#${id})"/>`;
const layer = (d, body, cls = '') => `<g data-d="${d}"${cls ? ` class="${cls}"` : ''}>${body}</g>`;
const wrap = (name, body) => `<svg class="scene sc-${name}" viewBox="0 0 1600 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${body}</svg>`;

// Plan: a marked route across the hills to a flag
const plan = wrap('plan', `${sky('sk-plan', [[0, '#FFCB1F'], [0.4, '#FFCB1F'], [0.66, '#FFCB1F'], [0.8, '#FFCB1F']])}
  ${layer(0.25, '<circle cx="640" cy="400" r="150" fill="#FFFFFF" opacity=".22"/><circle cx="640" cy="400" r="104" fill="#FFFFFF"/>')}
  ${layer(0.5, '<path fill="#8CC7A6" d="M-60 480l190-130 120 70 170-150 210 170 190-90 230-190 210 220 170-90 230 150v400H-60z"/><path fill="#FFFFFF" d="M1050 160l210 220-120-60-60 40-90-70-60-10z"/>')}
  ${layer(0.8, '<path fill="#12905F" d="M-60 520C140 420 330 440 520 500s340 30 520-60 380-60 620 40v340H-60z"/>')}
  ${layer(1.1, '<path fill="#0A6B47" d="M-60 590C180 500 420 520 640 560s420 0 560-60 300-40 460 10v320H-60z"/><path class="route" pathLength="1" fill="none" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round" d="M470 700C480 620 760 640 750 580S560 530 700 505s320 10 330-30"/><g class="flag"><path d="M1030 478V330" stroke="#10201A" stroke-width="8" stroke-linecap="round"/><path fill="#F0492A" d="M1034 332l104 30-104 38z"/></g>')}
  ${layer(1.6, '<path fill="#07482F" d="M-60 660C200 600 420 640 600 680s560 10 1060-60v220H-60z"/><g fill="#0A6B47"><path d="M330 660l38-120 38 120zM392 672l30-92 30 92zM1210 652l42-132 42 132z"/></g>')}`);

// Build: a tower of screens, with a crane lowering the last one
const block = (x, y, w, h, c, k, n) => `<g class="block" style="--b:${n}"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="20" fill="${k}"/><circle cx="${x + 14}" cy="${y + 10}" r="4" fill="#fff"/><circle cx="${x + 28}" cy="${y + 10}" r="4" fill="#fff"/>`;
const build = wrap('build', `${sky('sk-build', [[0, '#CFE8D6'], [0.5, '#CFE8D6'], [0.85, '#CFE8D6']])}
  ${layer(0.25, '<circle cx="980" cy="250" r="92" fill="#FFCB1F"/><circle cx="980" cy="250" r="150" fill="#FFCB1F" opacity=".14"/>')}
  ${layer(0.5, '<path fill="#A5D3B6" d="M-60 520h110V400h90v80h80V340h120v150h90v-70h110v90h120V430h100v80h160V380h110v110h90V350h120v130h100v-60h110v90h150v300H-60z"/>')}
  ${layer(0.9, `<path fill="#0A6B47" d="M1090 640V190h-20l30-44 30 44h-20v450z"/><path fill="#F0492A" d="M690 176h500v16H690z"/><path fill="none" stroke="#F0492A" stroke-width="5" d="M1100 146L720 178M1100 146l84 32"/><rect x="1130" y="192" width="52" height="40" fill="#0A6B47"/>
    <g class="hook"><path stroke="#FFFFFF" stroke-width="4" d="M790 192v68M790 260l-66 34M790 260l66 34"/><rect x="716" y="292" width="148" height="78" fill="#FFFFFF"/><rect x="716" y="292" width="148" height="18" fill="#F0492A"/><path fill="#0A6B47" d="M772 324l36 20-36 20z"/></g>`)}
  ${layer(1.15, `${block(560, 560, 460, 90, '#FFCB1F', '#E0A800', 0)}<path fill="#0A6B47" d="M590 600h150v12H590zM590 622h100v10H590zM860 596h130v36H860z"/></g>
    ${block(610, 474, 360, 86, '#FFFFFF', '#F0492A', 1)}<path fill="#FFCB1F" d="M632 508h92v38h-92zM742 508h92v38h-92zM852 508h92v38h-92z"/></g>
    ${block(660, 394, 260, 80, '#F0492A', '#0A6B47', 2)}<path fill="#fff" d="M684 430h130v10H684zM684 450h90v10h-90z"/></g>`)}
  ${layer(1.6, '<path fill="#10201A" d="M-60 646h1720v160H-60z"/><path fill="#10201A" d="M330 646v-60h60v60zM1190 646v-84h74v84z"/>')}`);

// Create: a stage, with the curtain opening on the show
const create = wrap('create', `${sky('sk-create', [[0, '#0A6B47'], [0.55, '#0A6B47'], [1, '#0A6B47']])}
  ${layer(0.3, '<circle cx="800" cy="350" r="220" fill="#FFCB1F" opacity=".25"/><circle cx="800" cy="350" r="160" fill="#FFCB1F"/>')}
  ${layer(0.6, '<path class="ray r1" fill="#fff" opacity=".17" d="M520 60L700 600h240z"/><path class="ray r2" fill="#fff" opacity=".17" d="M1080 60L660 600h240z"/>')}
  ${layer(1, `<g class="prop" style="--b:0"><rect x="690" y="330" width="230" height="160" fill="#10201A"/><path fill="#fff" d="M776 370l62 40-62 40z"/><g class="clap"><path fill="#F0492A" d="M690 296h230v34H690z"/><path fill="#fff" d="M722 296h34l-20 34h-34zM790 296h34l-20 34h-34zM858 296h34l-20 34h-34z"/></g></g>
    <g class="prop" style="--b:1"><path fill="#FFFFFF" d="M500 380h140v92h-78l-34 34v-34h-28z"/><path fill="#10201A" d="M522 406h96v11h-96zM522 430h64v11h-64z"/></g>
    <g class="prop" style="--b:2"><path fill="#CFE8D6" d="M980 340h120v150H980z"/><circle cx="1040" cy="392" r="26" fill="#F0492A"/><path fill="#10201A" d="M1000 440h80v10h-80zM1000 460h50v10h-50z"/></g>`)}
  ${layer(1.2, '<path fill="#10201A" d="M-60 560h1720v260H-60z"/><path fill="#07482F" d="M-60 560h1720v22H-60z"/><ellipse cx="800" cy="610" rx="330" ry="26" fill="#FFCB1F" opacity=".35"/>')}
  ${layer(1.7, `<g class="curtain cl"><path fill="#F0492A" d="M-420 -60H480C470 200 400 420 260 640H-420z"/><path fill="#C9341A" d="M330-60h50C370 240 300 460 190 640h-50C260 430 320 220 330-60zM180-60h50C225 240 180 460 90 640H40C140 420 180 220 180-60z"/></g>
    <g class="curtain cr"><path fill="#F0492A" d="M2020-60H1120c10 260 80 480 220 700h680z"/><path fill="#C9341A" d="M1270-60h-50c10 300 80 520 190 700h50C1340 430 1280 220 1270-60zM1420-60h-50c5 300 50 520 140 700h50C1460 420 1420 220 1420-60z"/></g>
    <path fill="#F0492A" d="M-60-90h1720V96c-90 44-180 44-270 0-90 44-180 44-270 0-90 44-180 44-270 0-90 44-180 44-270 0-90 44-180 44-270 0-90 44-180 44-270 0H-60z"/>`)}`);

// Promote: a lighthouse, and the boats it brings in
const boat = (x, y, s, c, n) => `<g class="boat" style="--b:${n}"><g transform="translate(${x} ${y}) scale(${s})"><path fill="${c}" d="M-60 0h120L38 34h-76z"/><path fill="#fff" d="M-4-8v-86l-48 86z"/><path fill="#FFCB1F" d="M6-8v-66l36 66z"/></g></g>`;
const promote = wrap('promote', `${sky('sk-promote', [[0, '#BCE0E6'], [0.5, '#BCE0E6'], [0.72, '#BCE0E6'], [0.8, '#BCE0E6']])}
  ${layer(0.3, '<path fill="#8CC7A6" d="M-60 520c160-60 300-70 460-40s280 20 420-10 420-50 840 40v60H-60z"/>')}
  ${layer(0.7, '<g class="beam"><path fill="#FFFFFF" opacity=".34" d="M1010 246L-300 40v330z"/><path fill="#FFFFFF" opacity=".34" d="M1010 246l1310-150v290z"/></g>')}
  ${layer(0.7, '<path fill="#10201A" d="M860 560c40-60 90-76 150-76s120 20 170 76z"/><path fill="#FFFFFF" d="M974 276h72l22 230H952z"/><path fill="#F0492A" d="M969 322h82l5 48h-92zM960 418h100l5 48H955z"/><path fill="#0A6B47" d="M960 262h100v16H960zM980 214h60v48h-60z"/><path fill="#FFFFFF" d="M990 222h40v40h-40z"/><path fill="#F0492A" d="M972 214l38-34 38 34z"/>')}
  ${layer(1, '<path fill="#12905F" d="M-60 548h1720v280H-60z"/><path fill="#FFFFFF" opacity=".55" d="M880 566h260v6H880zM920 584h180v6H920zM850 604h230v6H850zM960 624h120v6H960z"/>')}
  ${layer(1.2, boat(560, 560, 0.72, '#F0492A', 0) + boat(760, 590, 1, '#FFFFFF', 1))}
  ${layer(1.6, `<path fill="#0A6B47" d="M-60 640c120-20 240-20 360 0s240 20 360 0 240-20 360 0 240 20 360 0 200-20 280 0v180H-60z"/>${boat(520, 634, 1.25, '#FFCB1F', 2)}<path fill="#10201A" d="M-60 672c120-16 240-16 360 0s240 16 360 0 240-16 360 0 240 16 360 0 200-16 280 0v150H-60z"/>`)}`);

export const scenes = { plan, build, tell: create, sell: promote };

// The logo, drawn large: three bars grow out of an open book
export const fan = `<svg class="fan" viewBox="0 0 48 48" aria-hidden="true"><path class="bar" fill="#FFCB1F" style="--b:0" d="M8 21h8v11H8z"/><path class="bar" fill="#CFE8D6" style="--b:1" d="M20 13h8v19h-8z"/><path class="bar" fill="#F0492A" style="--b:2" d="M32 4h8v28h-8z"/><path fill="#fff" d="M3 35c8-3 16-2 21 3 5-5 13-6 21-3v7c-8-3-16-2-21 3-5-5-13-6-21-3z"/></svg>`;
