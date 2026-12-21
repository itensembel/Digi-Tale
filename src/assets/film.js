// The opening film: a market street. Scrolling follows one small bakery from a closed shutter to a busy counter.
import {
  BoxGeometry, CanvasTexture, ExtrudeGeometry, Shape, CapsuleGeometry, CircleGeometry, Color, ConeGeometry, CylinderGeometry, DirectionalLight, Float32BufferAttribute,
  Group, HemisphereLight, Mesh, MeshBasicMaterial, MeshLambertMaterial, PerspectiveCamera, PlaneGeometry, Scene, SphereGeometry,
  SRGBColorSpace, TorusGeometry, WebGLRenderer, PCFShadowMap, DoubleSide,
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
const back = (t) => { t = clamp(t) - 1; return 1 + 2.2 * t * t * t + 1.2 * t * t; };   // slight overshoot

const SUN = '#FFCB1F', ROAD = '#FBBD09', LEAF = '#0A6B47', LEAF2 = '#12905F', MINT = '#CFE8D6', WHITE = '#FFFFFF', INK = '#10201A', FLAG = '#F0492A', GLASS = '#BCE0E6', DULL = '#D9D6CB', WOOD = '#C97F3A', BREAD = '#E9A04B';

/* ---------- Many small shapes, one mesh ---------- */
class Kit {
  constructor() { this.parts = []; }
  add(geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute('uv');
    if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz);
    g.translate(x, y, z);
    const c = new Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
    g.setAttribute('color', new Float32BufferAttribute(a, 3));
    this.parts.push(g); return this;
  }
  // x is the centre, y the underside, z the front face
  box(w, h, d, color, x, y, z, rx, ry, rz) { return this.add(new BoxGeometry(w, h, d), color, x, y + h / 2, z - d / 2, rx, ry, rz); }
  mesh(cast = true) {
    const m = new Mesh(mergeGeometries(this.parts), new MeshLambertMaterial({ vertexColors: true, side: DoubleSide }));
    m.castShadow = cast; m.receiveShadow = true; return m;
  }
}

/* ---------- Painted boards ---------- */
const paint = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = Math.round(w * 170); c.height = Math.round(h * 170);
  const g = c.getContext('2d'); draw(g, c.width, c.height);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 8;
  const m = new Mesh(new PlaneGeometry(w, h), new MeshLambertMaterial({ map: t })); m.receiveShadow = true; return m;
};
const face = (g, size, weight = 800, stretch = 'expanded') => { g.font = `${weight} ${size}px "Anek Latin Variable", sans-serif`; if ('fontStretch' in g) g.fontStretch = stretch; };
const letters = (g, text, x, y, size, max) => { face(g, size); const w = g.measureText(text).width; if (w > max) face(g, size * max / w); g.fillText(text, x, y); };
const sign = (w, h, text, bg, fg) => paint(w, h, (g, W, H) => {
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.strokeStyle = fg; g.lineWidth = H * 0.045; g.strokeRect(H * 0.1, H * 0.1, W - H * 0.2, H * 0.8);
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; letters(g, text, W / 2, H * 0.55, H * 0.62, W - H * 0.6);
});

/* ---------- Street furniture ---------- */
const awning = (k, x, w, y, z, a, b, depth = 1.1) => {
  const n = Math.max(5, Math.round(w / 0.42)), s = w / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? b : a, cx = x - w / 2 + s * (i + 0.5);
    k.add(new BoxGeometry(s, 0.05, depth), c, cx, y - 0.22, z + depth / 2 - 0.04, 0.42);
    k.add(new CircleGeometry(s / 2, 10, Math.PI, Math.PI), c, cx, y - 0.45, z + depth - 0.07);
  }
};
const windowAt = (k, x, y, w, h, frame, open) => {
  k.box(w + 0.18, h + 0.18, 0.1, frame, x, y - 0.09, 0.07).box(w, h, 0.04, GLASS, x, y, 0.09).box(0.06, h, 0.05, frame, x, y, 0.12).box(w + 0.4, 0.09, 0.26, frame, x, y - 0.18, 0.24);
  if (open) k.box(w / 2, h, 0.05, open, x - w * 0.78, y, 0.18, 0, 0.35).box(w / 2, h, 0.05, open, x + w * 0.78, y, 0.18, 0, -0.35);
};
const tank = (k, x, y, z, s = 1) => k.add(new CylinderGeometry(0.42 * s, 0.46 * s, 0.9 * s, 18), INK, x, y + 0.7 * s, z).add(new CylinderGeometry(0.16 * s, 0.2 * s, 0.14 * s, 12), INK, x, y + 1.2 * s, z).box(1 * s, 0.25 * s, 1 * s, WHITE, x, y, z + 0.5 * s);
const plant = (k, x, z, s = 1, c = LEAF) => { k.add(new CylinderGeometry(0.2 * s, 0.14 * s, 0.34 * s, 12), FLAG, x, 0.32 * s, z); for (let i = 0; i < 7; i++) k.add(new ConeGeometry(0.07 * s, 0.6 * s, 5), c, x + Math.sin(i * 2.4) * 0.13 * s, 0.72 * s, z + Math.cos(i * 2.4) * 0.1 * s, Math.cos(i * 2.4) * 0.35, 0, -Math.sin(i * 2.4) * 0.45); };
const tree = (k, x, z, h) => { k.add(new CylinderGeometry(0.11, 0.17, h, 8), INK, x, h / 2, z); [[0, 0, 1], [-0.75, -0.35, 0.72], [0.8, -0.25, 0.78], [0.1, 0.75, 0.72]].forEach(([a, b, r], i) => k.add(new SphereGeometry(r * 1.05, 14, 10), i % 2 ? LEAF2 : LEAF, x + a, h + 0.4 + b, z)); };

function building(k, boards, { x, w, floors, wall, trim, text, bg, fg, a, b, goods, deep = 4 }) {
  const H = 3.1 + floors * 2.55;
  k.box(w, H, deep, wall, x, 0, 0);
  k.box(w + 0.16, 0.2, deep + 0.16, trim, x, H, 0.08).box(w - 0.1, 0.42, 0.12, wall, x, H + 0.2, 0.02);
  k.box(w - 0.7, 2.1, 0.05, INK, x, 0.15, 0.04);
  for (let i = 0; i < 3; i++) k.box(w - 1, 0.06, 0.24, trim === WHITE ? MINT : trim, x, 0.62 + i * 0.55, 0.26);
  const pal = goods || [FLAG, SUN, WHITE, LEAF2];
  for (let r = 0; r < 3; r++) for (let i = 0, n = Math.floor((w - 1.2) / 0.36); i < n; i++) {
    const v = (i * 7 + r * 5) % 4, gx = x - (n - 1) * 0.18 + i * 0.36;
    if (v === 3 && r) k.add(new SphereGeometry(0.13, 10, 8), pal[(i + r) % pal.length], gx, 0.82 + r * 0.55, 0.14);
    else k.box(0.2 + (v % 2) * 0.06, 0.24 + (v % 3) * 0.06, 0.16, pal[(i + r * 2) % pal.length], gx, 0.68 + r * 0.55, 0.22);
  }
  const sb = sign(w - 0.3, 0.72, text, bg, fg); sb.position.set(x, 2.82, 0.17); boards.add(sb);
  k.box(w - 0.24, 0.78, 0.12, fg, x, 2.43, 0.16);
  awning(k, x, w - 0.3, 2.5, 0.1, a, b);
  for (let f = 0; f < floors; f++) {
    const y = 3.95 + f * 2.55, n = w > 4.6 ? 3 : 2;
    for (let i = 0; i < n; i++) windowAt(k, x + (i - (n - 1) / 2) * (w / n), y, 0.72, 1.25, trim, f % 2 ? 0 : b);
  }
  return H;
}

/* ---------- People ---------- */
const person = ({ top, legs, hair = INK, skin = '#9A5B38', dress, bun, bag }) => {
  const k = new Kit();
  if (dress) k.add(new CylinderGeometry(0.17, 0.32, 1.02, 14), top, 0, 0.62, 0); else k.add(new CapsuleGeometry(0.075, 0.5, 3, 8), legs, -0.1, 0.36, 0).add(new CapsuleGeometry(0.075, 0.5, 3, 8), legs, 0.1, 0.36, 0).add(new CylinderGeometry(0.19, 0.25, 0.74, 14), top, 0, 0.98, 0);
  k.add(new SphereGeometry(0.2, 14, 8, 0, 6.3, 0, 1.6), top, 0, dress ? 1.12 : 1.33, 0);
  k.add(new CapsuleGeometry(0.058, 0.46, 3, 8), top, -0.27, 1.05, 0.03, 0, 0, -0.2).add(new CapsuleGeometry(0.058, 0.46, 3, 8), top, 0.27, 1.05, 0.03, 0, 0, 0.2);
  k.add(new CylinderGeometry(0.06, 0.06, 0.14, 8), skin, 0, 1.53, 0).add(new SphereGeometry(0.165, 16, 12), skin, 0, 1.72, 0);
  k.add(new SphereGeometry(0.182, 16, 10, 0, 6.3, 0, 1.75), hair, 0, 1.745, -0.022, -0.35);
  if (bun) k.add(new SphereGeometry(0.09, 10, 8), hair, 0, 1.78, -0.2);
  if (bag) k.box(0.3, 0.34, 0.12, bag, 0.36, 0.42, 0.08).add(new TorusGeometry(0.08, 0.014, 6, 12, Math.PI), bag, 0.36, 0.76, 0.02);
  return k.mesh();
};
const rickshaw = () => {
  const k = new Kit(), wheel = (x, z) => k.add(new CylinderGeometry(0.27, 0.27, 0.14, 18), INK, x, 0.27, z, Math.PI / 2).add(new CylinderGeometry(0.11, 0.11, 0.16, 12), WHITE, x, 0.27, z, Math.PI / 2);
  const side = (depth, color, pts) => { const p = new Shape(); pts.forEach((q, i) => i ? (q.length > 2 ? p.quadraticCurveTo(...q) : p.lineTo(...q)) : p.moveTo(...q)); k.add(new ExtrudeGeometry(p, { depth, bevelEnabled: false, curveSegments: 8 }), color, 0, 0, -depth / 2); };
  k.box(1.3, 0.75, 0.96, INK, -0.35, 0.86, 0.48);
  side(1.12, LEAF, [[-1.12, 0.3], [-1.12, 0.88], [0.42, 0.88], [0.5, 0.5], [0.92, 0.5], [1.02, 0.94], [1.42, 0.94, 1.52, 0.45], [1.5, 0.3]]);
  side(1.18, SUN, [[-1.14, 0.86], [-1.14, 1.55], [-1.12, 1.98, -0.68, 1.98], [0.5, 1.98], [0.84, 1.98, 0.92, 1.72], [1.1, 0.92], [1.02, 0.92], [0.8, 1.68], [-0.5, 1.68], [-0.5, 0.86]]);
  k.box(0.05, 0.8, 0.98, GLASS, 0.93, 0.92, 0.49, 0, 0, 0.24);
  k.add(new CylinderGeometry(0.11, 0.11, 0.08, 14), WHITE, 1.45, 0.62, 0, 0, 0, Math.PI / 2);
  wheel(-0.62, 0.52); wheel(-0.62, -0.52); wheel(1.12, 0);
  return k.mesh();
};

/* ---------- The street ---------- */
function buildStreet() {
  const street = new Group(), boards = new Group(), k = new Kit();
  const row = [
    { x: -30, w: 4.6, floors: 1, wall: MINT, trim: LEAF, text: 'Hardware', bg: SUN, fg: INK, a: LEAF, b: WHITE },
    { x: -25.2, w: 4.6, floors: 2, wall: FLAG, trim: WHITE, text: 'Opticals', bg: WHITE, fg: FLAG, a: SUN, b: WHITE },
    { x: 25.4, w: 4.6, floors: 1, wall: FLAG, trim: WHITE, text: 'Music', bg: SUN, fg: INK, a: SUN, b: WHITE },
    { x: 30.2, w: 4.6, floors: 2, wall: WHITE, trim: LEAF, text: 'Stationery', bg: LEAF, fg: WHITE, a: LEAF, b: WHITE },
    { x: -20.4, w: 4.6, floors: 1, wall: WHITE, trim: LEAF, text: 'Cycle Works', bg: LEAF, fg: WHITE, a: LEAF, b: WHITE },
    { x: -15.6, w: 4.8, floors: 2, wall: LEAF2, trim: WHITE, text: 'Book House', bg: SUN, fg: INK, a: SUN, b: WHITE },
    { x: -10.8, w: 4.6, floors: 1, wall: FLAG, trim: WHITE, text: 'Tailor', bg: WHITE, fg: FLAG, a: WHITE, b: FLAG },
    { x: -6, w: 4.8, floors: 2, wall: MINT, trim: LEAF, text: 'Flowers', bg: LEAF, fg: SUN, a: LEAF, b: WHITE, goods: [FLAG, WHITE, SUN, FLAG] },
    { x: 6, w: 4.8, floors: 1, wall: LEAF, trim: WHITE, text: 'Tea Stall', bg: WHITE, fg: LEAF, a: SUN, b: WHITE },
    { x: 10.9, w: 4.8, floors: 2, wall: WHITE, trim: FLAG, text: 'Sweets', bg: FLAG, fg: WHITE, a: FLAG, b: WHITE, goods: [SUN, WHITE, BREAD, FLAG] },
    { x: 15.8, w: 4.8, floors: 1, wall: MINT, trim: INK, text: 'Studio', bg: INK, fg: SUN, a: INK, b: WHITE },
    { x: 20.6, w: 4.6, floors: 2, wall: LEAF2, trim: WHITE, text: 'Jewellers', bg: WHITE, fg: LEAF, a: WHITE, b: LEAF },
  ];
  row.forEach((r) => building(k, boards, r));
  // Ground: road, kerb and pavement
  k.add(new PlaneGeometry(160, 60), ROAD, 0, 0, 20, -Math.PI / 2);
  k.box(120, 0.14, 2.6, WHITE, 0, 0, 2.6); for (let i = -30; i < 30; i++) k.box(1, 0.142, 0.16, i % 2 ? INK : SUN, i * 2, 0, 2.62);
  // Roofs, trees and lamps
  tank(k, -5, 8.4, -1.6); tank(k, -16.6, 8.4, -1.6); tank(k, 12, 8.4, -1.6, 1.1); tank(k, 20, 8.4, -1.6); tank(k, -11.6, 5.85, -1.6); tank(k, 16.8, 5.85, -1.8);
  tree(k, -8.5, 1.9, 3.1); tree(k, 8.45, 1.9, 2.8); tree(k, -18, 1.9, 2.7); tree(k, 18.2, 1.9, 3);
  plant(k, -3.5, 1.1, 1.2); plant(k, 3.35, 1.1, 1.2); plant(k, 13.3, 1.2, 1.2); plant(k, -13.2, 1.2, 1.2);
  [-13.1, 13.3].forEach((x) => { k.add(new CylinderGeometry(0.05, 0.07, 5.2, 8), INK, x, 2.6, 2.1).add(new SphereGeometry(0.24, 14, 10), WHITE, x, 5.3, 2.1); });
  // Bunting between the first floors
  for (let s = 0; s < 6; s++) for (let i = 0; i < 12; i++) {
    const t = i / 12, x = mix(-24 + s * 8, -16 + s * 8, t), y = 7.1 - Math.sin(t * Math.PI) * 0.9;
    if (Math.abs(x) > 4) k.add(new ConeGeometry(0.17, 0.36, 3), [FLAG, WHITE, LEAF][i % 3], x, y, 2.3, Math.PI);
  }

  /* The bakery: an open shell with things that change */
  const W = 5.4, wall = new Kit(), bakery = new Group();
  wall.box(0.62, 3.1, 4, WHITE, -W / 2 + 0.31, 0, 0).box(0.62, 3.1, 4, WHITE, W / 2 - 0.31, 0, 0).box(W, 0.95, 4, WHITE, 0, 2.3, 0).box(W, 2.75, 4, WHITE, 0, 3.1, 0);
  const wallMat = wall.mesh(); wallMat.material.color.set(DULL);
  k.box(W - 1.2, 2.3, 0.1, SUN, 0, 0, -1.9).box(W, 0.1, 4, WHITE, 0, 0, 0).box(W + 0.16, 0.2, 4.16, LEAF, 0, 5.85, 0.08);
  [-1.5, 0, 1.5].forEach((x) => windowAt(k, x, 3.95, 0.78, 1.25, LEAF, LEAF2));
  for (let r = 0; r < 3; r++) { k.box(W - 1.5, 0.06, 0.4, WOOD, 0, 0.75 + r * 0.52, -1.4); for (let i = 0; i < 10; i++) k.add(new CapsuleGeometry(0.1, r === 1 ? 0.04 : 0.16, 4, 10), i % 3 ? BREAD : WOOD, -1.75 + i * 0.39, 0.9 + r * 0.52, -1.55, 0, 0, Math.PI / 2); }
  k.box(3.1, 0.92, 0.7, LEAF, -0.45, 0.1, -0.35).box(3.3, 0.08, 0.84, WHITE, -0.45, 1.02, -0.28);
  for (let i = 0; i < 6; i++) k.add(new SphereGeometry(0.14, 12, 8, 0, 6.3, 0, 1.6), BREAD, -1.65 + i * 0.42, 1.1, -0.62);
  const shutter = new Group(), sk = new Kit();
  for (let i = 0; i < 17; i++) sk.box(W - 1.2, 0.137, 0.07, i % 2 ? '#B9BDB4' : '#A4A99F', 0, -(i + 1) * 0.1353, i % 2 ? 0.02 : 0);
  shutter.add(sk.mesh()); shutter.position.set(0, 2.3, -0.12);
  const brand = new Group(), board = new Kit(); board.box(W - 0.3, 0.98, 0.16, INK, 0, -0.49, 0.08);
  const named = sign(W - 0.42, 0.86, 'The Daily Bakery', FLAG, WHITE), blank = paint(W - 0.42, 0.86, (g, w, h) => { g.fillStyle = '#ECEAE2'; g.fillRect(0, 0, w, h); g.fillStyle = '#C9C6BA'; g.fillRect(w * 0.12, h * 0.42, w * 0.5, h * 0.08); g.fillRect(w * 0.7, h * 0.56, w * 0.16, h * 0.06); });
  named.position.z = -0.085; named.rotation.x = Math.PI; blank.position.z = 0.085; brand.add(board.mesh(), named, blank); brand.position.set(0, 2.82, 0.24);
  const ak = new Kit(); awning(ak, 0, W - 0.4, 0, 0, FLAG, WHITE, 1.25); const shade = ak.mesh(); shade.position.set(0, 2.36, 0.12);
  bakery.add(wallMat, shutter, brand, shade);

  /* A phone showing the bakery's website */
  const phone = new Group(), pk = new Kit(); pk.box(1.36, 2.7, 0.14, INK, 0, 0, 0.07);
  const screen = paint(1.2, 2.52, (g, w, h) => {
    g.fillStyle = WHITE; g.fillRect(0, 0, w, h); g.fillStyle = FLAG; g.fillRect(0, 0, w, h * 0.13);
    g.fillStyle = WHITE; g.textBaseline = 'middle'; letters(g, 'The Daily Bakery', w * 0.07, h * 0.075, 22, w * 0.7);
    g.fillStyle = SUN; g.fillRect(0, h * 0.13, w, h * 0.36);
    g.fillStyle = BREAD; [[0.32, 0.36], [0.6, 0.33], [0.46, 0.4]].forEach(([x, y]) => { g.beginPath(); g.ellipse(w * x, h * y, w * 0.2, h * 0.055, -0.25, 0, 7); g.fill(); g.strokeStyle = WOOD; g.lineWidth = 4; for (let i = -1; i < 2; i++) { g.beginPath(); g.moveTo(w * x + i * 18 - 6, h * y - 11); g.lineTo(w * x + i * 18 + 6, h * y + 11); g.stroke(); } });
    g.fillStyle = INK; letters(g, 'Fresh bread,', w * 0.07, h * 0.565, 26, w * 0.8); letters(g, 'every morning.', w * 0.07, h * 0.625, 26, w * 0.86);
    g.fillStyle = LEAF; g.fillRect(w * 0.07, h * 0.7, w * 0.86, h * 0.09); g.fillStyle = WHITE; g.textAlign = 'center'; letters(g, 'Order now', w / 2, h * 0.75, 21, w);
    g.fillStyle = MINT; g.fillRect(w * 0.07, h * 0.83, w * 0.4, h * 0.13); g.fillRect(w * 0.53, h * 0.83, w * 0.4, h * 0.13);
  });
  screen.position.set(0, 1.35, 0.075); phone.add(pk.mesh(), screen); phone.position.set(3.55, 0.14, 1.75); phone.rotation.y = -0.2;

  /* A map pin, and the hoarding on the next roof */
  const pin = new Group(), nk = new Kit(); nk.add(new SphereGeometry(0.62, 24, 18), FLAG, 0, 1.35, 0).add(new ConeGeometry(0.555, 1.15, 24, 1, true), FLAG, 0, 0.555, 0, Math.PI).add(new CylinderGeometry(0.27, 0.27, 0.1, 24), WHITE, 0, 1.38, 0.59, Math.PI / 2);
  pin.add(nk.mesh()); pin.position.set(0, 6.2, 0);
  const poster = new Group(), hk = new Kit();
  [-1.6, 0, 1.6].forEach((x) => hk.box(0.12, 1.2, 0.12, INK, x, 0, -0.1)); hk.box(5, 2.5, 0.16, INK, 0, 1.1, -0.02);
  const before = paint(4.8, 2.3, (g, w, h) => { g.fillStyle = WHITE; g.fillRect(0, 0, w, h); g.fillStyle = LEAF; g.textAlign = 'center'; g.textBaseline = 'middle'; letters(g, 'Your story', w / 2, h * 0.37, 100, w * 0.86); letters(g, 'goes here', w / 2, h * 0.68, 100, w * 0.86); });
  const after = paint(4.8, 2.3, (g, w, h) => { g.fillStyle = FLAG; g.fillRect(0, 0, w, h); g.fillStyle = WHITE; g.textAlign = 'center'; g.textBaseline = 'middle'; letters(g, 'Fresh bread,', w / 2, h * 0.33, 92, w * 0.86); letters(g, 'every morning.', w / 2, h * 0.6, 92, w * 0.9); g.fillStyle = SUN; letters(g, 'The Daily Bakery', w / 2, h * 0.84, 38, w); });
  before.position.set(0, 2.35, 0.01); after.position.set(0, 2.35, 0.03); poster.add(hk.mesh(), before, after); poster.position.set(6, 6.1, -0.7);

  const crowd = [
    [{ top: FLAG, dress: 1, bun: 1, bag: SUN }, -1.5, 1.05, -13, 2.7], [{ top: WHITE, legs: INK }, -0.55, 1.25, -11, 2.9], [{ top: LEAF2, legs: WHITE, bag: WHITE }, 0.6, 1, 12, -2.8],
    [{ top: SUN, dress: 1, skin: '#7B4527' }, -2.7, 1.5, -15, 1.9], [{ top: INK, legs: LEAF, hair: '#5B3A22' }, 1.7, 1.5, 14, -2.1], [{ top: MINT, dress: 1, bun: 1 }, 2.45, 1.15, 16, -1.8], [{ top: LEAF, legs: DULL }, -3.75, 1.7, -18, 1.6],
  ].map(([look, x, z, from, turn], i) => { const m = person(look); m.position.set(from, 0.14, z + 0.55); return { m, x, from, turn, i }; });
  const baker = person({ top: WHITE, legs: INK, hair: WHITE }); baker.position.set(1.65, 0.1, -0.7);
  const walkers = [[{ top: SUN, legs: INK }, -9, 2.1, 0.5], [{ top: FLAG, dress: 1, bag: WHITE }, 9.5, 1.7, -0.42]].map(([l, x, z, v]) => { const m = person(l); m.position.set(x, 0.14, z); m.rotation.y = v > 0 ? 1.35 : -1.35; return { m, v }; });
  const auto = rickshaw(); auto.position.set(-14, 0, 5);
  const kites = [[-16.2, 12.6, FLAG], [16.4, 13.4, LEAF], [-13.6, 10.9, WHITE]].map(([x, y, c], i) => { const kk = new Kit(); kk.add(new PlaneGeometry(0.85, 0.85), c, 0, 0, 0, 0, 0, Math.PI / 4).add(new PlaneGeometry(0.05, 1), INK, 0, 0, 0.01).add(new ConeGeometry(0.14, 0.3, 3), c, 0, -0.7, 0); const m = kk.mesh(false); m.position.set(x, y, -3); m.receiveShadow = false; return { m, x, y, i }; });
  street.add(k.mesh(), boards, bakery, phone, pin, poster, baker, auto, ...crowd.map((c) => c.m), ...walkers.map((c) => c.m), ...kites.map((c) => c.m));

  const dull = new Color(DULL), full = new Color(MINT);
  // at: 0 street, 1 closed shop, 2 identity, 3 online, 4 found, 5 busy
  const pose = (at, time, idle) => {
    const s2 = at - 1, s3 = at - 2, s4 = at - 3, s5 = at - 4;
    brand.rotation.x = ease((s2 - 0.1) / 0.6) * Math.PI;
    wallMat.material.color.copy(dull).lerp(full, ease(s2 * 1.4));
    shade.scale.set(1, 1, Math.max(0.02, back((s2 - 0.45) / 0.55))); shade.visible = s2 > 0.45;
    shutter.scale.y = Math.max(0.035, 1 - ease(s3 / 0.65));
    phone.position.y = mix(-3, 0.14, back((s3 - 0.3) / 0.7)); phone.visible = s3 > 0.3;
    const drop = back((s4 - 0.1) / 0.6); pin.visible = s4 > 0.1; pin.position.y = mix(14, 6.3, drop) + Math.sin(time * 1.8) * 0.07 * drop; pin.rotation.y = Math.sin(time * 0.9) * 0.25;
    poster.visible = s4 > 0.05 && !idle; poster.scale.y = Math.max(0.01, back((s4 - 0.05) / 0.4));
    after.scale.x = Math.max(0.001, ease((s4 - 0.35) / 0.5)); after.position.x = -2.4 * (1 - after.scale.x);
    baker.visible = s3 > 0.2;
    for (const c of crowd) {
      const t = clamp((s5 - 0.02 - c.i * 0.035) / 0.72), p = 1 - (1 - t) ** 2, going = t < 1 && t > 0;
      c.m.visible = t > 0; c.m.position.x = mix(c.from, c.x, p);
      c.m.position.y = 0.14 + (going ? Math.abs(Math.sin(p * 26 + c.i)) * 0.07 : 0); c.m.rotation.y = going ? (c.from < 0 ? 1.4 : -1.4) : mix(c.turn, c.turn + Math.sin(time * 0.6 + c.i) * 0.2, 1);
      c.m.rotation.z = going ? Math.sin(p * 26 + c.i) * 0.05 : 0;
    }
    for (const w of walkers) { w.m.visible = at < 1.2 || idle; w.m.position.x += w.v * 0.016; if (w.m.position.x > 13) w.m.position.x = -13; if (w.m.position.x < -13) w.m.position.x = 13; w.m.position.y = 0.14 + Math.abs(Math.sin(w.m.position.x * 4)) * 0.05; }
    auto.visible = at < 0.9 || idle; auto.position.x = ((time * 1.9 + 9) % 44) - 22; auto.position.y = Math.abs(Math.sin(time * 9)) * 0.02;
    for (const c of kites) { c.m.visible = !idle; c.m.position.set(c.x + Math.sin(time * 0.5 + c.i * 2) * 0.7, c.y + Math.sin(time * 0.8 + c.i) * 0.35, -3); c.m.rotation.z = Math.sin(time * 0.7 + c.i * 2) * 0.28; }
  };
  return { street, pose };
}

/* ---------- Shots. H and W: how much of the street must fit. g: height of the ground line on screen. x: subject. d: camera slide ---------- */
const SHOTS = [
  { H: 20.5, W: 9, g: 0.085, x: 0, d: 0, y: 3 },
  { H: 7.4, W: 6.4, g: 0.36, x: 0, d: -2.6, y: 1.9 },
  { H: 7, W: 6.2, g: 0.36, x: 0, d: 2.4, y: 2.1 },
  { H: 7.6, W: 7.2, g: 0.36, x: 0.9, d: -1.8, y: 1.7 },
  { H: 15.4, W: 11, g: 0.33, x: 2.2, d: 2.6, y: 4.2 },
  { H: 7.8, W: 7.6, g: 0.36, x: 0, d: -1, y: 2 },
];
const HEADS = { services: { H: 23.5, W: 9, g: 0.07, x: -8.4, d: 2, y: 3 }, about: { H: 23.5, W: 9, g: 0.07, x: 10.9, d: -2, y: 3 } };
const FOV = 24, VIS = 2 * Math.tan((FOV / 2) * Math.PI / 180);

function start(root) {
  const canvas = root.querySelector('canvas'), stage = canvas.parentElement, headShot = HEADS[root.dataset.shot];
  let gl;
  try { gl = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { root.classList.add('flat'); return; }
  gl.shadowMap.enabled = true; gl.shadowMap.autoUpdate = false; gl.shadowMap.type = PCFShadowMap;
  const scene = new Scene(), cam = new PerspectiveCamera(FOV, 1, 1, 200);
  scene.background = new Color(SUN);
  const sun = new DirectionalLight('#FFFFFF', 2.35), sky = new HemisphereLight('#FFFFFF', '#FFF2D0', 1.8);
  sun.castShadow = true; sun.shadow.mapSize.set(3072, 1536); sun.shadow.normalBias = 0.03; sun.shadow.radius = 2;
  Object.assign(sun.shadow.camera, { near: 1, far: 60, left: -25, right: 25, top: 14, bottom: -8 });
  const { street, pose } = buildStreet();
  scene.add(street, sun, sun.target, sky);

  let W, H, top = 0, dpr = Math.min(devicePixelRatio || 1, 2);
  const size = () => { W = stage.clientWidth; H = stage.clientHeight; top = root.getBoundingClientRect().top + scrollY; gl.setPixelRatio(dpr); gl.setSize(W, H, false); };
  size(); new ResizeObserver(size).observe(stage);

  const scenes = [...root.querySelectorAll('[data-scene]')], steps = scenes.length - 1, flood = root.querySelector('.flood');
  let mx = 0, cx = 0, at = headShot ? 5 : 0, born = performance.now(), last = born, slow = 0, tick = 0, seen = false;
  addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') mx = e.clientX / innerWidth - 0.5; }, { passive: true });

  const frame = (ms) => {
    requestAnimationFrame(frame);
    const y = scrollY;
    if (y > top + root.offsetHeight || document.hidden) { last = ms; return; }
    const dt = (ms - last) / 1000; last = ms;
    // If a device struggles, lower the resolution rather than the motion
    if (seen && dt > 0.03 && dt < 0.4) { if (++slow > 45 && dpr > 0.9) { dpr = Math.max(0.85, dpr * 0.75); slow = 0; size(); } } else slow = Math.max(0, slow - 0.5);
    const d = Math.min(dt, 0.05), time = (ms - born) / 1000;
    const raw = headShot ? 0 : clamp((y - top) / (innerHeight * 0.8), 0, steps + 0.9), k = Math.floor(raw);
    const goal = headShot ? 5 : Math.min(steps, k + ease((raw - k - 0.2) / 0.66));     // each shot settles before the next begins
    at += (goal - at) * (1 - Math.exp(-d * 7)); cx += (mx - cx) * (1 - Math.exp(-d * 2.5));

    const i = Math.min(SHOTS.length - 2, Math.floor(at)), f = at - i, v = (n) => headShot ? headShot[n] : mix(SHOTS[i][n], SHOTS[i + 1][n], f);
    const a = W / H, intro = 1 - ease(time / 2.6), hVis = Math.max(v('H') * (headShot && a < 0.86 ? 1.2 : 1), v('W') / a) * (1 + intro * 0.35), wVis = hVis * a;
    const camY = v('y'), slide = v('d') + cx * 2.4 - intro * 5;
    cam.aspect = a; cam.position.set(v('x') + slide, camY, hVis / VIS);
    // The lens is shifted, not tilted, so buildings stay upright like an architect's photograph
    cam.setViewOffset(W, H, -(slide / wVis) * W, -(0.5 - v('g') - camY / hVis) * H, W, H);
    sun.target.position.set(v('x'), 2, 0); sun.position.set(v('x') - 11, 17, 17);
    pose(at, time, !!headShot);
    if (tick++ % 2 === 0) gl.shadowMap.needsUpdate = true;
    gl.render(scene, cam);

    if (!headShot) {
      scenes.forEach((el, n) => el.classList.toggle('on', n === Math.min(steps, Math.floor(raw + 0.4))));   // one caption is always on screen
      if (flood) flood.style.opacity = ease((raw - steps - 0.45) / 0.45).toFixed(3);
      root.style.setProperty('--p', clamp(raw / steps).toFixed(4));
    }
    if (!seen) { seen = true; root.classList.add('live'); }
  };
  requestAnimationFrame(frame);
}

const root = document.querySelector('[data-film]');
if (root && document.documentElement.classList.contains('motion'))
  Promise.race([document.fonts.load('800 60px "Anek Latin Variable"'), new Promise((r) => setTimeout(r, 2000))]).then(() => start(root));
