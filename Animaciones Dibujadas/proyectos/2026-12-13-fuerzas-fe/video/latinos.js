// Las piezas de «Oración por los latinos lejos de casa». Él (chaqueta roja) trabaja lejos; en casa quedan su mamá, su
// esposa y su hija. Se usan los fondos ilustrados (k.fondoFoto).
import * as k from "#kit";
import * as de from "./deudas.js";
import * as fa from "./familia.js";
import * as lu from "./lunes.js";
import * as vo from "./volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { EL, el, elCara, conCam, oscuro, corazonLuz, corazonesSuben, reloj, HIJA, ESPOSA, facturas } = de;
export const { MAMA, celularGrande, llamadaPartida } = fa;
export const { cupula, figuraLuz } = lu;
export const { ruinas } = vo;

// un fondo ilustrado con un empuje de cámara lento
export const fondo = (g, nombre, t, t0, t1, o = {}) => { const u = su(tr(t, t0, t1)); k.fondoFoto(g, nombre, { x: o.x ?? 540, y: mz(o.y0 ?? 980, o.y1 ?? 960, u), z: mz(o.z0 ?? 1.0, o.z1 ?? 1.08, u), oscuro: o.oscuro ?? 0, tinte: o.tinte ?? null, tinteAl: o.tinteAl ?? 0.3 }); };
export const quien = (g, t, P, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...P, ...o, ropa: { ...(P.ropa || {}), ...(o.ropa || {}) }, t, esc });

// ---------------------------------------------------------------- la maleta
export function maleta(g, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#7a4a2a"; k.redondo(g, -70, -10, 140, 170, 14); g.fill();
  g.fillStyle = "#5a3418"; g.fillRect(-70, 40, 140, 14); g.fillRect(-70, 110, 140, 14);
  g.strokeStyle = "#3a2214"; g.lineWidth = 10; g.beginPath(); g.moveTo(-26, -10); g.lineTo(-26, -40); g.lineTo(26, -40); g.lineTo(26, -10); g.stroke();
  g.fillStyle = "#2a1a10"; for (const sx of [-50, 50]) { g.beginPath(); g.arc(sx, 168, 10, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

// ---------------------------------------------------------------- dos lugares lejanos unidos por un hilo de luz
// izquierda: la casita de su tierra; derecha: los edificios de la ciudad donde trabaja.
export function dosLugares(g, t, u = 0, corazon = 0) {
  k.fondoFoto(g, "cielo-estrellado", { x: 540, y: 960, z: 1.05 });
  // la casita
  g.fillStyle = "#3a2a30"; g.fillRect(140, 1330, 200, 170); g.fillStyle = "#2a1c22"; g.beginPath(); g.moveTo(120, 1340); g.lineTo(240, 1240); g.lineTo(360, 1340); g.closePath(); g.fill();
  g.fillStyle = "#ffd9a0"; g.fillRect(180, 1380, 50, 50); g.fillRect(260, 1380, 50, 50); k.brillo(g, 240, 1400, 180, "255,214,150", 0.6);
  // la ciudad
  for (let i = 0; i < 5; i++) { const bx = 700 + i * 70, bh = 260 + ((i * 71) % 180); g.fillStyle = "#1a1a2a"; g.fillRect(bx, 1500 - bh, 60, bh); g.fillStyle = "rgba(255,226,170,0.7)"; for (let j = 0; j < 8; j++) if ((i + j) % 3) g.fillRect(bx + 10 + (j % 2) * 24, 1500 - bh + 20 + Math.floor(j / 2) * 40, 14, 18); }
  g.fillStyle = "#0a0a14"; g.fillRect(0, 1500, 1080, 420);
  // el hilo de luz (y el corazón que viaja)
  if (u > 0) {
    g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = "rgba(255,214,150,0.7)"; g.lineWidth = 6; g.beginPath();
    for (let i = 0; i <= 40 * su(u); i++) { const v = i / 40, x = mz(240, 840, v), y = mz(1300, 1180, v) - Math.sin(Math.PI * v) * 420; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore();
  }
  if (corazon > 0) { const v = (t * 0.4) % 1, x = mz(240, 840, v), y = mz(1300, 1180, v) - Math.sin(Math.PI * v) * 420; corazonLuz(g, x, y, 36, { al: corazon }); }
}

// ---------------------------------------------------------------- la obra: lleva ladrillos al hombro
export function obra(g, t, esfuerzo = 1) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#f2b070"); bg.addColorStop(1, "#8a5a3a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  k.brillo(g, 820, 500, 500, "255,226,170", 0.7);
  // andamio y pared a medio hacer
  g.strokeStyle = "#5a4a3a"; g.lineWidth = 14; for (const x of [120, 420, 720, 1020]) { g.beginPath(); g.moveTo(x, 700); g.lineTo(x, 1700); g.stroke(); } for (const y of [900, 1200, 1500]) { g.beginPath(); g.moveTo(100, y); g.lineTo(1040, y); g.stroke(); }
  g.fillStyle = "#a0603a"; for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) { if (j > 5 && i > 2) continue; g.fillRect(140 + i * 140 + (j % 2) * 70, 1640 - j * 60, 130, 52); }
  g.fillStyle = "#5a4030"; g.fillRect(0, 1700, 1080, 220);
}
