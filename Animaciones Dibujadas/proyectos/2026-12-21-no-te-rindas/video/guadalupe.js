// La Virgen de Guadalupe: de pie sobre la luna, con las manos juntas y la cabeza un poco inclinada; manto verde-azul con
// estrellas doradas, túnica rosa, y detrás el resplandor de rayos dorados.
import * as k from "#kit";
const { suave: su, tramo: tr, mez: mz } = k;
export const MANTO = "#1f7a72", MANTO2 = "#145650", ORO = "#f2c45a", TUNICA = "#e07a7a", TUNICA2 = "#b85058";
const VIRGEN = { tipo: "mujer", pelo: "largo", vestido: true, ropa: { chaqueta: TUNICA, chaqueta2: TUNICA2, claro: "#f2a0a0", pelo: "#2a1a12" } };

function estrella(g, x, y, r) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  g.closePath(); g.fill();
}
// El resplandor: un óvalo de luz con rayos dorados alrededor del cuerpo.
export function resplandor(g, t, x, cy, w, h, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al;
  k.brillo(g, x, cy, Math.max(w, h) * 1.3, "255,214,150", 0.8);
  const og = g.createRadialGradient(x, cy, 10, x, cy, h * 0.6);
  og.addColorStop(0, "rgba(255,236,190,0.9)"); og.addColorStop(0.7, "rgba(255,200,110,0.55)"); og.addColorStop(1, "rgba(255,180,80,0)");
  g.fillStyle = og; g.beginPath(); g.ellipse(x, cy, w * 0.6, h * 0.6, 0, 0, Math.PI * 2); g.fill();
  g.globalCompositeOperation = "lighter";
  const n = 64;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + t * 0.05, larga = i % 2 ? 1 : 0.78, lat = 1 + 0.06 * Math.sin(t * 2 + i);
    const x0 = x + Math.cos(a) * w * 0.48, y0 = cy + Math.sin(a) * h * 0.48;
    const x1 = x + Math.cos(a) * w * 0.72 * larga * lat, y1 = cy + Math.sin(a) * h * 0.66 * larga * lat;
    const px = -Math.sin(a) * 9, py = Math.cos(a) * 9;
    g.fillStyle = `rgba(255,${200 + (i % 3) * 15},110,0.5)`;
    g.beginPath(); g.moveTo(x0 + px, y0 + py); g.lineTo(x1, y1); g.lineTo(x0 - px, y0 - py); g.closePath(); g.fill();
  }
  g.restore();
}
// La Virgen. (x, suelo): dónde apoya. o: { cara, pose, giro, al, luz, rayos, t, semilla }
export function virgen(g, t, x, suelo, esc = 1, o = {}) {
  const { cara = "paz", pose = "orando", giro = 0.12, al = 1, rayos = 1, semilla = 31, inclina = -0.06 } = o;
  if (al <= 0.003) return null;
  const opc = { ...VIRGEN, cara, pose, giro, t, esc, semilla, inclina, sombra: false, luz: 0.8 };
  // las medidas, sin dibujar
  g.save(); g.globalAlpha = 0; const m = k.figura(g, x, suelo, opc); g.restore();
  const [cx, cy] = m.cabeza, r = m.r, [S1, S2] = m.hombros, yH = m.cadera[1];
  const W = (S2[0] - S1[0]) * 1.25, alto = suelo - (cy - r);
  g.save(); g.globalAlpha *= al;
  resplandor(g, t, x, cy + alto * 0.42, alto * 0.75, alto * 1.2, rayos);
  // la luna bajo los pies
  g.fillStyle = "#3a2e3a"; g.beginPath(); g.ellipse(x, suelo + 10 * esc, 210 * esc, 60 * esc, 0, 0, Math.PI); g.ellipse(x, suelo - 10 * esc, 170 * esc, 30 * esc, 0, Math.PI, 0, true); g.fill();
  // el manto por detrás de la cabeza
  g.fillStyle = MANTO2; g.beginPath(); g.ellipse(cx, cy + r * 0.2, r * 1.35, r * 1.5, 0, 0, Math.PI * 2); g.fill();
  k.figura(g, x, suelo, opc);
  // la túnica larga hasta los pies
  const tg = g.createLinearGradient(x - W, 0, x + W, 0); tg.addColorStop(0, TUNICA2); tg.addColorStop(0.5, TUNICA); tg.addColorStop(1, TUNICA2);
  g.fillStyle = tg; g.beginPath(); g.moveTo(x - W * 0.42, yH - 20 * esc); g.lineTo(x + W * 0.42, yH - 20 * esc); g.lineTo(x + W * 0.62, suelo); g.quadraticCurveTo(x, suelo + 24 * esc, x - W * 0.62, suelo); g.closePath(); g.fill();
  g.fillStyle = "rgba(242,196,90,0.55)";
  for (let i = 0; i < 9; i++) { const fy = yH + (suelo - yH) * ((i % 3) + 0.5) / 3.2, fx = x + (Math.floor(i / 3) - 1) * W * 0.32; g.beginPath(); g.arc(fx, fy, 9 * esc, 0, 7); g.fill(); }
  // el manto: dos paños desde la cabeza hasta los pies, abiertos por delante
  const mg = g.createLinearGradient(x - W, 0, x + W, 0); mg.addColorStop(0, MANTO2); mg.addColorStop(0.35, MANTO); mg.addColorStop(0.65, MANTO); mg.addColorStop(1, MANTO2);
  for (const sd of [-1, 1]) {
    g.fillStyle = mg; g.beginPath();
    g.moveTo(cx + sd * r * 0.2, cy - r * 1.22);
    g.quadraticCurveTo(cx + sd * r * 1.35, cy - r * 1.1, cx + sd * r * 1.15, cy + r * 0.6);
    g.quadraticCurveTo(x + sd * W * 0.75, (cy + yH) / 2, x + sd * W * 0.85, suelo - 10 * esc);
    g.lineTo(x + sd * W * 0.5, suelo - 5 * esc);
    g.quadraticCurveTo(x + sd * W * 0.5, yH, (sd < 0 ? S1 : S2)[0] - sd * 10 * esc, (sd < 0 ? S1 : S2)[1] + 30 * esc);
    g.quadraticCurveTo(cx + sd * r * 0.9, cy + r * 0.4, cx + sd * r * 0.85, cy - r * 0.4);
    g.quadraticCurveTo(cx + sd * r * 0.6, cy - r * 0.95, cx, cy - r * 1.02);
    g.closePath(); g.fill();
    g.strokeStyle = ORO; g.lineWidth = 7 * esc; g.stroke();
  }
  // las estrellas del manto
  g.fillStyle = ORO;
  const az = k.azar(7);
  for (let i = 0; i < 18; i++) {
    const sd = i % 2 ? 1 : -1, v = az();
    const yy = mz(cy + r * 0.8, suelo - 60 * esc, v), xx = x + sd * mz(r * 1.0, W * 0.68, v) * (0.85 + az() * 0.15);
    estrella(g, xx, yy, 13 * esc);
  }
  g.restore();
  return m;
}
