// El acabado de cine (guia/ritmo.md): partículas y bokeh delante de la cámara (profundidad), rayos de luz que se
// mueven, el resplandor de lo que brilla (bloom), el golpe de zoom en una palabra y las palabras grandes animadas.
// Todo sale de t y de semillas: nada se guarda de un fotograma al siguiente.
import { azar, lienzo, fijar } from "./base.js";

// ---------------------------------------------------------------- partículas y bokeh (profundidad)
const BOLA = (() => {
  const c = lienzo(128, 128), g = c.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,0.55)"); gr.addColorStop(0.7, "rgba(255,255,255,0.4)"); gr.addColorStop(0.86, "rgba(255,255,255,0.6)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  return fijar(c);
})();
const capas = new Map();
function particulas(semilla, n) {
  const k = `${semilla}:${n}`;
  if (!capas.has(k)) { const r = azar(semilla); capas.set(k, Array.from({ length: n }, () => ({ x: r(), y: r(), z: r(), f: r() * 6.28, v: 0.3 + r() * 0.7 }))); }
  return capas.get(k);
}

// El aire del sitio: motas que flotan (lejos, pequeñas y nítidas) y bokeh (cerca de la cámara, grande y desenfocado).
// dx, dy: lo que se ha movido la cámara (en píxeles de pantalla), para el paralaje: lo cerca se mueve más.
// opciones: { n, semilla, color ("255,214,150"), al, bokeh (0..1 cuánto bokeh delante), sube (velocidad hacia arriba) }
export function atmosfera(g, t, dx = 0, dy = 0, { n = 70, semilla = 1, color = "255,214,150", al = 1, bokeh = 1, sube = 18 } = {}) {
  if (al <= 0.003) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (const p of particulas(semilla, n)) {
    const cerca = p.z > 0.82 && bokeh > 0, par = cerca ? 1.8 : 0.25 + p.z * 0.6;
    const x = ((p.x * 1300 - dx * par + Math.sin(t * 0.4 * p.v + p.f) * 30) % 1300 + 1300) % 1300 - 110;
    const y = ((p.y * 2200 - dy * par - t * sube * p.v * (cerca ? 1.6 : 1)) % 2200 + 2200) % 2200 - 140;
    const parp = 0.6 + 0.4 * Math.sin(t * (1 + p.v) + p.f);
    if (cerca) {
      const s = 60 + p.v * 110;
      g.globalAlpha = 0.16 * al * bokeh * parp;
      g.drawImage(BOLA, x - s / 2, y - s / 2, s, s);
    } else {
      const s = 1.5 + p.z * 3.2;
      g.globalAlpha = (0.25 + 0.5 * p.z) * al * parp;
      g.fillStyle = `rgb(${color})`; g.fillRect(x, y, s, s);
    }
  }
  g.restore();
}

// ---------------------------------------------------------------- rayos de luz que se mueven
// Desde (x, y) hacia el ángulo ang (radianes, 0 = hacia abajo), de ancho total `ancho` al final y `largo` px.
export function rayosLuz(g, t, x, y, ang, ancho, largo, al = 1, color = "255,214,150", n = 7, semilla = 3) {
  if (al <= 0.003) return;
  const r = azar(semilla), haces = Array.from({ length: n }, () => ({ p: r() - 0.5, w: 0.06 + r() * 0.12, f: r() * 6.28, v: 0.3 + r() * 0.6 }));
  g.save(); g.translate(x, y); g.rotate(-ang); g.globalCompositeOperation = "lighter";
  for (const h of haces) {
    const osc = 0.55 + 0.45 * Math.sin(t * h.v + h.f), cx = h.p * ancho + Math.sin(t * 0.3 * h.v + h.f) * ancho * 0.04;
    const w = h.w * ancho * (0.8 + 0.4 * osc);
    const gr = g.createLinearGradient(0, 0, 0, largo);
    gr.addColorStop(0, `rgba(${color},${0.22 * al * osc})`); gr.addColorStop(0.6, `rgba(${color},${0.1 * al * osc})`); gr.addColorStop(1, `rgba(${color},0)`);
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(-w * 0.08, 0); g.lineTo(w * 0.08, 0); g.lineTo(cx + w / 2, largo); g.lineTo(cx - w / 2, largo); g.closePath(); g.fill();
  }
  g.restore();
}

// ---------------------------------------------------------------- el resplandor (bloom)
// Lo que brilla se derrama un poco alrededor, como en una cámara de cine. Va casi al final, antes de la viñeta.
// Un lienzo pequeño por cada lienzo en el que se dibuja: si lo compartieran, al componer dos planos (una transición)
// el resplandor de uno acababa mostrando lo del otro.
const pequenos = new WeakMap();
export function bloom(g, fuerza = 0.45, radio = 5) {
  if (fuerza <= 0.003) return;
  let peq = pequenos.get(g.canvas);
  if (!peq) { peq = lienzo(270, 480); pequenos.set(g.canvas, peq); }
  const gp = peq.getContext("2d");
  gp.setTransform(1, 0, 0, 1, 0, 0); gp.globalAlpha = 1; gp.globalCompositeOperation = "source-over"; gp.filter = "none";
  gp.clearRect(0, 0, 270, 480);
  gp.drawImage(g.canvas, 0, 0, 270, 480);
  // quedarse con lo brillante: multiplicarlo por sí mismo dos veces
  gp.globalCompositeOperation = "multiply"; gp.drawImage(peq, 0, 0); gp.drawImage(peq, 0, 0);
  gp.globalCompositeOperation = "source-over";
  gp.filter = `blur(${radio}px)`; gp.drawImage(peq, 0, 0); gp.filter = "none";
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "screen"; g.globalAlpha = fuerza;
  g.drawImage(peq, 0, 0, 1080, 1920);
  g.restore();
}

// ---------------------------------------------------------------- el golpe de zoom
// La escala de un golpe de zoom en t0 (llega en 0,08 s y vuelve despacio). Úsalo así:
//   const s = k.golpeZoom(t, v.t("silencio")); g.translate(540, 960); g.scale(s, s); g.translate(-540, -960);
export function golpeZoom(t, t0, fuerza = 0.07, dur = 0.6) {
  const u = (t - t0) / dur;
  if (u < 0 || u > 1.5) return 1;
  return 1 + fuerza * Math.min(1, u * 12) * Math.exp(-u * 4);
}

// ---------------------------------------------------------------- palabras grandes animadas
// Una palabra (o dos) grande dentro de la escena, letra a letra: entra en t0 (cada letra cae desde un poco más grande,
// con su brillo) y, si hay `sale`, se va subiendo y apagándose. No repite el subtítulo: lo subraya. Fuera de y 318-482.
export function palabraAnimada(g, texto, x, y, t, t0, { tam = 150, color = "255,226,170", sale = null, brillo = true, espacio = 0.04, peso = 800 } = {}) {
  if (t < t0) return;
  const fuera = sale === null ? 0 : Math.max(0, Math.min(1, (t - sale) / 0.4));
  if (fuera >= 1) return;
  g.save();
  g.font = `${peso} ${tam}px Figtree`; g.textAlign = "left"; g.textBaseline = "alphabetic";
  const letras = [...texto], anchos = letras.map((c) => g.measureText(c).width), total = anchos.reduce((a, b) => a + b, 0) + espacio * tam * (letras.length - 1);
  let cx = x - total / 2;
  letras.forEach((c, i) => {
    const u = Math.max(0, Math.min(1, (t - t0 - i * 0.035) / 0.32));
    if (u > 0) {
      const sobre = 1 + 0.5 * (1 - u) * (1 - u) - 0.06 * Math.sin(u * Math.PI);
      const al = Math.min(1, u * 2.2) * (1 - fuera);
      g.save(); g.translate(cx + anchos[i] / 2, y - fuera * 40 + (1 - u) * 18); g.scale(sobre, sobre);
      if (brillo) { g.shadowColor = `rgba(${color},0.9)`; g.shadowBlur = tam * 0.35; }
      g.globalAlpha = al; g.fillStyle = `rgb(${color})`; g.fillText(c, -anchos[i] / 2, tam * 0.35);
      g.shadowBlur = 0; g.fillStyle = "rgba(255,250,240,0.9)"; g.globalAlpha = al * 0.55; g.fillText(c, -anchos[i] / 2, tam * 0.35);
      g.restore();
    }
    cx += anchos[i] + espacio * tam;
  });
  g.restore();
}
