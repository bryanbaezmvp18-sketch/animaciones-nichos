// Las piezas de este vídeo, con planos distintos a los anteriores: la gente vista desde ARRIBA (cenital) en una plaza,
// las manos de la promesa, el chat del celular, la llanura enorme (gran general), el cielo visto desde abajo
// (contrapicado), los ruidos que giran, la ciudad que se apaga, la colina hacia la luz y la pantalla partida.
import * as k from "#kit";
import * as m from "./mundo.js";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
export const OTROS = ["#2F6F6A", "#5a4a8a", "#8a6a3a", "#3a5a8a", "#6a3a4a", "#4a6a3a", "#8a4a2a", "#3a3a3a"];

// ---------------------------------------------------------------- desde arriba
// Una persona vista desde arriba, en (x, y), mirando hacia ang (radianes; 0 = hacia abajo de la pantalla).
// fase: el paso (si anda); color: la chaqueta.
export function arriba(g, x, y, s, ang, { color = CINE.rojo, fase = null, al = 1, pelo = "#1c1512" } = {}) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(14, 18, 46, 30, 0, 0, Math.PI * 2); g.fill();
  const bz = fase === null ? 0 : Math.sin(fase) * 14;
  g.fillStyle = k.mezColor(color, "#000000", 0.25);
  g.beginPath(); g.ellipse(-40, bz, 11, 20, 0, 0, Math.PI * 2); g.ellipse(40, -bz, 11, 20, 0, 0, Math.PI * 2); g.fill();
  const cg = g.createRadialGradient(-10, -8, 4, 0, 0, 48); cg.addColorStop(0, k.mezColor(color, "#ffffff", 0.3)); cg.addColorStop(1, color);
  g.fillStyle = cg; k.redondo(g, -46, -22, 92, 44, 22); g.fill();
  const hg = g.createRadialGradient(-5, -3, 2, 0, 0, 20); hg.addColorStop(0, "#5a4030"); hg.addColorStop(1, pelo);
  g.fillStyle = hg; g.beginPath(); g.ellipse(0, 0, 17, 19, 0, 0, Math.PI * 2); g.fill();
  g.restore();
}

// La plaza de noche vista desde arriba: adoquines y el charco de luz de la farola en el centro.
export function plaza(g, t, luz = 1) {
  g.fillStyle = "#0c0a0a"; g.fillRect(-2500, -2500, 5000, 5000);
  for (let i = -24; i <= 24; i++) for (let j = -24; j <= 24; j++) {
    const x = i * 64 + (j % 2) * 32, y = j * 64, d = Math.hypot(x, y);
    const c = 26 + 18 * Math.max(0, 1 - d / 900);
    g.fillStyle = `rgb(${c},${c * 0.85},${c * 0.72})`; k.redondo(g, x - 29, y - 29, 58, 58, 10); g.fill();
  }
  k.luzCalida(g, 0, 0, 760, 0.95 * luz);
  g.fillStyle = "#1a1412"; g.beginPath(); g.arc(-120, -150, 16, 0, Math.PI * 2); g.fill();                   // la farola
  k.brillo(g, -120, -150, 180, "255,214,150", 0.7 * luz);
}

// ---------------------------------------------------------------- las manos de la promesa
// Dos manos que se enlazan por el meñique; separa: 0..1 se sueltan.
export function promesa(g, t, separa = 0) {
  const dx = 260 * su(separa);
  for (const lado of [-1, 1]) {
    g.save(); g.translate(540 + lado * (120 + dx), 1080); g.scale(lado, 1);
    const sg = g.createLinearGradient(-700, 0, 0, 0); sg.addColorStop(0, lado < 0 ? "#7a221b" : "#1f4a47"); sg.addColorStop(1, lado < 0 ? CINE.rojo : "#2F6F6A");
    g.fillStyle = sg; k.redondo(g, -760, -70, 640, 150, 60); g.fill();
    const pg = g.createLinearGradient(-160, -90, 40, 90); pg.addColorStop(0, "#e0a77c"); pg.addColorStop(1, "#8a5a38");
    g.fillStyle = pg; k.redondo(g, -160, -95, 170, 170, 64); g.fill();
    g.strokeStyle = "rgba(90,50,30,0.5)"; g.lineWidth = 4; for (const y of [-40, 0, 40]) { g.beginPath(); g.moveTo(-40, y); g.lineTo(4, y); g.stroke(); }
    // el meñique, que se curva hacia el otro
    g.strokeStyle = "#c98c62"; g.lineWidth = 32; g.lineCap = "round"; g.beginPath(); g.moveTo(-10, 60); g.quadraticCurveTo(60, 70 - 20 * lado, 96, 30); g.stroke();
    g.restore();
  }
  k.luzCalida(g, 540, 1080, 500, 0.8 * (1 - 0.6 * su(separa)));
}

// ---------------------------------------------------------------- el chat del celular
// mensajes: [{ texto, mio, t0 }]; escribiendo: 0..1 (los tres puntos); visto: texto de «visto».
export function chat(g, t, mensajes, escribiendo = 0, visto = null) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#120e0c"); bg.addColorStop(1, "#05040a"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  k.luzCalida(g, 540, 1100, 900, 0.4, "180,190,230");
  const X = 150, Y = 520, W = 780, H = 1280;
  g.fillStyle = "#0b0b0e"; k.redondo(g, X - 22, Y - 22, W + 44, H + 44, 70); g.fill();
  g.fillStyle = "#16151b"; k.redondo(g, X, Y, W, H, 54); g.fill();
  g.save(); k.redondo(g, X, Y, W, H, 54); g.clip();
  g.fillStyle = "#211f27"; g.fillRect(X, Y, W, 130);
  g.fillStyle = "#3a3846"; g.beginPath(); g.arc(X + 80, Y + 66, 38, 0, Math.PI * 2); g.fill();
  g.fillStyle = CINE.crema; g.font = "800 40px Figtree"; g.fillText("Amigos", X + 140, Y + 62);
  g.fillStyle = "rgba(241,236,232,0.55)"; g.font = "600 28px Figtree"; g.fillText("8 participantes", X + 140, Y + 100);
  let y = Y + 210;
  for (const mm of mensajes) {
    const u = k.entra(tr(t, mm.t0, mm.t0 + 0.25));
    if (u <= 0) continue;
    g.font = "700 36px Figtree"; const w = g.measureText(mm.texto).width + 60;
    const x = mm.mio ? X + W - 30 - w : X + 30;
    g.globalAlpha = u; g.fillStyle = mm.mio ? CINE.naranja : "#2b2a31"; k.redondo(g, x, y + (1 - u) * 30, w, 80, 30); g.fill();
    g.fillStyle = mm.mio ? "#1a120d" : CINE.crema; g.fillText(mm.texto, x + 30, y + 52 + (1 - u) * 30); g.globalAlpha = 1;
    if (mm.hora) { g.fillStyle = "rgba(241,236,232,0.45)"; g.font = "600 24px Figtree"; g.fillText(mm.hora, mm.mio ? x + w - 80 : x + 10, y + 112); }
    y += 140;
  }
  if (visto) { g.fillStyle = "rgba(241,236,232,0.55)"; g.font = "600 28px Figtree"; g.textAlign = "right"; g.fillText(visto, X + W - 40, y - 10); g.textAlign = "left"; }
  if (escribiendo > 0) {
    g.globalAlpha = escribiendo; g.fillStyle = "#2b2a31"; k.redondo(g, X + 30, y + 10, 150, 70, 30); g.fill();
    for (let i = 0; i < 3; i++) { g.fillStyle = `rgba(241,236,232,${0.4 + 0.5 * Math.max(0, Math.sin(t * 8 - i))})`; g.beginPath(); g.arc(X + 70 + i * 34, y + 45, 9, 0, Math.PI * 2); g.fill(); }
    g.globalAlpha = 1;
  }
  g.restore();
}

// ---------------------------------------------------------------- la llanura (ella diminuta)
const azS = k.azar(13);
const CIELO = Array.from({ length: 300 }, () => ({ x: azS() * 2400 - 660, y: azS() * 1600 - 200, s: 1 + azS() * 2.2, f: azS() * 6 }));
export function llanura(g, t, c, extra = null) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const hy = 1300;
  const cg = g.createLinearGradient(0, -800, 0, hy); cg.addColorStop(0, "#04050b"); cg.addColorStop(1, "#151826"); g.fillStyle = cg; g.fillRect(-3000, -1500, 7000, hy + 1500);
  for (const e of CIELO) { g.fillStyle = `rgba(235,235,255,${0.3 + 0.35 * Math.sin(t * 1.2 + e.f)})`; g.fillRect(e.x * 1.6, e.y, e.s, e.s); }
  g.fillStyle = "#0b0a0c"; g.fillRect(-3000, hy, 7000, 1500);
  // el banco y la farola, en el centro
  k.luzCalida(g, 540, hy + 40, 260, 0.9);
  g.fillStyle = "#141010"; g.fillRect(600, hy - 260, 6, 260); g.fillRect(560, hy - 262, 46, 5); k.brillo(g, 566, hy - 254, 70, "255,214,150", 0.9);
  g.fillStyle = "#2a1c14"; g.fillRect(490, hy - 36, 110, 8); g.fillRect(496, hy - 28, 6, 28); g.fillRect(588, hy - 28, 6, 28); g.fillRect(490, hy - 64, 110, 6);
  if (extra) extra(g, hy);
  g.restore();
}

// ---------------------------------------------------------------- contrapicado: ella de espaldas mirando el cielo
export function contrapicado(g, t, mirada = 0, luz = 0, silueta = true) {
  const cg = g.createLinearGradient(0, 0, 0, 1920); cg.addColorStop(0, "#03040a"); cg.addColorStop(0.7, "#141a30"); cg.addColorStop(1, "#2a2440"); g.fillStyle = cg; g.fillRect(0, 0, 1080, 1920);
  for (const e of CIELO) { g.fillStyle = `rgba(235,235,255,${0.35 + 0.35 * Math.sin(t * 1.4 + e.f)})`; g.fillRect((e.x + 660) / 2400 * 1080, (e.y + 200) / 1600 * 1500, e.s * 1.3, e.s * 1.3); }
  k.brillo(g, 760, 520, 220, "220,230,255", 0.5);
  if (luz > 0) k.luzCalida(g, 540, 300, 900, luz);
  // su silueta de espaldas: hombros y cabeza, abajo, enormes
  if (!silueta) return;
  g.save(); g.translate(540, 1920); g.rotate(-0.04 * mirada);
  g.fillStyle = "#0a0808"; g.beginPath(); g.moveTo(-480, 0); g.quadraticCurveTo(-460, -330, -170, -380); g.lineTo(170, -380); g.quadraticCurveTo(460, -330, 480, 0); g.closePath(); g.fill();
  g.fillStyle = "#0e0a0a"; k.redondo(g, -70, -470, 140, 120, 40); g.fill();
  g.beginPath(); g.ellipse(0, -560 - 20 * mirada, 130, 145, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(160,170,220,0.35)"; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -560 - 20 * mirada, 130, 145, 0, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  g.beginPath(); g.moveTo(-460, -60); g.quadraticCurveTo(-440, -330, -170, -380); g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- los ruidos que giran (desde arriba)
export const RUIDOS = ["bla, bla", "¿y tú qué?", "3 mensajes", "llamada perdida", "bla, bla, bla", "notificación", "jajaja", "¿dónde estás?"];
export function ruidos(g, t, al) {
  if (al <= 0.003) return;
  RUIDOS.forEach((r, i) => {
    const a = t * (0.4 + (i % 3) * 0.15) + i * 0.8, R = 260 + (i % 4) * 90;
    const x = Math.cos(a) * R, y = Math.sin(a) * R;
    g.save(); g.translate(x, y); g.globalAlpha = al * (0.6 + 0.4 * Math.sin(t * 3 + i));
    g.font = "800 34px Figtree"; const w = g.measureText(r).width + 40;
    g.fillStyle = "rgba(40,36,44,0.9)"; k.redondo(g, -w / 2, -30, w, 60, 26); g.fill();
    g.fillStyle = "#e9e1d6"; g.textAlign = "center"; g.fillText(r, 0, 12);
    g.restore();
  });
}

// ---------------------------------------------------------------- la ciudad que se apaga
const azV = k.azar(9);
const SKY = Array.from({ length: 11 }, (_, i) => ({ x: -60 + i * 110 + azV() * 20, w: 96 + azV() * 40, h: 500 + azV() * 650 }));
const VENT = []; for (const b of SKY) for (let y = 1700 - b.h + 40; y < 1660; y += 56) for (let x = b.x + 14; x < b.x + b.w - 20; x += 32) VENT.push({ x, y, t: azV() });
export function ciudad(g, t, apaga) {
  const cg = g.createLinearGradient(0, 0, 0, 1700); cg.addColorStop(0, "#04050b"); cg.addColorStop(1, "#1a1626"); g.fillStyle = cg; g.fillRect(0, 0, 1080, 1920);
  for (const b of SKY) { g.fillStyle = "#0e0c12"; g.fillRect(b.x, 1700 - b.h, b.w, b.h + 220); }
  for (const v of VENT) { const on = v.t > apaga; if (on) { g.fillStyle = "rgba(255,200,120,0.85)"; g.fillRect(v.x, v.y, 16, 24); } else { g.fillStyle = "rgba(40,40,60,0.6)"; g.fillRect(v.x, v.y, 16, 24); } }
  g.fillStyle = "#08070a"; g.fillRect(0, 1700, 1080, 220);
  k.luzCalida(g, 540, 1500, 900, 0.5 * (1 - apaga));
}

// ---------------------------------------------------------------- la colina hacia la luz
export const cuesta = (x) => 1700 - (x - 100) * 0.55;
export function colina(g, t, c, luz, extra = null) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const cg = g.createLinearGradient(0, -400, 0, 1800); cg.addColorStop(0, "#05060c"); cg.addColorStop(1, "#1c1a2a"); g.fillStyle = cg; g.fillRect(-2000, -1200, 5000, 3600);
  for (const e of CIELO) { g.fillStyle = `rgba(235,235,255,${0.3 * (1 - luz * 0.5)})`; g.fillRect(e.x, e.y - 300, e.s, e.s); }
  const tx = 1150, ty = cuesta(tx);
  k.brillo(g, tx, ty - 60, 500 + 700 * luz, "255,214,150", 0.5 + 0.5 * luz); k.luzCalida(g, tx, ty, 1100, 0.5 + 0.5 * luz);
  g.fillStyle = "#0a0908"; g.beginPath(); g.moveTo(-2000, 2600); g.lineTo(-2000, cuesta(-2000)); g.lineTo(tx, ty); g.quadraticCurveTo(tx + 200, ty - 20, 3000, ty + 300); g.lineTo(3000, 2600); g.closePath(); g.fill();
  g.strokeStyle = `rgba(255,214,150,${0.3 + 0.4 * luz})`; g.lineWidth = 4; g.beginPath(); g.moveTo(-600, cuesta(-600)); g.lineTo(tx, ty); g.stroke();
  if (extra) extra(g);
  g.restore();
}

// ---------------------------------------------------------------- la pantalla partida
export function partida(g, t, izq, der, tachar) {
  g.fillStyle = "#07060a"; g.fillRect(0, 0, 1080, 1920);
  for (const [x, dib, titulo, col] of [[40, izq, "SOLEDAD", "255,214,150"], [560, der, "ABANDONO", "201,55,44"]]) {
    g.save(); k.redondo(g, x, 560, 480, 1100, 30); g.clip();
    dib(g, x);
    g.restore();
    g.strokeStyle = `rgba(${col},0.6)`; g.lineWidth = 4; k.redondo(g, x, 560, 480, 1100, 30); g.stroke();
    g.font = "900 64px Figtree"; g.textAlign = "center"; g.fillStyle = `rgb(${col})`; g.fillText(titulo, x + 240, 1760);
    if (titulo === "ABANDONO" && tachar > 0) { g.strokeStyle = "#ff4a3a"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(x + 40, 1742); g.lineTo(x + 40 + 400 * su(tachar), 1742 - 10 * su(tachar)); g.stroke(); }
    g.textAlign = "left";
  }
}
