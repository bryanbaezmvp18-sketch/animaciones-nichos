// Las piezas de este vídeo: el escritorio (ella sentada, el documento y la pluma), el reloj de arena, la brújula, la nube
// de lluvia, la maceta con el brote y el viento.
import * as k from "#kit";
import * as m from "./mundo.js";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
export const SUELO = 1650;

// ---------------------------------------------------------------- el escritorio
// Ella sentada a la izquierda, mirando a la derecha; la mesa con la lámpara y el papel. o: { P, firma (0..1 lo
// escrito), pluma ({ baja 0..1 } o null), papelOro (0..1), volando (0..1 papeles que vuelan), extra(g, s), triste, ojos }
export const SILLA = [400, 1410], PAPEL = [740, 1322];
export function escritorio(g, t, c, o = {}) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const pg = g.createLinearGradient(0, 300, 0, SUELO); pg.addColorStop(0, "#120e0d"); pg.addColorStop(1, "#231a14"); g.fillStyle = pg; g.fillRect(-1500, -800, 4000, SUELO + 800);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45; g.drawImage(k.manchas, -1500, -800, 4000, SUELO + 800); g.restore();
  g.fillStyle = "#1a120d"; g.fillRect(-1500, SUELO, 4000, 800);
  // un cuadro en la pared y la ventana de noche
  g.fillStyle = "#0b1220"; g.fillRect(80, 600, 300, 380); g.strokeStyle = "#2a211b"; g.lineWidth = 16; g.strokeRect(80, 600, 300, 380);
  for (let i = 0; i < 20; i++) { g.fillStyle = "rgba(230,235,255,0.5)"; g.fillRect(100 + ((i * 53) % 260), 620 + ((i * 97) % 340), 2, 2); }
  // la silla
  g.fillStyle = "#2a1c14"; g.fillRect(SILLA[0] - 120, SILLA[1] - 4, 170, 22); g.fillRect(SILLA[0] - 120, SILLA[1] - 230, 20, 250); g.fillRect(SILLA[0] - 110, SILLA[1] + 18, 14, 230); g.fillRect(SILLA[0] + 30, SILLA[1] + 18, 14, 230);
  // la persona
  const P = k.conVida(o.P || k.postura("sentada", "sostiene algo", 0.7, { torso: 0.1 }), t, 4);
  const s = k.persona(g, SILLA[0], SILLA[1], P, { t, semilla: 4, triste: o.triste ?? 0.5, ojos: o.ojos });
  // la mesa
  const mg = g.createLinearGradient(0, 1310, 0, 1360); mg.addColorStop(0, "#6a4a30"); mg.addColorStop(1, "#3a2618");
  g.fillStyle = mg; g.fillRect(560, 1330, 460, 30); g.fillStyle = "#2a1c12"; g.fillRect(580, 1360, 24, 290); g.fillRect(975, 1360, 24, 290);
  // la lámpara
  g.fillStyle = "#3a2c22"; g.beginPath(); g.ellipse(940, 1326, 40, 9, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#6b5442"; g.lineWidth = 8; g.beginPath(); g.moveTo(940, 1322); g.lineTo(940, 1150); g.stroke();
  g.fillStyle = "#f6c487"; g.beginPath(); g.moveTo(885, 1110); g.lineTo(995, 1110); g.lineTo(1025, 1170); g.lineTo(855, 1170); g.closePath(); g.fill();
  k.luzCalida(g, 880, 1250, 620, 0.95); k.brillo(g, 940, 1170, 160, "255,214,150", 0.6);
  // el papel (plano sobre la mesa, en perspectiva)
  const [px, py] = PAPEL, oro = o.papelOro || 0;
  g.fillStyle = k.mezColor("#f4ead6", "#ffe2a0", oro); g.beginPath(); g.moveTo(px - 110, py); g.lineTo(px + 110, py); g.lineTo(px + 130, py + 10); g.lineTo(px - 90, py + 10); g.closePath(); g.fill();
  if (oro > 0) k.brillo(g, px, py, 260 * oro + 60, "255,214,150", 0.8 * oro);
  // los papeles que vuelan
  if (o.volando > 0) { const az = k.azar(3); for (let i = 0; i < 6; i++) { const u = o.volando, x = px + (az() - 0.3) * 600 * u, y = py - az() * 700 * u + 300 * u * u; g.save(); g.translate(x, y); g.rotate(u * (az() - 0.5) * 8); g.fillStyle = "#f1ece0"; g.fillRect(-50, -66, 100, 132); g.restore(); } }
  // la pluma, en su mano
  if (o.pluma) {
    const hx = s.manoA[0] + 6, hy = s.manoA[1], ty = mz(hy + 20, py - 4, o.pluma.baja ?? 1), tx = mz(hx + 30, px - 40 + 80 * (o.firma || 0), o.pluma.baja ?? 1);
    g.strokeStyle = "#1a1418"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(tx - 50, ty - 70); g.lineTo(tx, ty); g.stroke();
    g.strokeStyle = "#d9b060"; g.lineWidth = 4; g.beginPath(); g.moveTo(tx - 50, ty - 70); g.lineTo(tx - 40, ty - 56); g.stroke();
  }
  // la firma
  if (o.firma > 0) { g.strokeStyle = oro > 0.5 ? "#a8741e" : "#1a2a5a"; g.lineWidth = 3; g.beginPath(); for (let x = 0; x <= 90 * o.firma; x += 3) { const y = py + 5 + Math.sin(x * 0.25) * 3; x ? g.lineTo(px - 50 + x, y) : g.moveTo(px - 50, y); } g.stroke(); }
  if (o.extra) o.extra(g, s);
  g.restore();
  return s;
}

// ---------------------------------------------------------------- el reloj de arena
export function relojArena(g, t, cae, gira = 0) {
  const bg = g.createRadialGradient(540, 1100, 0, 540, 1100, 1200); bg.addColorStop(0, "#2a1c16"); bg.addColorStop(1, "#070505"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  k.luzCalida(g, 540, 1100, 800, 0.8);
  g.save(); g.translate(540, 1150); g.rotate(gira);
  g.fillStyle = "#4a2e1a"; g.fillRect(-260, -470, 520, 40); g.fillRect(-260, 430, 520, 40);
  g.fillStyle = "#3a2414"; g.fillRect(-240, -430, 26, 860); g.fillRect(214, -430, 26, 860);
  // el cristal
  const cristal = () => { g.beginPath(); g.moveTo(-190, -430); g.quadraticCurveTo(-190, -80, -14, 0); g.quadraticCurveTo(-190, 80, -190, 430); g.lineTo(190, 430); g.quadraticCurveTo(190, 80, 14, 0); g.quadraticCurveTo(190, -80, 190, -430); g.closePath(); };
  g.save(); cristal(); g.clip();
  g.fillStyle = "rgba(180,200,230,0.08)"; g.fillRect(-200, -440, 400, 880);
  // la arena: arriba baja, abajo sube
  const arriba = 1 - cae, abajo = cae;
  g.fillStyle = "#e8b468"; g.fillRect(-200, -430 + 380 * (1 - arriba), 400, 380 * arriba + 2);
  g.beginPath(); g.moveTo(-200, 430); g.lineTo(-200, 430 - 340 * abajo + 40); g.quadraticCurveTo(0, 430 - 400 * abajo - 30, 200, 430 - 340 * abajo + 40); g.lineTo(200, 430); g.closePath(); g.fill();
  g.fillStyle = "#e8b468"; g.fillRect(-4, 0, 8, 430 - 340 * abajo);
  g.restore();
  cristal(); g.strokeStyle = "rgba(220,230,255,0.4)"; g.lineWidth = 5; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.ellipse(-110, -260, 22, 120, 0.2, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- la brújula
export function brujula(g, t, ang, luz) {
  const bg = g.createRadialGradient(540, 1120, 0, 540, 1120, 1200); bg.addColorStop(0, "#2a1c16"); bg.addColorStop(1, "#070505"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  if (luz > 0) { k.rayosLuz(g, t, 540, -150, 0, 700, 1200, 0.9 * luz); k.luzCalida(g, 540, 600, 600, 0.8 * luz); }
  g.save(); g.translate(540, 1180);
  g.fillStyle = "#8a6a3a"; g.beginPath(); g.arc(0, 0, 360, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#f1ece0"; g.beginPath(); g.arc(0, 0, 320, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#3a2a1e"; g.lineWidth = 4;
  for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2, r0 = i % 9 === 0 ? 260 : 290; g.beginPath(); g.moveTo(Math.sin(a) * r0, -Math.cos(a) * r0); g.lineTo(Math.sin(a) * 312, -Math.cos(a) * 312); g.stroke(); }
  g.fillStyle = "#3a2a1e"; g.font = "800 52px Figtree"; g.textAlign = "center"; g.fillText("N", 0, -200); g.fillText("S", 0, 236); g.fillText("E", 214, 18); g.fillText("O", -214, 18);
  g.rotate(ang);
  g.fillStyle = "#c9372c"; g.beginPath(); g.moveTo(0, -250); g.lineTo(30, 0); g.lineTo(-30, 0); g.closePath(); g.fill();
  g.fillStyle = "#5a5a66"; g.beginPath(); g.moveTo(0, 250); g.lineTo(30, 0); g.lineTo(-30, 0); g.closePath(); g.fill();
  g.fillStyle = "#d9b060"; g.beginPath(); g.arc(0, 0, 22, 0, Math.PI * 2); g.fill();
  g.restore();
  g.fillStyle = "rgba(255,255,255,0.1)"; g.beginPath(); g.ellipse(430, 1000, 90, 200, -0.5, 0, Math.PI * 2); g.fill();
  if (luz > 0) k.brillo(g, 540, 930, 220, "255,214,150", luz);
}

// ---------------------------------------------------------------- la nube de lluvia sobre ella
export function nubeLluvia(g, t, x, y, s = 1, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#3a3c48";
  for (const [dx, dy, r] of [[-90, 0, 70], [-20, -40, 90], [70, -10, 75], [0, 20, 80]]) { g.beginPath(); g.arc(dx, dy, r, 0, Math.PI * 2); g.fill(); }
  g.strokeStyle = "rgba(180,200,230,0.7)"; g.lineWidth = 3;
  for (let i = 0; i < 14; i++) { const xx = -120 + i * 18, yy = 70 + ((t * 600 + i * 37) % 220); g.beginPath(); g.moveTo(xx, yy); g.lineTo(xx - 4, yy + 26); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- la maceta con el brote
export function maceta(g, t, x, y, crece) {
  g.fillStyle = "#8a4a2a"; g.beginPath(); g.moveTo(x - 80, y - 120); g.lineTo(x + 80, y - 120); g.lineTo(x + 60, y); g.lineTo(x - 60, y); g.closePath(); g.fill();
  g.fillStyle = "#6a3a20"; g.fillRect(x - 90, y - 140, 180, 26);
  g.fillStyle = "#2a1c12"; g.fillRect(x - 78, y - 128, 156, 10);
  const h = 30 + 260 * crece;
  g.strokeStyle = "#5a9a4a"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y - 128); g.quadraticCurveTo(x + 16, y - 128 - h / 2, x, y - 128 - h); g.stroke();
  const hojas = Math.floor(1 + crece * 4);
  for (let i = 0; i < hojas; i++) { const yy = y - 128 - h * (0.3 + i * 0.18), lado = i % 2 ? 1 : -1, s = 26 + 10 * crece; g.fillStyle = "#7fbf6a"; g.beginPath(); g.ellipse(x + lado * s * 0.9, yy, s, s * 0.45, lado * 0.5, 0, Math.PI * 2); g.fill(); }
  k.brillo(g, x, y - 128 - h, 80, "220,255,190", 0.4);
}

// ---------------------------------------------------------------- el viento
const azV = k.azar(81);
const RAFAGAS = Array.from({ length: 50 }, () => ({ y: azV() * 1920, v: 1600 + azV() * 1400, l: 120 + azV() * 260, a: 0.08 + azV() * 0.2 }));
export function viento(g, t, al) {
  if (al <= 0.003) return;
  g.save(); g.lineCap = "round";
  for (const r of RAFAGAS) { const x = 1200 - ((t * r.v + r.y * 3) % 1600); g.strokeStyle = `rgba(210,220,240,${r.a * al})`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, r.y); g.lineTo(x + r.l, r.y - 10); g.stroke(); }
  g.restore();
}
