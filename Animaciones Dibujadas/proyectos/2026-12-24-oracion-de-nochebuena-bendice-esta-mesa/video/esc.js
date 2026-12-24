// La cámara 2.5D de este video: tres capas con paralaje (el fondo lejos y un poco desenfocado, las personas en medio y
// cosas desenfocadas muy cerca de la cámara), con una cámara que sigue al sujeto con suavidad y un leve pulso de mano.
import * as k from "#kit";
import * as m from "./mundo.js";
const { suave: su, tramo: tr, mez: mz } = k;

// Cámara de a → b entre t0 y t1 ({ x, y, z }: x, y en px que se mueve la cámara; z el zoom). Con un vaivén leve.
export function cam(t, t0, t1, a, b, { vaiven = 1, curva = su } = {}) {
  const u = curva(tr(t, t0, t1));
  return { x: mz(a.x ?? 0, b.x ?? 0, u) + Math.sin(t * 0.7) * 7 * vaiven, y: mz(a.y ?? 0, b.y ?? 0, u) + Math.sin(t * 0.53 + 1) * 5 * vaiven, z: mz(a.z ?? 1, b.z ?? 1, u) };
}
function capa(g, c, par, cy, fn) {
  g.save(); const z = Math.pow(c.z, par);
  g.translate(540, cy); g.scale(z, z); g.translate(-540 - c.x * par, -cy - c.y * par); fn(g); g.restore();
}
// fondo: nombre de un fondo ilustrado (con fo: { oscuro, tinte, tinteAl, desenfoque, z }) o una función (g) que dibuja
// el fondo a mano en coordenadas de escena. medio y frente: funciones (g) en coordenadas de escena.
export function escena(g, t, c, { fondo, fo = {}, medio, frente, cy = 1250, bloom = 0.45, bokeh = 0.5, velo = 0, aire = 1 }) {
  if (typeof fondo === "string") {
    const { z: fz = 1.06, desenfoque = 1.4, ...resto } = fo;
    k.fondoFoto(g, fondo, { x: 540 + c.x * 0.35, y: 960 + c.y * 0.35, z: fz * (1 + (c.z - 1) * 0.45), desenfoque, ...resto });
  } else if (fondo) capa(g, c, 0.35, cy, fondo);
  if (medio) capa(g, c, 1, cy, medio);
  if (frente) capa(g, c, 1.7, cy, frente);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom, bokeh, velo, aire });
}

// ---------------------------------------------------------------- cosas muy cerca de la cámara (desenfocadas)
const az = (s) => { let x = s; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
// copos grandes de nieve cerca de la cámara
export function nieveCerca(g, t, al = 1, n = 16, vel = 1) {
  if (al <= 0.003) return;
  const r = az(7);
  g.save();
  for (let i = 0; i < n; i++) {
    const x0 = r() * 1400 - 160, v = 0.5 + r(), s = 14 + r() * 26, f = r() * 10;
    const y = ((r() * 2400 + t * 150 * v * vel) % 2400) - 240, x = x0 + Math.sin(t * 0.8 + f) * 60;
    const gr = g.createRadialGradient(x, y, 0, x, y, s); gr.addColorStop(0, `rgba(255,255,255,${0.75 * al})`); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
  }
  g.restore();
}
// una guirnalda de luces de colores desenfocadas que cuelga cerca de la cámara (arriba o abajo)
const COL = ["255,90,80", "255,210,90", "120,220,140", "110,170,255", "255,140,210"];
export function lucesCerca(g, t, y = 140, al = 1, { comba = 110, n = 9, x0 = -120, x1 = 1200 } = {}) {
  if (al <= 0.003) return;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), x = mz(x0, x1, u), yy = y + Math.sin(u * Math.PI) * comba + Math.sin(t * 1.3 + i) * 6;
    const parp = 0.65 + 0.35 * Math.sin(t * 2.2 + i * 1.7), r = 58 + (i % 3) * 14, c = COL[i % COL.length];
    const gr = g.createRadialGradient(x, yy, 0, x, yy, r); gr.addColorStop(0, `rgba(${c},${0.55 * al * parp})`); gr.addColorStop(0.5, `rgba(${c},${0.22 * al * parp})`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.beginPath(); g.arc(x, yy, r, 0, 7); g.fill();
  }
  g.restore();
}
// una rama de pino desenfocada en una esquina, con dos esferas
export function ramaCerca(g, t, lado = 1, y = 1750, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.filter = "blur(7px)";
  g.translate(lado > 0 ? 1120 : -40, y + Math.sin(t * 0.9) * 8); g.scale(-lado, 1); g.rotate(0.25);
  g.strokeStyle = "#1f4a2a"; g.lineCap = "round";
  for (let i = 0; i < 16; i++) { const a = -0.9 + i * 0.12, L = 260 + (i % 4) * 40; g.lineWidth = 16; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * L, Math.sin(a) * L * 0.5 - 40); g.stroke(); }
  g.fillStyle = "#2a5a34"; g.beginPath(); g.ellipse(160, -40, 220, 90, -0.1, 0, 7); g.fill();
  g.fillStyle = "#d8342c"; g.beginPath(); g.arc(240, 40, 48, 0, 7); g.fill();
  g.fillStyle = "#e8b83a"; g.beginPath(); g.arc(110, 50, 38, 0, 7); g.fill();
  g.filter = "none"; g.restore();
}
// una vela encendida desenfocada, muy cerca
export function velaCerca(g, t, x, y, s = 1, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.filter = "blur(5px)";
  g.fillStyle = "#f2e6d0"; g.fillRect(x - 40 * s, y - 260 * s, 80 * s, 300 * s);
  g.filter = "none";
  const fl = 1 + 0.08 * Math.sin(t * 13);
  k.brillo(g, x, y - 300 * s, 260 * s, "255,190,110", 0.75);
  g.fillStyle = "rgba(255,220,140,0.9)"; g.beginPath(); g.ellipse(x, y - 300 * s, 16 * s, 40 * s * fl, 0, 0, 7); g.fill();
  g.restore();
}
// texto de un versículo en letras de luz, línea a línea
export function versiculo(g, lineas, x, y, tam, u, { color = "#fff4dc" } = {}) {
  g.save(); g.textAlign = "center"; g.font = `800 ${tam}px Figtree`;
  lineas.forEach((l, i) => { const a = su(tr(u, i * 0.18, i * 0.18 + 0.35)); if (a <= 0) return; g.globalAlpha = a; g.shadowColor = "rgba(255,190,100,0.9)"; g.shadowBlur = tam * 0.5; g.fillStyle = color; g.fillText(l, x, y + i * tam * 1.2 + (1 - a) * 30); });
  g.restore();
}
// un pueblito nevado: casas cuyas ventanas se encienden (enc(i) 0..1 para cada casa)
const CASAS = [[150, 1560, 0.8], [420, 1620, 1.0], [700, 1580, 0.9], [940, 1640, 0.85]];
export function pueblo(g, t, enc = () => 1) {
  g.fillStyle = "#e8eef8"; g.fillRect(-400, 1680, 1880, 700);
  CASAS.forEach(([x, y, s], i) => {
    const en = enc(i);
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = "#6a4a3a"; g.fillRect(-120, -160, 240, 200); g.fillStyle = "#f4f6fb"; g.beginPath(); g.moveTo(-150, -150); g.lineTo(0, -280); g.lineTo(150, -150); g.closePath(); g.fill();
    g.fillStyle = k.mezColor("#2a2a3a", "#ffd27a", en); g.fillRect(-70, -110, 60, 60); g.fillRect(20, -110, 60, 60);
    g.fillStyle = "#3a2618"; g.fillRect(-20, -40, 40, 80);
    g.restore();
    k.brillo(g, x, y - 80 * s, 200 * s, "255,210,130", 0.6 * en);
  });
}
