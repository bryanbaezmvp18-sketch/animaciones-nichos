// Dibuja el fotograma del segundo t: el plano que toca y, encima, los subtítulos.
import { createCanvas } from "@napi-rs/canvas";
import { ALTO, ANCHO } from "./comun.mjs";
import { bloques, bloquesCentro, CENTRO, dibujarSubtitulos } from "./subtitulos.mjs";

export const FUNDIDO = 0.3;

export function preparar(proy) {
  const lienzo = createCanvas(ANCHO, ALTO), g = lienzo.getContext("2d");
  // Lienzos de trabajo: uno por uso. Con @napi-rs/canvas, si un lienzo se dibuja en otro y luego se vuelve a usar en el
  // mismo fotograma, lo dibujado puede acabar siendo lo último que tuvo: nunca se reutiliza uno dentro de un fotograma.
  const nuevo = () => createCanvas(ANCHO, ALTO);
  const aparte = nuevo(), otra = nuevo(), tmp = nuevo(), tmp2 = nuevo();
  const subA = [nuevo(), nuevo(), nuevo()], subB = [nuevo(), nuevo(), nuevo()];
  const modo = proy.guion.subtitulos || "arriba";
  if (Array.isArray(proy.guion.colores) && proy.guion.colores.length) CENTRO.colores = proy.guion.colores;
  const subs = (modo === "centro" ? bloquesCentro : bloques)(proy.v.palabras, proy.duracion);
  return { lienzo, g, aparte, otra, tmp, tmp2, subA, subB, subs, modo };
}

export function planoEn(proy, t) {
  const ps = proy.planos;
  let i = 0;
  while (i + 1 < ps.length && t >= ps[i + 1].desde) i++;
  return i;
}

function limpiar(g) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; g.filter = "none";
  g.shadowBlur = 0; g.shadowColor = "rgba(0,0,0,0)"; g.shadowOffsetX = 0; g.shadowOffsetY = 0;
  g.setLineDash([]); g.lineCap = "butt"; g.lineJoin = "miter";
  g.fillStyle = "#000000"; g.fillRect(0, 0, ANCHO, ALTO);
}

function plano(p, g, t) {
  limpiar(g);
  g.save();
  try { p.dibuja(g, t); }
  catch (e) { e.message = `plano ${p.id}, segundo ${t.toFixed(3)}: ${e.message}`; throw e; }
  g.restore();
}

// El plano con su desenfoque de movimiento (si lo pide): la media de 4 dibujos repartidos en el obturador.
const SUBS = 4;
function planoMovido(p, g, t, est, subs = est.subA) {
  const d = p.desenfoque ? Math.max(0, Math.min(1, p.desenfoque(t) || 0)) : 0;
  plano(p, g, d < 0.04 ? t : Math.max(0, t - d / 60));
  if (d < 0.04) return;
  for (let i = 1; i < SUBS; i++) {
    const c = subs[i - 1];
    plano(p, c.getContext("2d"), Math.max(0, t + (i / (SUBS - 1) - 0.5) * (d / 30)));
    g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over";
    g.globalAlpha = 1 / (i + 1); g.drawImage(c, 0, 0); g.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- las transiciones con movimiento
// Duran D segundos, centradas en el segundo en que empieza el plano nuevo (el cambio cae en su palabra).
export const TRANSICIONES = { barrido: 0.36, "barrido-v": 0.36, "barrido-abajo": 0.36, destello: 0.42, zoom: 0.44 };
const suaveT = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);

// Un lienzo desenfocado en una dirección (dx, dy en píxeles, de punta a punta), en est.tmp.
function borroso(dst, src, dx, dy, n = 7) {
  const gt = dst.getContext("2d");
  limpiar(gt);
  for (let i = 0; i < n; i++) {
    const f = n > 1 ? i / (n - 1) - 0.5 : 0;
    gt.globalAlpha = 1 / (i + 1); gt.drawImage(src, dx * f, dy * f);
  }
  gt.globalAlpha = 1;
  return dst;
}
// Un lienzo desenfocado hacia fuera desde el centro (zoom), escalado s, en dst.
function borrosoZoom(dst, src, s, fuerza, n = 6) {
  const gt = dst.getContext("2d");
  limpiar(gt);
  for (let i = 0; i < n; i++) {
    const e = s * (1 + fuerza * (n > 1 ? i / (n - 1) : 0));
    gt.globalAlpha = 1 / (i + 1);
    gt.drawImage(src, ANCHO / 2 - (ANCHO * e) / 2, ALTO / 2 - (ALTO * e) / 2, ANCHO * e, ALTO * e);
  }
  gt.globalAlpha = 1;
  return dst;
}

function componer(est, A, B, tipo, u) {
  const g = est.g;
  limpiar(g);
  if (tipo === "barrido" || tipo === "barrido-v" || tipo === "barrido-abajo") {
    const e = suaveT(u), b = Math.sin(Math.PI * u) ** 2, h = tipo === "barrido", sg = tipo === "barrido-abajo" ? -1 : 1;
    const L = h ? ANCHO : ALTO, mov = b * 260;
    const pa = -e * L * sg, pb = (1 - e) * L * sg;
    g.drawImage(borroso(est.tmp, A, h ? mov : 0, h ? 0 : mov), h ? pa : 0, h ? 0 : -pa);
    g.drawImage(borroso(est.tmp2, B, h ? mov : 0, h ? 0 : mov), h ? pb : 0, h ? 0 : -pb);
  } else if (tipo === "destello") {
    const ver = u < 0.5 ? A : B, s = u < 0.5 ? 1 + 0.05 * u * 2 : 1.05 - 0.05 * suaveT((u - 0.5) * 2);
    g.drawImage(ver, ANCHO / 2 - (ANCHO * s) / 2, ALTO / 2 - (ALTO * s) / 2, ANCHO * s, ALTO * s);
    const a = Math.pow(1 - Math.abs(2 * u - 1), 1.4);
    g.globalCompositeOperation = "screen"; g.fillStyle = `rgba(255,232,196,${0.68 * a})`; g.fillRect(0, 0, ANCHO, ALTO);
    g.globalCompositeOperation = "source-over";
  } else if (tipo === "zoom") {
    if (u < 0.5) { const w = (u * 2) ** 2; g.drawImage(borrosoZoom(est.tmp, A, 1 + 1.8 * w, 0.25 * w), 0, 0); }
    else { const w = 1 - suaveT((u - 0.5) * 2); g.drawImage(borrosoZoom(est.tmp2, B, 1 + 0.6 * w, 0.2 * w), 0, 0); }
    const a = Math.pow(1 - Math.abs(2 * u - 1), 3);
    g.globalCompositeOperation = "screen"; g.fillStyle = `rgba(255,236,210,${0.22 * a})`; g.fillRect(0, 0, ANCHO, ALTO);
    g.globalCompositeOperation = "source-over";
  }
}

// La transición que toca en t, si hay: { i (el plano nuevo), tipo, u (0..1) }.
function transicionEn(proy, t) {
  const ps = proy.planos;
  for (let i = 1; i < ps.length; i++) {
    const D = TRANSICIONES[ps[i].entrada];
    if (!D) continue;
    if (t >= ps[i].desde - D / 2 && t < ps[i].desde + D / 2) return { i, tipo: ps[i].entrada, u: (t - (ps[i].desde - D / 2)) / D };
  }
  return null;
}

// opciones: { subtitulos: false } para verlo sin ellos.
export function dibujar(proy, est, t, opciones = {}) {
  const i = planoEn(proy, t), p = proy.planos[i];
  const tr = transicionEn(proy, t);
  if (tr) {
    planoMovido(proy.planos[tr.i - 1], est.aparte.getContext("2d"), t, est);
    planoMovido(proy.planos[tr.i], est.otra.getContext("2d"), t, est, est.subB);
    componer(est, est.aparte, est.otra, tr.tipo, tr.u);
    if (opciones.subtitulos !== false) dibujarSubtitulos(est.g, t, est.subs, est.modo);
    return est.lienzo;
  }
  planoMovido(p, est.g, t, est);
  if (p.entrada === "fundido" && i > 0 && t < p.desde + FUNDIDO) {
    const ga = est.aparte.getContext("2d");
    plano(proy.planos[i - 1], ga, t);
    const u = (t - p.desde) / FUNDIDO, k = u * u * (3 - 2 * u);
    // lo de antes encima, apagándose
    est.g.globalAlpha = 1 - k; est.g.drawImage(est.aparte, 0, 0); est.g.globalAlpha = 1;
  }
  if (opciones.subtitulos !== false) dibujarSubtitulos(est.g, t, est.subs, est.modo);
  return est.lienzo;
}

// El lienzo en pequeño (w × h, RGBA) leyendo sus píxeles, sin drawImage: con @napi-rs/canvas, dibujar el lienzo grande
// guarda una copia de él cada vez y en un vídeo largo la memoria se acaba.
export function reducir(lienzo, w, h) {
  const W = lienzo.width, H = lienzo.height, src = lienzo.data(), out = new Uint8ClampedArray(w * h * 4);
  const sx = W / w, sy = H / h, px = Math.max(1, Math.floor(sx / 3)), py = Math.max(1, Math.floor(sy / 3));
  for (let y = 0; y < h; y++) {
    const y0 = Math.floor(y * sy), y1 = Math.max(y0 + 1, Math.min(H, Math.floor((y + 1) * sy)));
    for (let x = 0; x < w; x++) {
      const x0 = Math.floor(x * sx), x1 = Math.max(x0 + 1, Math.min(W, Math.floor((x + 1) * sx)));
      let r = 0, g = 0, b = 0, a = 0, n = 0;
      for (let yy = y0; yy < y1; yy += py) for (let xx = x0; xx < x1; xx += px) { const i = (yy * W + xx) * 4; r += src[i]; g += src[i + 1]; b += src[i + 2]; a += src[i + 3]; n++; }
      const o = (y * w + x) * 4; out[o] = r / n; out[o + 1] = g / n; out[o + 2] = b / n; out[o + 3] = a / n;
    }
  }
  return out;
}

