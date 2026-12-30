// Los sitios nuevos de este vídeo (de día y de noche): el recibidor de casa por la mañana, el comedor con la familia,
// la calle de la ciudad (con autos, semáforo y callejón), el cruce de caminos, la escalera y la casa por fuera.
import * as k from "#kit";
import { puerta } from "./puerta.js";

const { suave: su, tramo: tr, mez: mz } = k;
export const SUELO = 1650;
export const PAREJA = { ...k.ROPA, chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690" };
export const HIJO = { ...k.ROPA, chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878", pantalon: "#3a4a6a" };
export const SOMBRA = { ...k.ROPA, chaqueta: "#141012", chaqueta2: "#0c0a0b", claro: "#2a2224", pantalon: "#0f0d10", pantalon2: "#0a090b", piel: "#2a2226", piel2: "#1a1418", pelo: "#0a0808", zapato: "#1a1618" };

const cam0 = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// la gente: [{ P, x, y?, esc?, mira?, ropa?, triste?, al?, vida? }]
export function gente(g, t, lista) {
  return lista.map((p, i) => {
    const esc = p.esc ?? 1, P = p.vida === false ? p.P : k.conVida(p.P, t, 3 + i);
    g.save(); g.globalAlpha *= p.al ?? 1;
    const s = k.persona(g, p.x, p.y ?? SUELO - k.alturaCadera(P) * esc, P, { esc, t, semilla: 3 + i, mira: p.mira ?? 1, triste: p.triste ?? 0.2, ropa: p.ropa || k.ROPA, ojos: p.ojos });
    g.restore();
    return s;
  });
}

// Una figura de luz que acompaña (de pie o andando).
export function figuraLuz(g, t, x, P, al = 1, esc = 1) {
  if (al <= 0.003) return;
  const y = SUELO - k.alturaCadera(P) * esc;
  k.brillo(g, x, y - 200 * esc, 520 * esc, "255,226,170", 0.8 * al);
  g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.55 * al;
  const luz = { ...k.ROPA, chaqueta: "#ffd9a0", chaqueta2: "#f2b46a", claro: "#fff2d6", pantalon: "#f2b46a", pantalon2: "#d98a3e", piel: "#ffe2b0", piel2: "#f2b46a", pelo: "#ffd9a0", zapato: "#ffe2b0" };
  k.persona(g, x, y, P, { esc, t, ropa: luz, sombra: false, ojos: 1 });
  g.restore();
}

// ---------------------------------------------------------------- el recibidor por la mañana
// o: { abre (la puerta), sol (0..1 la luz de la ventana), niebla (lo que se ve fuera), gente, extra(g, ss) }
export const PUERTA_CASA = { x: 640, w: 380, h: 800 };
export function escenaRecibidor(g, t, c, o = {}) {
  const { abre = 0, sol = 1, polvo = 1 } = o;
  cam0(g, c);
  const pg = g.createLinearGradient(0, 300, 0, SUELO); pg.addColorStop(0, "#3a2a20"); pg.addColorStop(1, "#5a3e2a");
  g.fillStyle = pg; g.fillRect(-1500, -600, 4000, SUELO + 600);
  g.fillStyle = "#4a3426"; g.fillRect(-1500, 1350, 4000, 300);                 // el zócalo
  g.fillStyle = "#2a1c14"; g.fillRect(-1500, 1345, 4000, 10);
  const sg = g.createLinearGradient(0, SUELO, 0, 2400); sg.addColorStop(0, "#6a4a30"); sg.addColorStop(1, "#2a1c12");
  g.fillStyle = sg; g.fillRect(-1500, SUELO, 4000, 800);
  // la ventana con el sol de la mañana
  const wg = g.createLinearGradient(0, 640, 0, 1120); wg.addColorStop(0, "#f6d6a0"); wg.addColorStop(1, "#f2a65a");
  g.fillStyle = wg; g.fillRect(-140, 640, 300, 480);
  g.strokeStyle = "#2a1c12"; g.lineWidth = 18; g.strokeRect(-140, 640, 300, 480); g.lineWidth = 10; g.beginPath(); g.moveTo(10, 640); g.lineTo(10, 1120); g.stroke();
  k.rayosLuz(g, t, 10, 700, -0.45, 700, 1300, 0.9 * sol, "255,226,170", 6, 2);
  k.luzCalida(g, 200, 1400, 900, 0.7 * sol);
  // el perchero con las llaves y un cuadro
  g.fillStyle = "#2a1c12"; g.fillRect(300, 980, 140, 14);
  for (const hx of [320, 370, 420]) { g.fillStyle = "#c8a060"; g.beginPath(); g.arc(hx, 1000, 6, 0, 7); g.fill(); }
  if (!o.sinLlaves) { g.strokeStyle = "#d9b060"; g.lineWidth = 4; g.beginPath(); g.arc(370, 1026, 14, 0, 7); g.stroke(); g.fillStyle = "#d9b060"; g.fillRect(366, 1036, 8, 30); }
  // la puerta de casa (vista de dentro): afuera, niebla luminosa
  g.save();
  puerta(g, PUERTA_CASA.x, SUELO, PUERTA_CASA.w, PUERTA_CASA.h, { abre, luz: 0.6 + 0.8 * abre, t });
  g.restore();
  if (o.niebla && abre > 0.05) { g.save(); g.globalCompositeOperation = "lighter"; k.luzCalida(g, PUERTA_CASA.x + 60, SUELO - 400, 600, o.niebla * abre, "230,225,220"); g.restore(); }
  // el polvo en la luz (se para si `quieto`)
  const az = k.azar(31), tt = o.quieto !== undefined ? o.quieto : t;
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 70; i++) { const x = -100 + az() * 700, y = 700 + ((az() * 900 + tt * 25) % 900), s = 2 + az() * 3; g.fillStyle = `rgba(255,236,200,${(0.25 + 0.35 * az()) * sol * polvo})`; g.fillRect(x + Math.sin(tt + i) * 14, y, s, s); }
  g.restore();
  const ss = gente(g, t, o.gente || []);
  if (o.extra) o.extra(g, ss);
  g.restore();
  return ss;
}

// ---------------------------------------------------------------- el comedor con la familia
export function escenaComedor(g, t, c, o = {}) {
  cam0(g, c);
  const pg = g.createLinearGradient(0, 300, 0, SUELO); pg.addColorStop(0, "#3a2a20"); pg.addColorStop(1, "#5a3e2a");
  g.fillStyle = pg; g.fillRect(-1500, -600, 4000, SUELO + 600);
  g.fillStyle = "#6a4a30"; g.fillRect(-1500, SUELO, 4000, 800);
  k.luzCalida(g, 540, 900, 900, 0.9);
  // la lámpara colgante
  g.strokeStyle = "#1a120c"; g.lineWidth = 5; g.beginPath(); g.moveTo(540, 300); g.lineTo(540, 760); g.stroke();
  g.fillStyle = "#f6c487"; g.beginPath(); g.moveTo(470, 820); g.lineTo(610, 820); g.lineTo(575, 760); g.lineTo(505, 760); g.closePath(); g.fill();
  k.brillo(g, 540, 830, 320, "255,214,150", 0.8);
  const ss = gente(g, t, o.gente || []);
  // la mesa delante
  g.fillStyle = "#5a3a22"; k.redondo(g, 150, 1360, 780, 40, 10); g.fill();
  g.fillStyle = "#3a2618"; g.fillRect(190, 1400, 30, 250); g.fillRect(860, 1400, 30, 250);
  for (const [x, col] of [[300, "#f1ece4"], [540, "#f1ece4"], [780, "#f1ece4"]]) { g.fillStyle = col; g.beginPath(); g.ellipse(x, 1352, 60, 12, 0, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#c9372c"; k.redondo(g, 420, 1300, 40, 52, 8); g.fill();                       // una taza
  if (o.extra) o.extra(g, ss);
  g.restore();
  return ss;
}

// ---------------------------------------------------------------- la calle de la ciudad
// o: { hora (0 mañana, 1 atardecer, 2 noche), niebla (0..1), gente, extra(g, ss), autos: [{ x, mira }], semaforo: { x, rojo } }
const azE = k.azar(77);
const EDIFICIOS = Array.from({ length: 16 }, (_, i) => ({ x: -1400 + i * 260 + azE() * 40, w: 220 + azE() * 60, h: 600 + azE() * 700, tono: azE() }));
export function escenaCalle(g, t, c, o = {}) {
  const { hora = 0, niebla = 0 } = o;
  cam0(g, c);
  const cielo = [["#f6c487", "#f2d6b0"], ["#7a3f3a", "#f2a65a"], ["#07080d", "#1a1626"]][hora];
  const cg = g.createLinearGradient(0, -600, 0, SUELO); cg.addColorStop(0, cielo[0]); cg.addColorStop(1, cielo[1]);
  g.fillStyle = cg; g.fillRect(-2000, -800, 5000, SUELO + 800);
  for (const e of EDIFICIOS) {
    const base = hora === 2 ? 14 : hora === 1 ? 60 : 110, col = base + e.tono * 30;
    g.fillStyle = `rgb(${col},${col * 0.82},${col * 0.7})`; g.fillRect(e.x, SUELO - 200 - e.h, e.w, e.h + 200);
    for (let wy = SUELO - 160 - e.h + 60; wy < SUELO - 260; wy += 90) for (let wx = e.x + 30; wx < e.x + e.w - 40; wx += 60) {
      const enc = hora === 0 ? 0.15 : ((wx * 13 + wy * 7) % 10) / 10 > 0.4 ? 0.9 : 0.1;
      g.fillStyle = hora === 0 ? "rgba(255,240,220,0.35)" : `rgba(255,200,120,${enc})`; g.fillRect(wx, wy, 30, 44);
    }
  }
  // la acera y la calle
  g.fillStyle = hora === 2 ? "#1a1614" : "#8a7a6a"; g.fillRect(-2000, SUELO - 200, 5000, 200);
  g.fillStyle = hora === 2 ? "#0e0c0c" : "#3a3634"; g.fillRect(-2000, SUELO, 5000, 900);
  g.fillStyle = hora === 2 ? "#3a3634" : "#e9e1d6"; for (let x = -2000; x < 3000; x += 160) g.fillRect(x, SUELO + 180, 90, 12);
  // las farolas
  for (let x = -1200; x < 2600; x += 700) {
    g.fillStyle = "#1a1412"; g.fillRect(x, SUELO - 880, 14, 880); g.fillRect(x - 60, SUELO - 880, 74, 12);
    if (hora > 0) { k.brillo(g, x - 50, SUELO - 860, 200, "255,214,150", 0.8); k.luzCalida(g, x - 50, SUELO - 200, 400, 0.6); }
  }
  if (o.semaforo) semaforo(g, o.semaforo.x, o.semaforo.rojo);
  for (const a of o.autos || []) auto(g, a.x, SUELO + 120, 1, a.mira ?? 1, a.luces ?? hora > 0);
  if (niebla > 0) { g.save(); const ng = g.createLinearGradient(0, 300, 0, 2000); ng.addColorStop(0, `rgba(240,232,220,${niebla})`); ng.addColorStop(1, `rgba(240,232,220,${0.6 * niebla})`); g.fillStyle = ng; g.fillRect(-2000, -800, 5000, 3400); g.restore(); }
  const ss = gente(g, t, (o.gente || []).map((p) => ({ ...p, y: p.y ?? SUELO - 120 - k.alturaCadera(p.P) * (p.esc ?? 1) })));
  if (o.extra) o.extra(g, ss);
  if (hora === 2) { g.fillStyle = "rgba(4,4,8,0.35)"; g.fillRect(-2000, -800, 5000, 3400); }
  g.restore();
  return ss;
}

export function auto(g, x, y, esc = 1, mira = 1, luces = true) {
  g.save(); g.translate(x, y); g.scale(mira * esc, esc);
  g.fillStyle = "#2a3a5a"; k.redondo(g, -230, -150, 460, 110, 30); g.fill();
  g.fillStyle = "#3a4e74"; g.beginPath(); g.moveTo(-130, -150); g.lineTo(-80, -240); g.lineTo(110, -240); g.lineTo(170, -150); g.closePath(); g.fill();
  g.fillStyle = "#9ab4d8"; g.beginPath(); g.moveTo(-110, -155); g.lineTo(-72, -228); g.lineTo(10, -228); g.lineTo(10, -155); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(25, -155); g.lineTo(25, -228); g.lineTo(100, -228); g.lineTo(150, -155); g.closePath(); g.fill();
  for (const rx of [-140, 140]) { g.fillStyle = "#141214"; g.beginPath(); g.arc(rx, -40, 46, 0, 7); g.fill(); g.fillStyle = "#6a6a70"; g.beginPath(); g.arc(rx, -40, 20, 0, 7); g.fill(); }
  if (luces) { g.fillStyle = "#fff2c8"; g.fillRect(212, -130, 18, 24); k.brillo(g, 240, -118, 160, "255,240,200", 0.9); }
  g.restore();
}

export function semaforo(g, x, rojo = 1) {
  g.fillStyle = "#1a1818"; g.fillRect(x - 8, SUELO - 760, 16, 760); k.redondo(g, x - 40, SUELO - 900, 80, 200, 14); g.fill();
  const r = rojo > 0.5;
  g.fillStyle = r ? "#ff3a2a" : "#3a1410"; g.beginPath(); g.arc(x, SUELO - 860, 24, 0, 7); g.fill();
  g.fillStyle = !r ? "#3aff8a" : "#0f2a18"; g.beginPath(); g.arc(x, SUELO - 740, 24, 0, 7); g.fill();
  k.brillo(g, x, r ? SUELO - 860 : SUELO - 740, 120, r ? "255,80,60" : "80,255,140", 0.8);
}

// Una cúpula de luz alrededor de (x, y) de radio r; u: 0..1 se forma.
export function cupula(g, t, x, y, r, u) {
  if (u <= 0.003) return;
  g.save(); g.globalCompositeOperation = "lighter";
  const rr = r * k.entra(u);
  const cg = g.createRadialGradient(x, y, rr * 0.6, x, y, rr); cg.addColorStop(0, "rgba(255,214,150,0)"); cg.addColorStop(0.85, `rgba(255,214,150,${0.18 * u})`); cg.addColorStop(1, `rgba(255,236,200,${0.55 * u})`);
  g.fillStyle = cg; g.beginPath(); g.arc(x, y, rr, Math.PI, 2 * Math.PI); g.closePath(); g.fill();
  g.strokeStyle = `rgba(255,236,200,${0.8 * u})`; g.lineWidth = 6; g.beginPath(); g.arc(x, y, rr, Math.PI, 2 * Math.PI); g.stroke();
  for (let i = 0; i < 6; i++) { const a = Math.PI + (i / 6) * Math.PI + t * 0.4; k.brillo(g, x + Math.cos(a) * rr, y + Math.sin(a) * rr, 50, "255,236,200", 0.6 * u); }
  g.restore();
}

// ---------------------------------------------------------------- el cruce de caminos y el cartel
export function escenaCruce(g, t, c, cual = 0, al = 0) {
  cam0(g, c);
  const cg = g.createLinearGradient(0, -400, 0, 1300); cg.addColorStop(0, "#f6c487"); cg.addColorStop(1, "#f2e2c8"); g.fillStyle = cg; g.fillRect(-1500, -600, 4000, 1900);
  g.fillStyle = "#5a6a3a"; g.fillRect(-1500, 1300, 4000, 1200);
  g.fillStyle = "#c8a878"; g.beginPath(); g.moveTo(440, 2400); g.lineTo(640, 2400); g.lineTo(560, 1500); g.lineTo(520, 1500); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(530, 1520); g.lineTo(-400, 1320); g.lineTo(-400, 1350); g.lineTo(520, 1560); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(550, 1520); g.lineTo(1500, 1320); g.lineTo(1500, 1350); g.lineTo(560, 1560); g.closePath(); g.fill();
  // el cartel
  g.fillStyle = "#4a3426"; g.fillRect(530, 900, 22, 640);
  for (const [lado, i] of [[-1, 0], [1, 1]]) {
    const y = 950 + i * 140, enc = cual === i ? al : 0;
    g.save(); g.translate(541, y);
    g.fillStyle = k.mezColor("#8a6a48", "#ffd36a", enc); g.beginPath(); g.moveTo(0, -45); g.lineTo(lado * 230, -45); g.lineTo(lado * 290, 0); g.lineTo(lado * 230, 45); g.lineTo(0, 45); g.closePath(); g.fill();
    g.restore();
    if (enc > 0) k.brillo(g, 541 + lado * 150, y, 300, "255,214,150", enc);
  }
  g.restore();
}

// ---------------------------------------------------------------- la escalera
export const PELDANO = { w: 150, h: 95, n: 9, x0: 120 };
export const escalon = (i) => [PELDANO.x0 + i * PELDANO.w, SUELO - i * PELDANO.h];
export function escenaEscalera(g, t, c, o = {}) {
  cam0(g, c);
  const cg = g.createLinearGradient(0, -400, 0, SUELO); cg.addColorStop(0, "#3a2a40"); cg.addColorStop(1, "#c88a5a"); g.fillStyle = cg; g.fillRect(-1500, -1200, 4000, SUELO + 1200);
  g.fillStyle = "#2a2028"; g.fillRect(-1500, SUELO, 4000, 800);
  for (let i = 0; i < PELDANO.n; i++) { const [x, y] = escalon(i); g.fillStyle = k.mezColor("#4a3a3a", "#6a5040", i / PELDANO.n); g.fillRect(x, y - PELDANO.h, PELDANO.w + 3, SUELO - y + PELDANO.h); g.fillStyle = "rgba(255,214,150,0.25)"; g.fillRect(x, y - PELDANO.h, PELDANO.w, 6); }
  const [xa, ya] = escalon(PELDANO.n - 1);
  k.luzCalida(g, xa + 120, ya - 300, 700, 0.8 * (o.cima ?? 0.5));
  const ss = gente(g, t, o.gente || []);
  if (o.extra) o.extra(g, ss);
  g.restore();
  return ss;
}

// ---------------------------------------------------------------- la casa por fuera
// o: { hora (1 atardecer, 2 noche), abre, envuelve (0..1 luz cálida sobre la casa), cruz (0..1), gente, extra }
export const CASA = { x: 540, w: 760, h: 560 };
export function escenaCasaFuera(g, t, c, o = {}) {
  const { hora = 1, abre = 0, envuelve = 0, cruz = 0 } = o;
  cam0(g, c);
  const cielo = hora === 1 ? ["#3a2a48", "#f2a65a"] : ["#05060c", "#141626"];
  const cg = g.createLinearGradient(0, -900, 0, SUELO); cg.addColorStop(0, cielo[0]); cg.addColorStop(1, cielo[1]); g.fillStyle = cg; g.fillRect(-2000, -1400, 5000, SUELO + 1400);
  const az = k.azar(5); if (hora === 2) for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(235,235,255,${0.3 + 0.5 * az()})`; g.fillRect(-1200 + az() * 3400, -1300 + az() * 2300, 3, 3); }
  g.fillStyle = hora === 1 ? "#3a3020" : "#0e100c"; g.fillRect(-2000, SUELO, 5000, 900);
  const x0 = CASA.x - CASA.w / 2, y0 = SUELO - CASA.h;
  g.fillStyle = hora === 1 ? "#6a4a38" : "#2a2024"; g.fillRect(x0, y0, CASA.w, CASA.h);
  g.fillStyle = hora === 1 ? "#4a2a22" : "#181216"; g.beginPath(); g.moveTo(x0 - 60, y0); g.lineTo(CASA.x, y0 - 320); g.lineTo(x0 + CASA.w + 60, y0); g.closePath(); g.fill();
  for (const wx of [x0 + 90, x0 + CASA.w - 250]) { const wg = g.createLinearGradient(0, y0 + 120, 0, y0 + 320); wg.addColorStop(0, "#ffd9a0"); wg.addColorStop(1, "#e8833a"); g.fillStyle = wg; g.fillRect(wx, y0 + 120, 160, 200); g.strokeStyle = "#2a1c12"; g.lineWidth = 10; g.strokeRect(wx, y0 + 120, 160, 200); k.luzCalida(g, wx + 80, y0 + 220, 300, 0.7); }
  puerta(g, CASA.x, SUELO, 170, 330, { abre, luz: 1 + abre, t });
  if (envuelve > 0) { k.luzCalida(g, CASA.x, y0, 1100, 0.8 * envuelve); g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,214,150,${0.5 * envuelve})`; g.lineWidth = 8; g.beginPath(); g.arc(CASA.x, SUELO, 760, Math.PI, 2 * Math.PI); g.stroke(); g.restore(); }
  if (cruz > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = cruz; g.fillStyle = "rgba(255,226,170,0.9)"; g.shadowColor = "rgba(255,214,150,1)"; g.shadowBlur = 60; g.fillRect(CASA.x - 14, 220, 28, 330); g.fillRect(CASA.x - 110, 310, 220, 28); g.restore(); k.brillo(g, CASA.x, 360, 700, "255,226,170", 0.6 * cruz); }
  const ss = gente(g, t, o.gente || []);
  if (o.extra) o.extra(g, ss);
  g.restore();
  return ss;
}
