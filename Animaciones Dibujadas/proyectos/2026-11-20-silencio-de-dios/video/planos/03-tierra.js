// «A veces, mientras tú esperas una respuesta, Dios está trabajando en cosas que tus ojos todavía no pueden ver.
// Recuerda que una semilla también crece en silencio, debajo de la tierra, antes de convertirse en un árbol. Así
// también puede estar creciendo tu bendición.»
// Corte en «A»: la casa de noche, en corte, con su ventana encendida; debajo, la tierra. Una sola cámara:
// - «mientras tú esperas»: la cámara baja bajo la tierra oscura.
// - «Dios está trabajando»: raíces de luz crecen por la tierra, ramificándose, sin parar.
// - «semilla»: la cámara llega a una semilla; «crece»: se abre, echa raíz y un brote que sube.
// - «debajo de la tierra»: la cámara sube con el brote; «árbol»: rompe la tierra y crece hasta ser un árbol.
// - «bendición»: el árbol florece con flores de luz junto a la casa.
import * as k from "#kit";
import { v } from "#voz";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
const f6 = v.frase(6), f7 = v.frase(7), f8 = v.frase(8);
export const desde = (vv) => vv.frase(6).inicio;
const Tmien = f6.t("mientras"), Tdios = f6.t("dios"), Ttrab = f6.t("trabajando"), Tojos = f6.t("ojos"), Tver = f6.t("ver");
const Tsem = f7.t("semilla"), Tcrece = f7.t("crece"), Tdeb = f7.t("debajo"), Tantes = f7.t("antes"), Tarbol = f7.t("arbol");
const Tcrec8 = f8.t("creciendo"), Tbend = f8.t("bendicion"), Tfin = v.frase(9).inicio;
export const momentos = { Ttrab, Tsem, Tcrece, Tarbol, Tbend };

// el mundo: el suelo en y = 0; la casa a la izquierda; la semilla en (180, 1150)
const SEM = [180, 1150];
const az = k.azar(303);
const PIEDRAS = Array.from({ length: 70 }, () => ({ x: -900 + az() * 2000, y: 80 + az() * 2200, rx: 14 + az() * 40, ry: 10 + az() * 26, a: az() * 3 }));
// las raíces de luz: caminos que se ramifican desde arriba hacia la semilla y por toda la tierra
const RAICES = [];
function rama(x, y, ang, largo, t0, n) {
  const l = [[x, y]];
  for (let i = 0; i < n; i++) { ang += (az() - 0.5) * 0.6; x += Math.cos(ang) * largo; y += Math.sin(ang) * largo; l.push([x, y]); }
  RAICES.push({ l, t0, w: 2 + az() * 3 });
  if (n > 4 && RAICES.length < 140) for (let b = 0; b < 2; b++) { const j = 2 + Math.floor(az() * (n - 3)); rama(l[j][0], l[j][1], ang + (az() < 0.5 ? -1 : 1) * (0.5 + az() * 0.6), largo * 0.8, t0 + j * 0.09, n - 3); }
}
for (let i = 0; i < 9; i++) rama(-800 + i * 220 + az() * 100, 60, Math.PI / 2 + (az() - 0.5) * 0.8, 70, Ttrab - 0.2 + i * 0.12, 14);

const camX = k.claves([[f6.inicio, -120], [Tmien, -100], [Tdios, -40], [Ttrab + 0.6, 40], [Tver, 120], [Tsem, SEM[0]], [Tcrece + 0.5, SEM[0]], [Tdeb, SEM[0]], [Tantes, SEM[0]], [Tarbol + 0.4, 60], [Tbend + 0.3, 20], [Tfin, 10]]);
const camY = k.claves([[f6.inicio, -330], [Tmien, -300], [Tdios, 560], [Ttrab + 0.6, 820], [Tver, 1000], [Tsem, SEM[1] - 60], [Tcrece + 0.5, SEM[1] - 120], [Tdeb, 700], [Tantes, 120], [Tarbol + 0.4, -560], [Tbend + 0.3, -600], [Tfin, -610]]);
const camZ = (t) => Math.exp(k.claves([[f6.inicio, Math.log(0.95)], [Tmien, Math.log(0.95)], [Tdios, Math.log(0.85)], [Ttrab + 0.6, Math.log(0.8)], [Tver, Math.log(1.05)], [Tsem, Math.log(2.4)], [Tcrece + 0.5, Math.log(2.2)], [Tdeb, Math.log(1.5)], [Tantes, Math.log(1.2)], [Tarbol + 0.4, Math.log(0.78)], [Tbend + 0.3, Math.log(0.7)], [Tfin, Math.log(0.69)]])(t));

function casa(g) {
  g.fillStyle = "#1a1512"; g.fillRect(-620, -360, 420, 360);
  g.fillStyle = "#120e0c"; g.beginPath(); g.moveTo(-660, -360); g.lineTo(-410, -560); g.lineTo(-160, -360); g.closePath(); g.fill();
  g.strokeStyle = "rgba(242,166,90,0.2)"; g.lineWidth = 3; g.stroke();
  const wg = g.createLinearGradient(-470, -260, -330, -120); wg.addColorStop(0, "#ffd9a0"); wg.addColorStop(1, "#d98a3e");
  g.fillStyle = wg; g.fillRect(-470, -260, 130, 140);
  g.strokeStyle = "#2a221d"; g.lineWidth = 8; g.strokeRect(-470, -260, 130, 140); g.beginPath(); g.moveTo(-405, -260); g.lineTo(-405, -120); g.stroke();
  k.luzCalida(g, -405, -190, 420, 0.9);
}

function arbol(g, t, crece, flores) {
  if (crece <= 0) return;
  const h = 950 * crece, x = SEM[0], y0 = 0;
  // el tronco
  const w = 18 + 52 * crece;
  const tg = g.createLinearGradient(x - w, 0, x + w, 0); tg.addColorStop(0, "#2a1c12"); tg.addColorStop(0.6, "#5a3d27"); tg.addColorStop(1, "#24170f");
  g.fillStyle = tg; g.beginPath(); g.moveTo(x - w, y0); g.quadraticCurveTo(x - w * 0.5, y0 - h * 0.5, x - w * 0.3, y0 - h); g.lineTo(x + w * 0.3, y0 - h); g.quadraticCurveTo(x + w * 0.5, y0 - h * 0.5, x + w, y0); g.closePath(); g.fill();
  // las ramas
  g.strokeStyle = "#3a2818"; g.lineCap = "round";
  const ramas = [[-0.55, -0.62, 300], [0.5, -0.55, 280], [-0.3, -0.85, 220], [0.35, -0.8, 240], [0, -1, 160]];
  for (const [dx, dy, L] of ramas) { const yb = y0 + dy * h * 0.75, L2 = L * crece; g.lineWidth = 16 * crece; g.beginPath(); g.moveTo(x, yb); g.lineTo(x + dx * L2 * 1.4, yb - L2 * 0.6); g.stroke(); }
  // la copa: grupos de hojas, oscuros con el borde de luz cálida
  const copa = su(tr(crece, 0.35, 1));
  if (copa > 0) {
    const azH = k.azar(9);
    for (let i = 0; i < 60; i++) {
      const a = azH() * Math.PI * 2, r = Math.sqrt(azH()) * 360, cx = x + Math.cos(a) * r * 1.15, cy = y0 - h * 0.82 + Math.sin(a) * r * 0.62, R = (50 + azH() * 60) * copa;
      const lado = (cx - x) / 400;
      const hg = g.createRadialGradient(cx + R * 0.35, cy - R * 0.35, R * 0.1, cx, cy, R);
      hg.addColorStop(0, k.mezColor("#2f6f6a", "#8a6a3a", Math.max(0, lado) * 0.5)); hg.addColorStop(0.65, "#1f4a47"); hg.addColorStop(1, "#0e2321");
      g.fillStyle = hg; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
    }
  }
  // las flores de luz
  if (flores > 0) {
    const azF = k.azar(41);
    for (let i = 0; i < 48; i++) {
      const a = azF() * Math.PI * 2, r = azF() * 380, cx = x + Math.cos(a) * r * 1.1, cy = y0 - h * 0.82 + Math.sin(a) * r * 0.6;
      const u = k.entra(tr(flores, azF() * 0.6, azF() * 0.6 + 0.4));
      if (u <= 0) continue;
      g.fillStyle = `rgba(255,226,170,${u})`; g.beginPath(); g.arc(cx, cy, 9 * u, 0, Math.PI * 2); g.fill();
      k.brillo(g, cx, cy, 70 * u, "255,200,120", 0.7 * u);
    }
    k.luzCalida(g, x, y0 - h * 0.8, 900, 0.6 * flores);
  }
}

export function dibuja(g, t) {
  const c = { x: camX(t), y: camY(t), z: camZ(t) };
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  // el cielo
  const cg = g.createLinearGradient(0, -2200, 0, 0); cg.addColorStop(0, "#05060b"); cg.addColorStop(1, "#15131c");
  g.fillStyle = cg; g.fillRect(-2000, -2400, 4000, 2400);
  const azE = k.azar(8);
  for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(235,235,255,${0.3 + 0.4 * azE()})`; g.fillRect(-1600 + azE() * 3200, -2300 + azE() * 2100, 2.5, 2.5); }
  // la tierra en corte
  const tg = g.createLinearGradient(0, 0, 0, 2600); tg.addColorStop(0, "#2a1c13"); tg.addColorStop(0.4, "#1b120c"); tg.addColorStop(1, "#0c0806");
  g.fillStyle = tg; g.fillRect(-2000, 0, 4000, 2700);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.6; g.drawImage(k.manchas, -2000, 0, 4000, 2700); g.restore();
  for (const p of PIEDRAS) { g.fillStyle = "#33251b"; g.beginPath(); g.ellipse(p.x, p.y, p.rx, p.ry, p.a, 0, Math.PI * 2); g.fill(); g.fillStyle = "rgba(242,166,90,0.08)"; g.beginPath(); g.ellipse(p.x - p.rx * 0.2, p.y - p.ry * 0.3, p.rx * 0.5, p.ry * 0.4, p.a, 0, Math.PI * 2); g.fill(); }
  // la hierba del borde
  g.fillStyle = "#1d2a22"; g.fillRect(-2000, -14, 4000, 22);
  casa(g);
  // las raíces de luz
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; g.lineJoin = "round";
  const apagan = 1 - 0.6 * su(tr(t, Tsem - 0.3, Tsem + 0.4));
  for (const r of RAICES) {
    const u = tr(t, r.t0, r.t0 + 1.6);
    if (u <= 0) continue;
    const n = r.l.length - 1, hasta = u * n, i = Math.floor(hasta);
    g.beginPath(); g.moveTo(r.l[0][0], r.l[0][1]);
    for (let j = 1; j <= i; j++) g.lineTo(r.l[j][0], r.l[j][1]);
    let punta = r.l[i];
    if (i < n) { const f = hasta - i; punta = [mz(r.l[i][0], r.l[i + 1][0], f), mz(r.l[i][1], r.l[i + 1][1], f)]; g.lineTo(punta[0], punta[1]); }
    g.strokeStyle = `rgba(242,166,90,${0.18 * apagan})`; g.lineWidth = r.w * 7; g.stroke();
    g.strokeStyle = `rgba(255,220,160,${0.75 * apagan})`; g.lineWidth = r.w; g.stroke();
    if (u < 1) { g.fillStyle = "rgba(255,240,210,0.9)"; g.beginPath(); g.arc(punta[0], punta[1], r.w * 2, 0, Math.PI * 2); g.fill(); }
  }
  g.restore();
  // la semilla: se abre, echa raíz y un brote que sube
  const abre = su(tr(t, Tcrece - 0.1, Tcrece + 0.4)), raiz = su(tr(t, Tcrece + 0.1, Tdeb + 0.3)), brote = tr(t, Tcrece + 0.3, Tantes + 0.1);
  const crece = su(tr(t, Tantes - 0.1, Tarbol + 0.45)), flores = tr(t, Tcrec8 - 0.2, Tbend + 0.4);
  const [sx, sy] = SEM;
  k.luzCalida(g, sx, sy, 380, 0.55 + 0.3 * abre);
  if (raiz > 0) { g.strokeStyle = "#e8d6b8"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(sx, sy + 20); g.quadraticCurveTo(sx - 30, sy + 120 * raiz, sx + 10, sy + 260 * raiz); g.stroke(); g.lineWidth = 3; g.beginPath(); g.moveTo(sx - 12, sy + 110 * raiz); g.lineTo(sx - 70 * raiz, sy + 170 * raiz); g.stroke(); }
  if (brote > 0 && crece < 0.2) {
    const top = mz(sy - 20, -40, su(brote));
    g.strokeStyle = "#7fbf6a"; g.lineWidth = 8; g.lineCap = "round"; g.beginPath(); g.moveTo(sx, sy - 20); g.quadraticCurveTo(sx + 26, (sy + top) / 2, sx, top); g.stroke();
    g.fillStyle = "#9ad67f"; g.beginPath(); g.ellipse(sx - 14, top + 6, 16, 8, -0.5, 0, Math.PI * 2); g.ellipse(sx + 14, top + 4, 16, 8, 0.5, 0, Math.PI * 2); g.fill();
    k.brillo(g, sx, top, 60, "220,255,190", 0.5);
  }
  g.save(); g.translate(sx, sy); g.scale(1.6, 1.6);
  for (const lado of [-1, 1]) {
    g.save(); g.rotate(lado * 0.35 * abre); g.translate(lado * 8 * abre, 0);
    const sg = g.createRadialGradient(-10, -14, 4, 0, 0, 46); sg.addColorStop(0, "#c99a62"); sg.addColorStop(0.6, "#8a5a32"); sg.addColorStop(1, "#4a2e18");
    g.fillStyle = sg; g.beginPath(); g.ellipse(0, 0, 34, 46, 0, lado > 0 ? -Math.PI / 2 : Math.PI / 2, lado > 0 ? Math.PI / 2 : Math.PI * 1.5); g.closePath(); g.fill();
    g.restore();
  }
  g.restore();
  // la tierra que se rompe y el árbol
  if (crece > 0) { g.fillStyle = "#2a1c13"; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI; g.beginPath(); g.ellipse(sx + Math.cos(a) * 90 * crece, -8 - Math.sin(a) * 26 * su(tr(crece, 0, 0.3)), 18, 10, 0, 0, Math.PI * 2); g.fill(); } }
  arbol(g, t, crece, flores);
  g.restore();
  // velo tras el subtítulo cuando florece
  const vel = su(flores);
  if (vel > 0) { const gr = g.createLinearGradient(0, 200, 0, 620); gr.addColorStop(0, "rgba(8,6,6,0)"); gr.addColorStop(0.3, `rgba(8,6,6,${0.5 * vel})`); gr.addColorStop(0.7, `rgba(8,6,6,${0.5 * vel})`); gr.addColorStop(1, "rgba(8,6,6,0)"); g.fillStyle = gr; g.fillRect(0, 200, 1080, 420); }
  k.vineta(g, 0.62); k.grano(g, t, 0.07);
}
