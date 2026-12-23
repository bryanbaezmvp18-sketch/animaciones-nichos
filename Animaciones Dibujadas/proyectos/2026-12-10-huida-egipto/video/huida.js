// Las piezas de «La huida a Egipto» (parte 3 de la Navidad): el reloj de arena, la corona que se agrieta, el mapa con
// la ruta a Egipto y la de vuelta a Nazaret, las pirámides y palmeras, la casa del carpintero, las velas de Belén y la
// Tierra que se llena de luces.
import * as k from "#kit";
import * as hr from "./herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
export * from "./herodes.js";

export const NINO_JESUS = { tipo: "jesus-nino" };
export const MADRE = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#7a5a8a", chaqueta2: "#55406a", claro: "#a888b8" } };

// ---------------------------------------------------------------- un reloj de arena: u = 0..1 lo que ya cayó
export function relojArena(g, t, x, y, s, u, gira = 0) {
  g.save(); g.translate(x, y); g.rotate(gira * Math.PI); g.scale(s, s);
  g.fillStyle = "#6a4422"; g.fillRect(-170, -330, 340, 40); g.fillRect(-170, 290, 340, 40);
  g.strokeStyle = "#8a5a2a"; g.lineWidth = 18; for (const sx of [-150, 150]) { g.beginPath(); g.moveTo(sx, -290); g.lineTo(sx, 290); g.stroke(); }
  const vidrio = () => { g.beginPath(); g.moveTo(-120, -290); g.quadraticCurveTo(-120, -60, -14, 0); g.quadraticCurveTo(-120, 60, -120, 290); g.lineTo(120, 290); g.quadraticCurveTo(120, 60, 14, 0); g.quadraticCurveTo(120, -60, 120, -290); g.closePath(); };
  g.fillStyle = "rgba(220,235,255,0.18)"; vidrio(); g.fill();
  g.save(); vidrio(); g.clip();
  g.fillStyle = "#e8b860";
  const arriba = 1 - u; g.fillRect(-130, -290 + (1 - arriba) * 270, 260, arriba * 270);
  g.beginPath(); g.moveTo(-130, 290); g.lineTo(-130, 290 - u * 220); g.quadraticCurveTo(0, 290 - u * 300, 130, 290 - u * 220); g.lineTo(130, 290); g.fill();
  if (u < 0.99) { g.fillRect(-4, 0, 8, 290 - u * 240); }
  g.restore();
  g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 6; vidrio(); g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- la corona que se agrieta (grieta 0..1) y cae (cae 0..1)
export function coronaRota(g, x, y, s, grieta = 0, cae = 0, al = 1) {
  hr.corona(g, x, y + cae * cae * 900, s, cae * 1.6, al * (1 - su(tr(cae, 0.6, 1))));
  if (grieta <= 0 || cae > 0.05) return;
  g.save(); g.strokeStyle = `rgba(20,8,8,${al})`; g.lineWidth = 7 * s; g.lineCap = "round";
  const P = [[0, -110], [-14, -70], [10, -40], [-8, -5], [12, 30], [0, 60]], n = Math.max(1, Math.floor(grieta * P.length));
  g.beginPath(); g.moveTo(x + P[0][0] * s, y + P[0][1] * s); for (let i = 1; i < n; i++) g.lineTo(x + P[i][0] * s, y + P[i][1] * s); g.stroke(); g.restore();
}

// ---------------------------------------------------------------- pirámide y palmera
export function piramide(g, x, y, s, luz = "#e8b070", sombra = "#b07840") {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = luz; g.beginPath(); g.moveTo(-300, 0); g.lineTo(0, -320); g.lineTo(0, 0); g.closePath(); g.fill();
  g.fillStyle = sombra; g.beginPath(); g.moveTo(0, -320); g.lineTo(300, 0); g.lineTo(0, 0); g.closePath(); g.fill();
  g.restore();
}
export function palmera(g, t, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = "#7a5030"; g.lineWidth = 34; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(40, -250, 10, -520); g.stroke();
  g.fillStyle = "#3a7a3a";
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.5 + Math.sin(t * 1.2 + i) * 0.04; g.save(); g.translate(10, -520); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(140, -50, 260, 40); g.quadraticCurveTo(140, 10, 0, 18); g.fill(); g.restore(); }
  g.restore();
}

// ---------------------------------------------------------------- el mapa del viaje: puntos con nombre y una ruta que se dibuja (u)
export function mapaViaje(g, t, lugares, ruta, u, { color = "#2a6a3a", icono = null, tachado = 0 } = {}) {
  g.fillStyle = "#dcc490"; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "rgba(120,80,40,0.10)"; const az = k.azar(8); for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(az() * 1080, az() * 1920, 30 + az() * 120, 0, Math.PI * 2); g.fill(); }
  // el mar y el río Nilo
  g.fillStyle = "#8ab4c8"; g.beginPath(); g.moveTo(0, 300); g.quadraticCurveTo(300, 380, 260, 820); g.quadraticCurveTo(180, 1000, 0, 1060); g.fill();
  g.strokeStyle = "#8ab4c8"; g.lineWidth = 14; g.beginPath(); g.moveTo(170, 1100); g.quadraticCurveTo(240, 1450, 200, 1900); g.stroke();
  for (const [nombre, x, y] of lugares) { g.fillStyle = "#6a3a1a"; g.beginPath(); g.arc(x, y, 18, 0, Math.PI * 2); g.fill(); g.font = "800 46px Figtree"; g.textAlign = "center"; g.fillText(nombre, x, y + 70); }
  piramide(g, 300, 1560, 0.35);
  // la ruta: polilínea que se va dibujando, con un marcador en la punta
  const largo = []; let L = 0; for (let i = 1; i < ruta.length; i++) { L += Math.hypot(ruta[i][0] - ruta[i - 1][0], ruta[i][1] - ruta[i - 1][1]); largo.push(L); }
  const hasta = su(u) * L; let px = ruta[0][0], py = ruta[0][1];
  g.setLineDash([22, 16]); g.strokeStyle = color; g.lineWidth = 10; g.beginPath(); g.moveTo(px, py);
  for (let i = 1; i < ruta.length; i++) { const a = i > 1 ? largo[i - 2] : 0, b = largo[i - 1]; if (hasta <= a) break; const f = Math.min(1, (hasta - a) / (b - a)); px = mz(ruta[i - 1][0], ruta[i][0], f); py = mz(ruta[i - 1][1], ruta[i][1], f); g.lineTo(px, py); }
  g.stroke(); g.setLineDash([]);
  if (u > 0.02 && icono) icono(g, px, py);
  if (tachado > 0) { const [x, y] = ruta[0], a = su(tachado); g.save(); g.strokeStyle = `rgba(200,30,30,${a})`; g.lineWidth = 20; g.lineCap = "round"; g.beginPath(); g.arc(x, y, 90, 0, Math.PI * 2 * a); g.stroke(); g.restore(); }
}

// ---------------------------------------------------------------- la casa del carpintero en Nazaret
export function casaNazaret(g, t, x, y, s, luz = 0.6) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#e8d2a8"; g.fillRect(-300, -380, 600, 380);
  g.fillStyle = "#c8a878"; g.fillRect(-320, -410, 640, 40);
  g.fillStyle = "#6a4426"; k.redondo(g, -70, -230, 140, 230, 60); g.fill();
  g.fillStyle = `rgba(255,200,120,${0.5 + 0.4 * luz})`; g.fillRect(150, -300, 90, 90); g.fillRect(-240, -300, 90, 90);
  // banco de carpintero
  g.fillStyle = "#8a5a32"; g.fillRect(320, -120, 260, 30); g.fillRect(340, -90, 20, 90); g.fillRect(540, -90, 20, 90);
  g.restore();
}

// ---------------------------------------------------------------- una fila de velas que se encienden (u 0..1)
export function velas(g, t, x0, x1, y, u, n = 7, s = 1.1) {
  for (let i = 0; i < n; i++) { const x = mz(x0, x1, n > 1 ? i / (n - 1) : 0.5), a = su(tr(u, i / n * 0.8, i / n * 0.8 + 0.25)); k.objeto(g, "vela", x, y + (i % 2) * 30, s); if (a > 0) { k.luzCalida(g, x, y - 80 * s, 160 * s, a * 0.9); k.brillo(g, x, y - 70 * s, 50 * s, "255,210,140", a); } }
}

// ---------------------------------------------------------------- soldados en silueta que marchan (paso: fase)
export function soldados(g, t, x, y, s, n = 5, paso = 0) {
  for (let i = 0; i < n; i++) {
    const sx = x + i * 150 * s, b = Math.abs(Math.sin(paso + i)) * 8 * s;
    g.save(); g.translate(sx, y - b); g.scale(s, s); g.fillStyle = "rgba(10,4,6,0.9)";
    g.beginPath(); g.arc(0, -330, 40, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(-40, -370); g.quadraticCurveTo(0, -440, 40, -370); g.fill();
    g.fillRect(-45, -290, 90, 190);
    const pa = Math.sin(paso + i) * 0.3; for (const [d, f] of [[-20, pa], [20, -pa]]) { g.save(); g.translate(d, -100); g.rotate(f); g.fillRect(-12, 0, 24, 100); g.restore(); }
    g.fillRect(60, -480, 10, 470); g.beginPath(); g.moveTo(52, -480); g.lineTo(65, -530); g.lineTo(78, -480); g.fill();
    g.beginPath(); g.ellipse(-60, -210, 45, 70, 0, 0, Math.PI * 2); g.fill();
    g.restore();
  }
}

// ---------------------------------------------------------------- la Tierra que se llena de luces (u 0..1)
export function tierraLuces(g, t, x, y, r, u) {
  k.tierra(g, x, y, r, t * 0.1);
  const az = k.azar(21);
  for (let i = 0; i < 70; i++) {
    const a = az() * Math.PI * 2, d = Math.sqrt(az()) * r * 0.92, cuando = az() * 0.9, v = su(tr(u, cuando, cuando + 0.15));
    if (v <= 0) continue;
    k.brillo(g, x + Math.cos(a) * d, y + Math.sin(a) * d, 26 * v, "255,226,150", v * (0.7 + 0.3 * Math.sin(t * 4 + i)));
  }
}
