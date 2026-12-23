// Un mundo de bloques en 3D, como un juego de bloques: cajas con la luz del sol, sombras en el suelo, niebla de
// distancia, caras dibujadas y muñecos cúbicos articulados (k.muneco). Todo se mete en una lista de cajas y
// k.pinta3d(g, cam, cajas, opciones) lo dibuja de lejos a cerca con la cámara de siempre (k.mira, k.ruta).
//
//   const cajas = [];
//   k.caja(cajas, { pos: [0, 5, 0], tam: [10, 10, 10], color: "#d9c7a3", deco: { frente: k.ventanas() }, teja: 2.5 });
//   k.muneco(cajas, { pos: [0, 0, 8], rumbo: 0, cara: "susto", ropa: k.ROPAS.protagonista, pose: k.poseCorre(t * 8) });
//   k.pinta3d(g, cam, cajas, { cielo: k.CIELOS.dia, suelo: { y: 0, color: "#7bb661" } });
//
// Unidades: un muñeco mide 5,2 de alto (como una persona de 1,75 m: 1 unidad ≈ 34 cm).
import { azar } from "./base.js";
import { CX, CY, F } from "./camara.js";

// ── matrices 3×3 (filas) ─────────────────────────────────────────────────────────────────────────────
export const M_ID = [1, 0, 0, 0, 1, 0, 0, 0, 1];
export const mulM = (A, B) => [
  A[0] * B[0] + A[1] * B[3] + A[2] * B[6], A[0] * B[1] + A[1] * B[4] + A[2] * B[7], A[0] * B[2] + A[1] * B[5] + A[2] * B[8],
  A[3] * B[0] + A[4] * B[3] + A[5] * B[6], A[3] * B[1] + A[4] * B[4] + A[5] * B[7], A[3] * B[2] + A[4] * B[5] + A[5] * B[8],
  A[6] * B[0] + A[7] * B[3] + A[8] * B[6], A[6] * B[1] + A[7] * B[4] + A[8] * B[7], A[6] * B[2] + A[7] * B[5] + A[8] * B[8],
];
// Girar alrededor del eje vertical: con a = 0 lo de delante mira a +z; con a mira hacia (sen a, 0, cos a).
export const rotY = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; };
// Inclinar hacia delante (a > 0: lo de abajo va hacia delante, como levantar un brazo).
export const rotX = (a) => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; };
// Abrir hacia un lado.
export const rotZ = (a) => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
export const aplica = (M, v) => [M[0] * v[0] + M[1] * v[1] + M[2] * v[2], M[3] * v[0] + M[4] * v[1] + M[5] * v[2], M[6] * v[0] + M[7] * v[1] + M[8] * v[2]];
const suma = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

// ── colores ──────────────────────────────────────────────────────────────────────────────────────────
const cacheRgb = new Map();
export function rgbDe(c) {
  if (Array.isArray(c)) return c;
  let r = cacheRgb.get(c);
  if (!r) {
    const h = c.replace("#", "");
    const n = h.length === 3 ? h.split("").map((x) => x + x).join("") : h;
    r = [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
    cacheRgb.set(c, r);
  }
  return r;
}
const css = (r, a = 1) => (a >= 1 ? `rgb(${r[0] | 0},${r[1] | 0},${r[2] | 0})` : `rgba(${r[0] | 0},${r[1] | 0},${r[2] | 0},${a})`);

// Cielos y luces listos: arriba, horizonte, niebla (el color de lo lejano), sol (dirección hacia la luz), su color,
// la luz ambiente y la fuerza de las sombras.
export const CIELOS = {
  dia: { arriba: "#3f8fe0", horizonte: "#cfe8fb", niebla: "#c9e1f3", sol: [-0.45, 0.78, 0.43], luz: [255, 247, 232], ambiente: 0.6, sombra: 0.3, nubes: true },
  tarde: { arriba: "#3a5ba8", horizonte: "#ffc58a", niebla: "#f2c49a", sol: [-0.7, 0.35, 0.6], luz: [255, 214, 170], ambiente: 0.55, sombra: 0.34, nubes: true },
  noche: { arriba: "#060b1f", horizonte: "#1c2a55", niebla: "#121a36", sol: [0.3, 0.8, 0.5], luz: [150, 175, 255], ambiente: 0.42, sombra: 0.2, nubes: false, estrellas: true },
  alarma: { arriba: "#1a0306", horizonte: "#6a1018", niebla: "#3a0a10", sol: [0.4, 0.8, 0.45], luz: [255, 120, 110], ambiente: 0.5, sombra: 0.25, nubes: false },
  interior: { arriba: "#20242c", horizonte: "#3a404c", niebla: "#2a2f38", sol: [-0.35, 0.85, 0.4], luz: [255, 240, 220], ambiente: 0.62, sombra: 0.22, nubes: false },
  sala: { arriba: "#02060c", horizonte: "#06182a", niebla: "#041222", sol: [0.2, 0.9, 0.35], luz: [140, 210, 255], ambiente: 0.5, sombra: 0.25, nubes: false },
};

// ── las cajas ────────────────────────────────────────────────────────────────────────────────────────
// o: { pos (centro, o el pivote si hay `centro`), tam: [ancho, alto, fondo], M (giro 3×3) o rumbo, centro (dónde
//      queda el centro respecto al pivote, en las medidas de la caja ya girada), color o colores por cara
//      { arriba, abajo, frente, atras, izq, der }, emite (0-1: brilla con luz propia), deco { cara: (g, w, h, i, j) },
//      teja (parte las caras grandes en trozos de este tamaño: para ventanas y para que se ordene bien),
//      sombra (true), borde (true), al (transparencia, 1) }
export function caja(lista, o) {
  const M = o.M || (o.rumbo ? rotY(o.rumbo) : M_ID);
  const T = o.centro ? suma(o.pos, aplica(M, o.centro)) : o.pos;
  lista.push({ T, M, s: o.tam, c: o.color || "#cccccc", cs: o.colores || null, emite: o.emite || 0, deco: o.deco || null, teja: o.teja || 0, sombra: o.sombra !== false, borde: o.borde !== false, al: o.al ?? 1 });
  return lista;
}

// Las seis caras, en local (medias medidas w, h, d): normal y esquinas en orden arriba-izq, arriba-der, abajo-der,
// abajo-izq, vistas desde fuera (así una deco se dibuja derecha).
const CARAS = {
  frente: { n: [0, 0, 1], p: (w, h, d) => [[-w, h, d], [w, h, d], [w, -h, d], [-w, -h, d]], ejes: [0, 1] },
  atras: { n: [0, 0, -1], p: (w, h, d) => [[w, h, -d], [-w, h, -d], [-w, -h, -d], [w, -h, -d]], ejes: [0, 1] },
  der: { n: [1, 0, 0], p: (w, h, d) => [[w, h, d], [w, h, -d], [w, -h, -d], [w, -h, d]], ejes: [2, 1] },
  izq: { n: [-1, 0, 0], p: (w, h, d) => [[-w, h, -d], [-w, h, d], [-w, -h, d], [-w, -h, -d]], ejes: [2, 1] },
  arriba: { n: [0, 1, 0], p: (w, h, d) => [[-w, h, -d], [w, h, -d], [w, h, d], [-w, h, d]], ejes: [0, 2] },
  abajo: { n: [0, -1, 0], p: (w, h, d) => [[-w, -h, d], [w, -h, d], [w, -h, -d], [-w, -h, -d]], ejes: [0, 2] },
};
const NOMBRES = Object.keys(CARAS);

// ── la cámara por dentro ─────────────────────────────────────────────────────────────────────────────
const CERCA = 0.12;
const enCam = (cam, P) => { const dx = P[0] - cam.p[0], dy = P[1] - cam.p[1], dz = P[2] - cam.p[2], e = cam.e; return [dx * e.r[0] + dy * e.r[1] + dz * e.r[2], dx * e.u[0] + dy * e.u[1] + dz * e.u[2], dx * e.f[0] + dy * e.f[1] + dz * e.f[2]]; };
// Recorta un polígono (en coordenadas de cámara) por delante del plano cercano y lo proyecta.
function aPantalla(pc) {
  let out = pc;
  if (pc.some((p) => p[2] < CERCA)) {
    out = [];
    for (let i = 0; i < pc.length; i++) {
      const a = pc[i], b = pc[(i + 1) % pc.length], ina = a[2] >= CERCA, inb = b[2] >= CERCA;
      if (ina) out.push(a);
      if (ina !== inb) { const u = (CERCA - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, CERCA]); }
    }
    if (out.length < 3) return null;
  }
  return out.map((p) => [CX + (F * p[0]) / p[2], CY - (F * p[1]) / p[2]]);
}
function camino(g, pts) { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]); g.closePath(); }

// Dónde queda el horizonte en la imagen (y), o null si la cámara mira tan abajo o tan arriba que no se ve.
export function horizonte(cam) {
  const f = cam.e.f, h = Math.hypot(f[0], f[2]);
  if (h < 1e-3) return f[1] < 0 ? -1e5 : 1e5;
  const P = [cam.p[0] + (f[0] / h) * 1e6, cam.p[1], cam.p[2] + (f[2] / h) * 1e6], c = enCam(cam, P);
  return CY - (F * c[1]) / c[2];
}

// ── el cielo y el suelo ──────────────────────────────────────────────────────────────────────────────
const nubesBase = (() => { const r = azar(77), n = []; for (let i = 0; i < 26; i++) { const a = r() * Math.PI * 2, d = 900 + r() * 900; n.push({ x: Math.sin(a) * d, z: Math.cos(a) * d, y: 160 + r() * 220, s: 40 + r() * 60, k: 3 + Math.floor(r() * 4), sem: i }); } return n; })();
const estrellasBase = (() => { const r = azar(91), n = []; for (let i = 0; i < 260; i++) { const a = r() * Math.PI * 2, b = 0.05 + r() * 1.4; n.push([Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a), 0.6 + r() * 1.8, r()]); } return n; })();

export function cielo3d(g, cam, C = CIELOS.dia, t = 0) {
  const hy = horizonte(cam);
  const gr = g.createLinearGradient(0, Math.min(hy, 1900) - 1500, 0, Math.min(hy, 1900) + 40);
  gr.addColorStop(0, C.arriba); gr.addColorStop(1, C.horizonte);
  g.fillStyle = gr; g.fillRect(0, 0, 1080, 1920);
  if (C.estrellas) {
    g.fillStyle = "#ffffff";
    for (const [x, y, z, s, b] of estrellasBase) {
      const c = enCam(cam, [cam.p[0] + x * 1e4, cam.p[1] + y * 1e4, cam.p[2] + z * 1e4]);
      if (c[2] < 1) continue;
      const X = CX + (F * c[0]) / c[2], Y = CY - (F * c[1]) / c[2];
      if (X < -5 || X > 1085 || Y < -5 || Y > 1925) continue;
      g.globalAlpha = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.3 + b * 20));
      g.fillRect(X, Y, s, s);
    }
    g.globalAlpha = 1;
  }
  if (C.nubes) {
    for (const nb of nubesBase) {
      const c = enCam(cam, [cam.p[0] * 0.2 + nb.x, nb.y, cam.p[2] * 0.2 + nb.z]);
      if (c[2] < 5) continue;
      const X = CX + (F * c[0]) / c[2], Y = CY - (F * c[1]) / c[2], S = (F * nb.s) / c[2];
      if (X < -S * 3 || X > 1080 + S * 3 || Y < -S * 2 || Y > 1920 + S) continue;
      const r = azar(nb.sem);
      for (let i = 0; i < nb.k; i++) {
        const ox = (i - (nb.k - 1) / 2) * S * 0.75 + (r() - 0.5) * S * 0.3, oy = -r() * S * 0.45, rr = S * (0.55 + r() * 0.35);
        const gg = g.createRadialGradient(X + ox - rr * 0.3, Y + oy - rr * 0.35, rr * 0.1, X + ox, Y + oy, rr);
        gg.addColorStop(0, "rgba(255,255,255,0.97)"); gg.addColorStop(0.75, "rgba(246,250,255,0.95)"); gg.addColorStop(1, "rgba(214,228,245,0.9)");
        g.fillStyle = gg; g.beginPath(); g.arc(X + ox, Y + oy, rr, 0, Math.PI * 2); g.fill();
      }
    }
  }
  return hy;
}

function suelo3d(g, cam, s, C, hy) {
  const R = s.radio || 6000, y = s.y || 0, x0 = cam.p[0], z0 = cam.p[2];
  const pc = [[x0 - R, y, z0 - R], [x0 + R, y, z0 - R], [x0 + R, y, z0 + R], [x0 - R, y, z0 + R]].map((P) => enCam(cam, P));
  const pts = aPantalla(pc);
  if (!pts) return;
  camino(g, pts);
  { const b = rgbDe(s.color || "#7bb661"), sl = norm(C.sol), k = C.ambiente + (1 - C.ambiente) * Math.max(0, sl[1]); g.fillStyle = css([Math.min(255, b[0] * k * C.luz[0] / 255), Math.min(255, b[1] * k * C.luz[1] / 255), Math.min(255, b[2] * k * C.luz[2] / 255)]); g.fill(); }
  if (s.rejilla) {
    // una rejilla suave (losas, baldosas): líneas cada `rejilla`, solo cerca
    g.save(); camino(g, pts); g.clip();
    g.strokeStyle = s.colorRejilla || "rgba(0,0,0,0.1)"; g.lineWidth = 1.5;
    const paso = s.rejilla, N = Math.ceil((s.radioRejilla || 160) / paso), bx = Math.round(x0 / paso) * paso, bz = Math.round(z0 / paso) * paso;
    g.beginPath();
    for (let i = -N; i <= N; i++) {
      for (const [A, B] of [[[bx + i * paso, y, bz - N * paso], [bx + i * paso, y, bz + N * paso]], [[bx - N * paso, y, bz + i * paso], [bx + N * paso, y, bz + i * paso]]]) {
        const p = aPantalla([enCam(cam, A), enCam(cam, B), enCam(cam, B)]);
        if (p) { g.moveTo(p[0][0], p[0][1]); g.lineTo(p[1][0], p[1][1]); }
      }
    }
    g.stroke(); g.restore();
  }
  // lo lejano se pierde en la niebla
  if (hy > -2000 && hy < 4000) {
    g.save(); camino(g, pts); g.clip();
    const n = rgbDe(C.niebla), gr = g.createLinearGradient(0, hy, 0, hy + (s.nieblaAlto || 420));
    gr.addColorStop(0, css(n, 1)); gr.addColorStop(1, css(n, 0));
    g.fillStyle = gr; g.fillRect(0, Math.max(0, hy - 2), 1080, 1920);
    g.restore();
  }
}

// ── pintar ───────────────────────────────────────────────────────────────────────────────────────────
// opciones: { cielo: CIELOS.x (o false para no pintar fondo), suelo: { y, color, rejilla } o false, niebla: [desde, hasta],
//   t (para las estrellas), luces: [{ pos, color: [r,g,b], radio, fuerza }] (luces de colores que tiñen lo cercano) }
export function pinta3d(g, cam, cajas, o = {}) {
  const C = o.cielo || CIELOS.dia;
  const sol = norm(C.sol), luz = C.luz, amb = C.ambiente, nie = rgbDe(C.niebla);
  const [n0, n1] = o.niebla || [120, 1400];
  let hy = horizonte(cam);
  if (o.cielo !== false) hy = cielo3d(g, cam, C, o.t || 0);
  if (o.suelo !== false) suelo3d(g, cam, o.suelo || {}, C, hy);
  const ySuelo = o.suelo && o.suelo.y !== undefined ? o.suelo.y : 0;

  // sombras en el suelo: cada caja proyectada por la luz, todas en un mismo camino (no se oscurecen al pisarse)
  if (o.sombras !== false && o.suelo !== false && sol[1] > 0.05) {
    g.save();
    g.beginPath();
    for (const b of cajas) {
      if (!b.sombra || b.emite >= 1) continue;
      const [w, h, d] = [b.s[0] / 2, b.s[1] / 2, b.s[2] / 2];
      const pts = [];
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
        const P = suma(b.T, aplica(b.M, [sx * w, sy * h, sz * d]));
        const k = (P[1] - ySuelo) / sol[1];
        if (k < -0.01) continue;
        pts.push([P[0] - sol[0] * k, P[2] - sol[2] * k]);
      }
      if (pts.length < 3) continue;
      const casco = envolvente(pts);
      const pc = casco.map(([x, z]) => enCam(cam, [x, ySuelo + 0.01, z]));
      const sp = aPantalla(pc);
      if (!sp) continue;
      g.moveTo(sp[0][0], sp[0][1]); for (let i = 1; i < sp.length; i++) g.lineTo(sp[i][0], sp[i][1]); g.closePath();
    }
    g.fillStyle = `rgba(20,24,40,${C.sombra})`;
    g.fill("nonzero");
    g.restore();
  }

  // las caras que miran a la cámara, de lejos a cerca
  const caras = [];
  for (const b of cajas) {
    const [w, h, d] = [b.s[0] / 2, b.s[1] / 2, b.s[2] / 2];
    // fuera del encuadre o detrás de la cámara: ni se mira
    const rad = Math.hypot(w, h, d), cc = enCam(cam, b.T);
    if (cc[2] < -rad || Math.abs(cc[0]) - rad > Math.max(cc[2], 0) * 0.45 || Math.abs(cc[1]) - rad > Math.max(cc[2], 0) * 0.78) continue;
    for (const nombre of NOMBRES) {
      const cf = CARAS[nombre];
      const n = aplica(b.M, cf.n);
      const esq = cf.p(w, h, d).map((p) => suma(b.T, aplica(b.M, p)));
      const cen = [(esq[0][0] + esq[2][0]) / 2, (esq[0][1] + esq[2][1]) / 2, (esq[0][2] + esq[2][2]) / 2];
      if ((cen[0] - cam.p[0]) * n[0] + (cen[1] - cam.p[1]) * n[1] + (cen[2] - cam.p[2]) * n[2] >= 0) continue;
      const color = (b.cs && b.cs[nombre]) || b.c;
      if (color === "no") continue;
      // partir en trozos si la cara es grande
      const lu = Math.hypot(esq[1][0] - esq[0][0], esq[1][1] - esq[0][1], esq[1][2] - esq[0][2]);
      const lv = Math.hypot(esq[3][0] - esq[0][0], esq[3][1] - esq[0][1], esq[3][2] - esq[0][2]);
      let nu = b.teja ? Math.max(1, Math.round(lu / b.teja)) : 1, nv = b.teja ? Math.max(1, Math.round(lv / b.teja)) : 1;
      if (nu * nv > 1) {
        // trozos de menos de ~9 px en pantalla no se ven: la cara va entera, del color de lejos
        const q = esq.map((P) => enCam(cam, P));
        if (q.every((p) => p[2] > CERCA)) {
          const sx = q.map((p) => [(F * p[0]) / p[2], (F * p[1]) / p[2]]);
          const su = Math.max(Math.hypot(sx[1][0] - sx[0][0], sx[1][1] - sx[0][1]), Math.hypot(sx[2][0] - sx[3][0], sx[2][1] - sx[3][1]));
          const sv = Math.max(Math.hypot(sx[3][0] - sx[0][0], sx[3][1] - sx[0][1]), Math.hypot(sx[2][0] - sx[1][0], sx[2][1] - sx[1][1]));
          if (su / nu < 9 || sv / nv < 9) { nu = 1; nv = 1; }
        }
      }
      const du = [(esq[1][0] - esq[0][0]) / nu, (esq[1][1] - esq[0][1]) / nu, (esq[1][2] - esq[0][2]) / nu];
      const dv = [(esq[3][0] - esq[0][0]) / nv, (esq[3][1] - esq[0][1]) / nv, (esq[3][2] - esq[0][2]) / nv];
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const a = [esq[0][0] + du[0] * i + dv[0] * j, esq[0][1] + du[1] * i + dv[1] * j, esq[0][2] + du[2] * i + dv[2] * j];
        const p4 = [a, suma(a, du), suma(suma(a, du), dv), suma(a, dv)];
        const c = [a[0] + (du[0] + dv[0]) / 2, a[1] + (du[1] + dv[1]) / 2, a[2] + (du[2] + dv[2]) / 2];
        const dist = Math.hypot(c[0] - cam.p[0], c[1] - cam.p[1], c[2] - cam.p[2]);
        caras.push({ b, nombre, n, p4, dist, color, i, j, nu, nv, tile: nu * nv > 1, cen: c, lu: lu / nu, lv: lv / nv });
      }
    }
  }
  caras.sort((a, b) => b.dist - a.dist);

  for (const c of caras) {
    const pc = c.p4.map((P) => enCam(cam, P));
    const pts = aPantalla(pc);
    if (!pts) continue;
    // fuera de la imagen: nada
    let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
    for (const p of pts) { if (p[0] < mnx) mnx = p[0]; if (p[0] > mxx) mxx = p[0]; if (p[1] < mny) mny = p[1]; if (p[1] > mxy) mxy = p[1]; }
    if (mxx < -20 || mnx > 1100 || mxy < -20 || mny > 1940) continue;
    const b = c.b, deco = b.deco && b.deco[c.nombre];
    const chico = (mxx - mnx) * (mxy - mny) < (deco && deco.minimo ? deco.minimo : 140) || (b.teja && !c.tile && (c.lu > b.teja * 1.5 || c.lv > b.teja * 1.5));
    let base = rgbDe(c.color);
    if (deco && chico && deco.lejos) { const L = rgbDe(deco.lejos); base = [base[0] + (L[0] - base[0]) * 0.5, base[1] + (L[1] - base[1]) * 0.5, base[2] + (L[2] - base[2]) * 0.5]; }
    let r = base;
    if (b.emite < 1) {
      const lam = Math.max(0, c.n[0] * sol[0] + c.n[1] * sol[1] + c.n[2] * sol[2]);
      const cielo = 0.08 * Math.max(0, c.n[1]);
      const k = amb + (1 - amb) * lam + cielo;
      r = [base[0] * k * luz[0] / 255, base[1] * k * luz[1] / 255, base[2] * k * luz[2] / 255];
      if (o.luces) for (const L of o.luces) {
        const dx = L.pos[0] - c.cen[0], dy = L.pos[1] - c.cen[1], dz = L.pos[2] - c.cen[2], dd = Math.hypot(dx, dy, dz);
        if (dd > L.radio) continue;
        const ll = Math.max(0, (c.n[0] * dx + c.n[1] * dy + c.n[2] * dz) / (dd || 1)) * 0.75 + 0.25;
        const f = (L.fuerza ?? 1) * ll * Math.pow(1 - dd / L.radio, 2);
        r = [r[0] + base[0] * f * L.color[0] / 255, r[1] + base[1] * f * L.color[1] / 255, r[2] + base[2] * f * L.color[2] / 255];
      }
      if (b.emite > 0) r = [r[0] + (base[0] - r[0]) * b.emite, r[1] + (base[1] - r[1]) * b.emite, r[2] + (base[2] - r[2]) * b.emite];
    }
    const fn = Math.max(0, Math.min(1, (c.dist - n0) / (n1 - n0))) * (b.emite >= 1 ? 0.4 : 1);
    if (fn > 0) r = [r[0] + (nie[0] - r[0]) * fn, r[1] + (nie[1] - r[1]) * fn, r[2] + (nie[2] - r[2]) * fn];
    r = [Math.min(255, r[0]), Math.min(255, r[1]), Math.min(255, r[2])];
    const col = css(r);
    g.globalAlpha = b.al;
    camino(g, pts);
    g.fillStyle = col; g.fill();
    // une los trozos sin rayas y marca el borde del bloque
    const zMed = (pc[0][2] + pc[2][2]) / 2;
    if (c.tile || !b.borde) { g.strokeStyle = col; g.lineWidth = 1; g.stroke(); }
    else { g.strokeStyle = `rgba(0,0,0,${0.22 * (1 - fn)})`; g.lineWidth = Math.max(0.6, Math.min(3, (F * 0.03) / Math.max(zMed, 0.5))); g.lineJoin = "round"; g.stroke(); }
    // la deco de la cara (ventanas, una cara, una pantalla), en un cuadro de 0-100 × 0-100
    if (deco && !(chico && deco.lejos) && pts.length === 4 && pc.every((p) => p[2] >= CERCA)) {
      g.save();
      if (!c.tile) { camino(g, pts); g.clip(); }
      const [A, B, , D] = pts;
      g.setTransform((B[0] - A[0]) / 100, (B[1] - A[1]) / 100, (D[0] - A[0]) / 100, (D[1] - A[1]) / 100, A[0], A[1]);
      const luzCara = Math.min(1.2, (r[0] + r[1] + r[2]) / Math.max(1, base[0] + base[1] + base[2]));
      const oscurece = !deco.propia && luzCara < 0.98 && b.emite < 1;
      if (oscurece) g.filter = `brightness(${luzCara.toFixed(3)})`;
      deco(g, { i: c.i, j: c.j, nu: c.nu, nv: c.nv, w: c.lu, h: c.lv, niebla: fn, luz: luzCara });
      if (oscurece) g.filter = "none";
      g.restore();
    }
    g.globalAlpha = 1;
  }
  return { horizonte: hy };
}

function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
function envolvente(p) {
  p = p.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  up.pop(); lo.pop();
  return lo.concat(up);
}

// Dónde sale en pantalla un punto del mundo (como k.proyecta), para poner brillos o textos encima.
export function punto3d(cam, P) { const c = enCam(cam, P); if (c[2] < CERCA) return null; return { x: CX + (F * c[0]) / c[2], y: CY - (F * c[1]) / c[2], z: c[2] }; }

// ── decos ────────────────────────────────────────────────────────────────────────────────────────────
// Ventanas en cada trozo de una fachada (con teja): algunas encendidas.
export function ventanas({ marco = "#3b4250", vidrio = "#9fd0f0", luz = "#ffe39a", encendidas = 0.25, semilla = 1, forma = [22, 18, 56, 62] } = {}) {
  const fn = (g, f) => {
    const r = azar(semilla * 1000 + f.i * 37 + f.j * 101)();
    const [x, y, w, h] = forma;
    const k = Math.min(1, f.luz), osc = (c) => { const q = rgbDe(c); return css([q[0] * k, q[1] * k, q[2] * k]); };
    g.fillStyle = osc(marco); g.fillRect(x - 4, y - 4, w + 8, h + 8);
    const encendida = r < encendidas;
    g.fillStyle = encendida ? luz : osc(vidrio); g.fillRect(x, y, w, h);
    g.fillStyle = `rgba(255,255,255,${0.35 * k})`; g.fillRect(x, y, w * 0.35, h);
  };
  fn.lejos = vidrio; fn.propia = true;
  return fn;
}
// Una pantalla: dibuja (g) en 0-100 × 0-100 lo que se ve.
export const pantalla = (dibuja) => (g, f) => { g.fillStyle = "#05070c"; g.fillRect(0, 0, 100, 100); dibuja(g, f); };

// ── las caras de los muñecos ────────────────────────────────────────────────────────────────────────
// Cada expresión: cejas (alto, giro), ojos (alto, ancho), boca (forma, abierta).
export const CARAS_MUNECO = {
  normal: { ceja: [0, 0], ojo: [1, 1], boca: "sonrisa", abre: 0 },
  feliz: { ceja: [0.1, 0], ojo: [0.9, 1], boca: "sonrisa", abre: 0.55 },
  susto: { ceja: [0.35, 0.15], ojo: [1.35, 1.15], boca: "o", abre: 0.6 },
  miedo: { ceja: [0.3, 0.3], ojo: [1.2, 1.05], boca: "ondas", abre: 0.2 },
  triste: { ceja: [0.15, 0.35], ojo: [0.9, 1], boca: "triste", abre: 0 },
  preocupada: { ceja: [0.2, 0.35], ojo: [1, 1], boca: "recta", abre: 0 },
  decidido: { ceja: [-0.1, -0.35], ojo: [0.75, 1], boca: "recta", abre: 0 },
  enojado: { ceja: [-0.15, -0.5], ojo: [0.8, 1], boca: "triste", abre: 0.25 },
  sorpresa: { ceja: [0.4, 0.1], ojo: [1.3, 1.1], boca: "o", abre: 1 },
  llora: { ceja: [0.2, 0.4], ojo: [0.05, 1], boca: "o", abre: 0.8, lagrimas: true },
  dormido: { ceja: [0, 0], ojo: [0.05, 1], boca: "recta", abre: 0 },
  grita: { ceja: [-0.1, -0.45], ojo: [1, 1], boca: "o", abre: 1 },
};
export function caraMuneco(expr = "normal", { parpadeo = 0, piel = "#f2c79a", mira = [0, 0] } = {}) {
  const E = typeof expr === "string" ? CARAS_MUNECO[expr] || CARAS_MUNECO.normal : expr;
  return (g) => {
    const tinta = "#1b1512";
    const abre = Math.max(0.05, E.ojo[0] * (1 - parpadeo));
    for (const s of [-1, 1]) {
      const cx = 50 + s * 18 + mira[0] * 4, cy = 47 + mira[1] * 3;
      // ojo
      g.fillStyle = tinta;
      g.beginPath(); g.ellipse(cx, cy, 6.5 * E.ojo[1], 9 * abre, 0, 0, Math.PI * 2); g.fill();
      if (abre > 0.4) { g.fillStyle = "#ffffff"; g.beginPath(); g.arc(cx - 2, cy - 3.5 * abre, 2.4, 0, Math.PI * 2); g.fill(); }
      // ceja
      g.save(); g.translate(50 + s * 18, 31 - E.ceja[0] * 12); g.rotate(s * E.ceja[1] * 0.6);
      g.fillStyle = tinta; g.fillRect(-9, -2.2, 18, 4.4); g.restore();
      if (E.lagrimas) { g.fillStyle = "rgba(120,200,255,0.9)"; g.beginPath(); g.ellipse(cx + s * 4, cy + 14, 2.6, 6, 0, 0, Math.PI * 2); g.fill(); }
    }
    // boca
    g.fillStyle = tinta; g.strokeStyle = tinta; g.lineWidth = 3.6; g.lineCap = "round";
    const my = 72;
    if (E.boca === "sonrisa") {
      if (E.abre > 0.1) { g.beginPath(); g.moveTo(37, my - 4); g.quadraticCurveTo(50, my + 14 * E.abre + 4, 63, my - 4); g.closePath(); g.fill(); g.fillStyle = "#ffffff"; g.fillRect(41, my - 4, 18, 3); }
      else { g.beginPath(); g.moveTo(40, my - 3); g.quadraticCurveTo(50, my + 6, 60, my - 3); g.stroke(); }
    } else if (E.boca === "triste") {
      g.beginPath(); g.moveTo(40, my + 4); g.quadraticCurveTo(50, my - 6 - E.abre * 6, 60, my + 4); g.stroke();
    } else if (E.boca === "recta") {
      g.beginPath(); g.moveTo(42, my); g.lineTo(58, my); g.stroke();
    } else if (E.boca === "ondas") {
      g.beginPath(); g.moveTo(38, my); for (let i = 1; i <= 6; i++) g.lineTo(38 + i * 4, my + (i % 2 ? -3 : 3)); g.stroke();
    } else if (E.boca === "o") {
      g.beginPath(); g.ellipse(50, my + 2, 5 + 5 * E.abre, 4 + 8 * E.abre, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#b8463e"; g.beginPath(); g.ellipse(50, my + 4 + 4 * E.abre, 3 + 3 * E.abre, 2 + 3 * E.abre, 0, 0, Math.PI * 2); g.fill();
    }
    // mejillas
    g.fillStyle = "rgba(240,120,110,0.25)";
    g.beginPath(); g.ellipse(27, 62, 6, 3.5, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(73, 62, 6, 3.5, 0, 0, Math.PI * 2); g.fill();
  };
}

// ── los muñecos ──────────────────────────────────────────────────────────────────────────────────────
// ropa: { piel, camisa, mangas ("largas"/"cortas"), pantalon, zapatos, pelo, peinado ("corto", "largo", "canoso",
//   "casco", "calvo", "gorro"), detalle: (g) => dibuja en el frente del torso (una corbata, un logo) }
export const ROPAS = {
  protagonista: { piel: "#f2c79a", camisa: "#2f6fd6", mangas: "largas", pantalon: "#1d1f26", zapatos: "#f4f4f4", pelo: "#6b4226", peinado: "corto", detalle: "sudadera" },
  madre: { piel: "#f0c29a", camisa: "#d9c2a0", mangas: "largas", pantalon: "#5a4a3c", zapatos: "#3a2e26", pelo: "#5a3520", peinado: "largo" },
  alcalde: { piel: "#e8bb92", camisa: "#17181c", mangas: "largas", pantalon: "#17181c", zapatos: "#0b0b0d", pelo: "#a9adb5", peinado: "canoso", detalle: "traje" },
  guardia: { piel: "#e5b48a", camisa: "#15161a", mangas: "largas", pantalon: "#15161a", zapatos: "#0b0b0d", pelo: "#15161a", peinado: "casco", detalle: "guardia" },
  rico: { piel: "#f2c79a", camisa: "#f4f1ea", mangas: "largas", pantalon: "#2b2f3a", zapatos: "#1a1a1a", pelo: "#d8b45a", peinado: "corto", detalle: "chaleco" },
  rica: { piel: "#f2cfaa", camisa: "#b0306b", mangas: "largas", pantalon: "#b0306b", zapatos: "#e8c96a", pelo: "#e3c470", peinado: "largo" },
  comun: { piel: "#e0ac83", camisa: "#5fa56a", mangas: "cortas", pantalon: "#3d5a8a", zapatos: "#e6e6e6", pelo: "#2b1d14", peinado: "corto" },
  comun2: { piel: "#c98e66", camisa: "#e2a93b", mangas: "cortas", pantalon: "#3b3f4a", zapatos: "#d9d9d9", pelo: "#20150f", peinado: "largo" },
  pobre: { piel: "#c4865e", camisa: "#8a7a62", mangas: "cortas", pantalon: "#5b4d3a", zapatos: "#4a3a2a", pelo: "#2a1c12", peinado: "corto", detalle: "remiendo" },
  pobre2: { piel: "#b97b55", camisa: "#7d6b55", mangas: "largas", pantalon: "#4e4334", zapatos: "#3e3022", pelo: "#1e140e", peinado: "largo", detalle: "remiendo" },
  medico: { piel: "#f0c29a", camisa: "#f7f9fb", mangas: "largas", pantalon: "#7fc7c0", zapatos: "#f4f4f4", pelo: "#3a2516", peinado: "corto", detalle: "bata" },
  empresario: { piel: "#e8bb92", camisa: "#2c3a5a", mangas: "largas", pantalon: "#2c3a5a", zapatos: "#111111", pelo: "#2b1d14", peinado: "corto", detalle: "traje" },
  obrero: { piel: "#c98e66", camisa: "#f08a24", mangas: "cortas", pantalon: "#3d5a8a", zapatos: "#5a3a20", pelo: "#f2c230", peinado: "gorro", detalle: "chaleco-obra" },
  bebe: { piel: "#f6d2b0", camisa: "#bfe3ff", mangas: "largas", pantalon: "#bfe3ff", zapatos: "#bfe3ff", pelo: "#f6d2b0", peinado: "calvo" },
  bebeRosa: { piel: "#f6d2b0", camisa: "#ffc7dc", mangas: "largas", pantalon: "#ffc7dc", zapatos: "#ffc7dc", pelo: "#f6d2b0", peinado: "calvo" },
  enfermera: { piel: "#f0c29a", camisa: "#8fd3c8", mangas: "cortas", pantalon: "#8fd3c8", zapatos: "#f4f4f4", pelo: "#3a2516", peinado: "largo" },
};

const detalles = {
  sudadera: (g) => { g.strokeStyle = "rgba(255,255,255,0.8)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(40, 0); g.lineTo(44, 30); g.moveTo(60, 0); g.lineTo(56, 30); g.stroke(); g.fillStyle = "rgba(0,0,0,0.18)"; g.fillRect(28, 62, 44, 22); },
  traje: (g) => { g.fillStyle = "#f4f4f4"; g.beginPath(); g.moveTo(34, 0); g.lineTo(50, 40); g.lineTo(66, 0); g.closePath(); g.fill(); g.fillStyle = "#c8202b"; g.beginPath(); g.moveTo(46, 4); g.lineTo(54, 4); g.lineTo(56, 52); g.lineTo(50, 60); g.lineTo(44, 52); g.closePath(); g.fill(); },
  guardia: (g) => { g.fillStyle = "#c8202b"; g.fillRect(0, 44, 100, 8); g.fillRect(14, 12, 16, 10); g.fillStyle = "#2a2c33"; g.fillRect(0, 84, 100, 10); g.fillStyle = "#d8b45a"; g.fillRect(44, 84, 12, 10); },
  chaleco: (g) => { g.fillStyle = "#6b4a8a"; g.fillRect(0, 0, 30, 100); g.fillRect(70, 0, 30, 100); g.fillStyle = "#e8c96a"; for (const y of [30, 50, 70]) { g.beginPath(); g.arc(50, y, 3, 0, Math.PI * 2); g.fill(); } },
  "chaleco-obra": (g) => { g.fillStyle = "#f2f24a"; g.fillRect(0, 50, 100, 8); g.fillRect(0, 70, 100, 8); },
  bata: (g) => { g.strokeStyle = "#c9d2da"; g.lineWidth = 3; g.beginPath(); g.moveTo(50, 20); g.lineTo(50, 100); g.stroke(); g.fillStyle = "#3a7bd5"; g.fillRect(14, 20, 16, 4); g.strokeStyle = "#2a2f38"; g.lineWidth = 2.5; g.beginPath(); g.arc(50, 16, 14, 0.2, Math.PI - 0.2); g.stroke(); },
  remiendo: (g) => { g.fillStyle = "#a8946f"; g.fillRect(58, 56, 18, 16); g.strokeStyle = "#5b4d3a"; g.lineWidth = 1.5; g.strokeRect(58, 56, 18, 16); },
};

// Poses: ángulos en radianes. bi/bd: brazo izquierdo/derecho [adelante, abrir]; pi/pd: piernas [adelante, abrir];
// cab: [giro, asentir]; tronco: inclinación hacia delante; salto: altura extra.
export const POSE_QUIETA = { bi: [0, 0.05], bd: [0, 0.05], pi: [0, 0], pd: [0, 0], cab: [0, 0], tronco: 0, salto: 0 };
export const poseAnda = (fase, brio = 1) => { const s = Math.sin(fase) * 0.55 * brio; return { bi: [-s, 0.05], bd: [s, 0.05], pi: [s, 0], pd: [-s, 0], cab: [0, 0], tronco: 0.03 * brio, salto: Math.abs(Math.cos(fase)) * 0.12 * brio }; };
export const poseCorre = (fase, brio = 1) => { const s = Math.sin(fase) * 1.05 * brio; return { bi: [-s, 0.1], bd: [s, 0.1], pi: [s * 0.9, 0], pd: [-s * 0.9, 0], cab: [0, -0.08], tronco: 0.22 * brio, salto: Math.abs(Math.cos(fase)) * 0.45 * brio }; };
export const poseSostiene = (alto = 1.1) => ({ ...POSE_QUIETA, bi: [alto, -0.12], bd: [alto, -0.12] });
export const poseBrazosArriba = (u = 1, fase = 0) => ({ ...POSE_QUIETA, bi: [0, 2.6 * u + 0.15 * Math.sin(fase)], bd: [0, -(2.6 * u) - 0.15 * Math.sin(fase)] });
export function mezPose(a, b, u) {
  const r = {};
  for (const k of Object.keys(POSE_QUIETA)) {
    const x = a[k] ?? POSE_QUIETA[k], y = b[k] ?? POSE_QUIETA[k];
    r[k] = Array.isArray(x) ? x.map((v, i) => v + (y[i] - v) * u) : x + (y - x) * u;
  }
  return r;
}

// Un muñeco cúbico. o: { pos (los pies), rumbo, esc, ropa, cara (expresión o deco), parpadeo, pose, mira (de los ojos),
//   tumbado (0-1: se acuesta boca arriba), sombra }
export function muneco(lista, o = {}) {
  const R = { ...ROPAS.protagonista, ...(o.ropa || {}) };
  const P = { ...POSE_QUIETA, ...(o.pose || {}) };
  const e = o.esc || 1;
  const sombra = o.sombra !== false, al = o.al ?? 1;
  let Mr = rotY(o.rumbo || 0);
  let base = o.pos || [0, 0, 0];
  if (o.tumbado) Mr = mulM(Mr, rotX(-Math.PI / 2 * o.tumbado));
  const Mt = mulM(Mr, rotX(P.tronco || 0));
  const sube = (P.salto || 0) * e;
  const W = (Mloc, piv, centro, tam, color, extra = {}) => {
    const pivote = [base[0] + aplica(Mr, [piv[0] * e, piv[1] * e, piv[2] * e])[0], base[1] + sube + aplica(Mr, [piv[0] * e, piv[1] * e, piv[2] * e])[1], base[2] + aplica(Mr, [piv[0] * e, piv[1] * e, piv[2] * e])[2]];
    caja(lista, { pos: pivote, M: Mloc, centro: centro.map((x) => x * e), tam: tam.map((x) => x * e), color, sombra, al, ...extra });
  };
  // piernas: pivote en la cadera
  for (const [s, ang] of [[-1, P.pi], [1, P.pd]]) {
    const M = mulM(Mr, mulM(rotX(-ang[0]), rotZ(s * ang[1])));
    W(M, [s * 0.5, 2, 0], [0, -0.85, 0], [0.98, 1.7, 0.98], R.pantalon);
    W(M, [s * 0.5, 2, 0], [0, -1.85, 0.05], [1.02, 0.3, 1.08], R.zapatos);
  }
  // tronco: pivote en la cadera
  W(Mt, [0, 2, 0], [0, 1, 0], [2, 2, 1], R.camisa, { deco: R.detalle ? { frente: detalles[R.detalle] || R.detalle } : null });
  // de los hombros para arriba va con el tronco
  const hombro = (y) => aplica(rotX(P.tronco || 0), [0, y - 2, 0]);
  for (const [s, ang] of [[-1, P.bi], [1, P.bd]]) {
    const M = mulM(Mt, mulM(rotX(-ang[0]), rotZ(s * ang[1])));
    const h = hombro(3.6), piv = [s * 1.5, 2 + h[1], h[2]];
    const larga = R.mangas === "largas";
    W(M, piv, [0, larga ? -0.45 : -0.1, 0], [0.98, larga ? 1.7 : 1.0, 0.98], R.camisa);
    W(M, piv, [0, larga ? -1.45 : -1.1, 0], [0.96, larga ? 0.3 : 1.0, 0.96], R.piel);
  }
  // cabeza: pivote en el cuello
  const cuello = hombro(4), pc = [0, 2 + cuello[1], cuello[2]];
  const Mc = mulM(Mt, mulM(rotY(P.cab[0]), rotX(P.cab[1])));
  const cara = typeof o.cara === "function" ? o.cara : caraMuneco(o.cara || "normal", { parpadeo: o.parpadeo || 0, piel: R.piel, mira: o.mira || [0, 0] });
  W(Mc, pc, [0, 0.62, 0], [1.24, 1.24, 1.24], R.piel, { deco: { frente: cara } });
  // pelo
  const pelo = R.pelo;
  if (R.peinado === "corto" || R.peinado === "canoso") {
    W(Mc, pc, [0, 1.32, -0.05], [1.36, 0.3, 1.38], pelo);
    W(Mc, pc, [0, 0.85, -0.6], [1.36, 0.9, 0.24], pelo);
    W(Mc, pc, [0, 1.1, 0.62], [1.36, 0.3, 0.16], pelo);
    for (const s of [-1, 1]) W(Mc, pc, [s * 0.66, 1.0, -0.15], [0.12, 0.6, 1.0], pelo);
  } else if (R.peinado === "largo") {
    W(Mc, pc, [0, 1.32, -0.05], [1.38, 0.3, 1.4], pelo);
    W(Mc, pc, [0, 0.35, -0.62], [1.42, 2.1, 0.3], pelo);
    W(Mc, pc, [0, 1.12, 0.63], [1.38, 0.28, 0.16], pelo);
    for (const s of [-1, 1]) W(Mc, pc, [s * 0.68, 0.55, -0.1], [0.16, 1.5, 1.1], pelo);
  } else if (R.peinado === "casco") {
    W(Mc, pc, [0, 1.2, -0.05], [1.46, 0.62, 1.46], "#1b1c22");
    W(Mc, pc, [0, 1.5, 0], [0.24, 0.24, 1.5], "#c8202b");
    W(Mc, pc, [0, 0.95, 0.7], [1.46, 0.2, 0.2], "#0d0e12");
  } else if (R.peinado === "gorro") {
    W(Mc, pc, [0, 1.36, -0.02], [1.44, 0.42, 1.44], pelo);
    W(Mc, pc, [0, 1.2, 0.85], [1.44, 0.1, 0.5], pelo);
  }
  return lista;
}

// Una caja de regalo con tapa (la caja del destino): color, material ("oro", "plata", "madera", "negra"), abierta 0-1.
export const MATERIALES_CAJA = {
  oro: { cuerpo: "#f2b632", tapa: "#ffd45a", cinta: "#fff2b0", emite: 0.15 },
  plata: { cuerpo: "#b8c2cf", tapa: "#dde4ec", cinta: "#ffffff", emite: 0.08 },
  madera: { cuerpo: "#9a6a3c", tapa: "#b07c48", cinta: "#6b4526", emite: 0 },
  negra: { cuerpo: "#121216", tapa: "#1d1d24", cinta: "#2b2b34", emite: 0 },
};
const vetas = (g) => { g.strokeStyle = "rgba(60,30,10,0.35)"; g.lineWidth = 2; for (const y of [22, 48, 74]) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(30, y + 4, 60, y - 4, 100, y + 2); g.stroke(); } };
const cinta = (color) => (g) => { g.fillStyle = color; g.fillRect(42, 0, 16, 100); };
export function cajaDestino(lista, { pos = [0, 0, 0], lado = 1, rumbo = 0, material = "oro", abierta = 0, sombra = true, M = null } = {}) {
  const m = MATERIALES_CAJA[material] || MATERIALES_CAJA.oro;
  const Mb = M || rotY(rumbo);
  const deco = material === "madera" ? vetas : cinta(m.cinta);
  const hc = lado * 0.8;
  caja(lista, { pos, M: Mb, centro: [0, hc / 2, 0], tam: [lado, hc, lado], color: m.cuerpo, emite: m.emite, sombra, deco: { frente: deco, der: deco, izq: deco, atras: deco } });
  // la tapa gira por su borde de atrás
  const bisagra = [pos[0], pos[1], pos[2]];
  const piv = aplica(Mb, [0, hc, -lado / 2 - 0.02 * lado]);
  const Mt = mulM(Mb, rotX(-abierta * 2.0));
  caja(lista, { pos: [bisagra[0] + piv[0], bisagra[1] + piv[1], bisagra[2] + piv[2]], M: Mt, centro: [0, lado * 0.11, lado / 2 + 0.02 * lado], tam: [lado * 1.08, lado * 0.22, lado * 1.08], color: m.tapa, emite: m.emite, sombra, deco: { arriba: material === "madera" ? vetas : (g) => { g.fillStyle = m.cinta; g.fillRect(42, 0, 16, 100); g.fillRect(0, 42, 100, 16); }, frente: material === "madera" ? vetas : cinta(m.cinta) } });
}

// Un edificio: pos (centro del suelo), tam, color, ventanas, tejado.
export function edificio(lista, { pos, tam, color = "#d9c7a3", rumbo = 0, ventanas: v = {}, techo = null, teja = 3, emite = 0 }) {
  const dec = ventanas(v);
  caja(lista, { pos: [pos[0], pos[1] + tam[1] / 2, pos[2]], rumbo, tam, color, colores: techo ? { arriba: techo } : null, teja, emite, deco: { frente: dec, atras: dec, izq: dec, der: dec } });
}
