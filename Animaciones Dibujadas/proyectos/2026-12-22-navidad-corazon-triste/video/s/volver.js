// Las piezas de «Volver a empezar»: las ruinas que se reconstruyen, la vasija rota unida con oro, la botella de lágrimas.
import * as k from "#kit";
import * as tr_ from "./traicion.js";
import * as si from "./sigues.js";
import * as co from "./corazon.js";
import * as mi from "./miedo.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { ella, ELLA, conCam, amanecer, lluvia, oscuro, corazonLuz, corazon, ellaPie, AMIGA, amiga, confeti, corazonesSuben } = tr_;
export const { sillaVacia, recuerdos, camaNoche, gentePasa } = si;
export const mascara = co.mascara, libro = mi.libro;

// ---------------------------------------------------------------- las ruinas de la casa, que se reconstruyen
// u: 0 en ruinas, 1 en pie. Cada ladrillo vuela de su sitio en el suelo a su sitio en la pared.
const LAD = (() => { const L = [], az = k.azar(44); for (let j = 0; j < 12; j++) for (let i = 0; i < 9; i++) { const x = 160 + i * 84 + (j % 2) * 42, y = 1640 - j * 44; if (x > 900) continue; const ruina = j < 3 || (j < 6 && az() < 0.6) || (i < 2 && j < 9 && az() < 0.7); L.push({ x, y, ruina, sx: 100 + az() * 880, sy: 1680 + az() * 60, r: (az() - 0.5) * 2, d: az() }); } return L; })();
export function ruinas(g, t, u, { cielo = 0 } = {}) {
  const bg = g.createLinearGradient(0, 0, 0, 1900); bg.addColorStop(0, k.mezColor("#1a1820", "#f6b070", cielo)); bg.addColorStop(1, k.mezColor("#0a0808", "#7a3a40", cielo)); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  if (cielo > 0) k.brillo(g, 860, 900, 800, "255,200,140", 0.6 * cielo);
  g.fillStyle = k.mezColor("#141010", "#3a2228", cielo); g.fillRect(0, 1700, 1080, 220);
  for (const b of LAD) {
    let x = b.x, y = b.y, r = 0;
    if (!b.ruina) { const v = su(tr(u, b.d * 0.6, b.d * 0.6 + 0.4)); x = mz(b.sx, b.x, v); y = mz(b.sy, b.y, v) - Math.sin(Math.PI * v) * 160; r = b.r * (1 - v); }
    g.save(); g.translate(x + 40, y + 20); g.rotate(r);
    g.fillStyle = "#8a4a34"; g.fillRect(-40, -20, 80, 40); g.fillStyle = "rgba(255,200,160,0.18)"; g.fillRect(-40, -20, 80, 8); g.strokeStyle = "#3a1e16"; g.lineWidth = 3; g.strokeRect(-40, -20, 80, 40);
    g.restore();
  }
  // el tejado y la ventana encendida, cuando la casa está en pie
  const techo = su(tr(u, 0.75, 1));
  if (techo > 0) {
    g.save(); g.globalAlpha = techo; g.translate(0, -60 * (1 - techo));
    g.fillStyle = "#5a2a24"; g.beginPath(); g.moveTo(120, 1140); g.lineTo(540, 880); g.lineTo(960, 1140); g.closePath(); g.fill();
    g.fillStyle = "#ffd9a0"; g.fillRect(470, 1300, 140, 140); k.brillo(g, 540, 1370, 260, "255,214,150", 0.8);
    g.restore();
  }
}

// ---------------------------------------------------------------- la vasija: se rompe, y luego se une con oro y florece
const PIEZAS = [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]];
export function vasija(g, t, x, y, s, { rompe = 0, une = 0, flores = 0 } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const sep = rompe * (1 - une);
  const forma = () => { g.beginPath(); g.moveTo(-60, -230); g.quadraticCurveTo(-70, -170, -150, -90); g.quadraticCurveTo(-210, 40, -130, 170); g.quadraticCurveTo(0, 230, 130, 170); g.quadraticCurveTo(210, 40, 150, -90); g.quadraticCurveTo(70, -170, 60, -230); g.closePath(); };
  PIEZAS.forEach(([sx, sy], i) => {
    g.save(); g.translate(sx * sep * 120 + (i % 3) * sep * 20, sy * sep * 80 + sep * sep * 220); g.rotate(sx * sep * 0.4);
    g.beginPath(); g.rect(sx < 0 ? -260 : 0, sy < 0 ? -260 : sy === 0 ? -60 : 80, 260, sy === 0 ? 140 : 200); g.clip();
    const vg = g.createLinearGradient(-180, 0, 180, 0); vg.addColorStop(0, "#2a5a8c"); vg.addColorStop(0.45, "#5f9ad8"); vg.addColorStop(1, "#1e3f66"); g.fillStyle = vg; forma(); g.fill();
    g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 6; g.beginPath(); g.arc(0, 20, 110, 3.6, 4.6); g.stroke();
    g.restore();
  });
  // las grietas de oro
  if (une > 0) {
    g.save(); g.strokeStyle = `rgba(242,200,90,${su(une)})`; g.lineWidth = 12; g.lineCap = "round"; g.shadowColor = "rgba(255,214,120,0.9)"; g.shadowBlur = 24;
    g.beginPath(); g.moveTo(0, -230); g.lineTo(-12, -120); g.lineTo(14, -40); g.lineTo(-6, 60); g.lineTo(10, 200); g.stroke();
    g.beginPath(); g.moveTo(-190, -60); g.lineTo(-80, -50); g.lineTo(0, -60); g.lineTo(100, -70); g.lineTo(190, -50); g.stroke();
    g.beginPath(); g.moveTo(-170, 80); g.lineTo(-60, 86); g.lineTo(60, 76); g.lineTo(170, 84); g.stroke();
    g.restore();
  }
  // las flores que salen de la boca
  if (flores > 0) {
    const cols = ["#ef6a8a", "#F2A65A", "#f2e06a", "#b384e0", "#ef6a6a"];
    for (let i = 0; i < 5; i++) {
      const a = su(tr(flores, i * 0.12, i * 0.12 + 0.5)); if (a <= 0) continue;
      const ang = -Math.PI / 2 + (i - 2) * 0.35, l = 160 * a, fx = Math.cos(ang) * l, fy = -230 + Math.sin(ang) * l;
      g.strokeStyle = "#4a7a3a"; g.lineWidth = 8; g.beginPath(); g.moveTo(0, -220); g.quadraticCurveTo(fx * 0.4, -260, fx, fy); g.stroke();
      g.fillStyle = cols[i]; for (let j = 0; j < 6; j++) { g.save(); g.translate(fx, fy); g.rotate(j * Math.PI / 3 + t * 0.3); g.beginPath(); g.ellipse(0, -22 * a, 13 * a, 24 * a, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
      g.fillStyle = "#f2c84a"; g.beginPath(); g.arc(fx, fy, 11 * a, 0, Math.PI * 2); g.fill();
    }
  }
  g.restore();
  if (une > 0) k.brillo(g, x, y, 500 * s, "255,214,150", 0.5 * une);
}

// ---------------------------------------------------------------- la botella de luz donde Dios guarda sus lágrimas
export function botella(g, t, x, y, s, lleno = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= al;
  g.fillStyle = "rgba(200,230,255,0.18)"; g.strokeStyle = "rgba(220,240,255,0.8)"; g.lineWidth = 6;
  g.beginPath(); g.moveTo(-26, -150); g.lineTo(-26, -90); g.quadraticCurveTo(-100, -60, -100, 30); g.quadraticCurveTo(-100, 120, 0, 120); g.quadraticCurveTo(100, 120, 100, 30); g.quadraticCurveTo(100, -60, 26, -90); g.lineTo(26, -150); g.closePath(); g.fill(); g.stroke();
  g.save(); g.clip(); const h = 260 * lleno; g.fillStyle = "rgba(160,210,255,0.7)"; g.fillRect(-110, 120 - h, 220, h); g.restore();
  g.restore();
  k.brillo(g, x, y, 220 * s, "200,230,255", 0.6 * al);
}

// una lágrima que cae de (x0, y0) a (x1, y1)
export function lagrima(g, x0, y0, x1, y1, u) {
  if (u <= 0 || u >= 1) return;
  const x = mz(x0, x1, u), y = mz(y0, y1, u * u);
  g.fillStyle = "rgba(210,235,255,0.9)"; g.beginPath(); g.moveTo(x, y - 18); g.quadraticCurveTo(x + 11, y, x, y + 8); g.quadraticCurveTo(x - 11, y, x, y - 18); g.fill();
  k.brillo(g, x, y, 40, "210,235,255", 0.6);
}

// ---------------------------------------------------------------- las páginas: el capítulo oscuro pasa y llega uno de luz
export function capitulo(g, t, x, y, s, pasa = 0) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.ellipse(0, 200, 520, 60, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#3a1a14"; k.redondo(g, -500, -260, 1000, 460, 20); g.fill();
  const pagina = (sd, oscura) => { const pg = g.createLinearGradient(0, 0, sd * 470, 0); pg.addColorStop(0, oscura ? "#2a2228" : "#c8b89a"); pg.addColorStop(0.2, oscura ? "#4a4048" : "#f6eedc"); pg.addColorStop(1, oscura ? "#3a3038" : "#f2e6cc"); g.fillStyle = pg; g.beginPath(); g.moveTo(0, -230); g.quadraticCurveTo(sd * 240, -280, sd * 470, -240); g.lineTo(sd * 470, 170); g.quadraticCurveTo(sd * 240, 140, 0, 180); g.closePath(); g.fill();
    g.strokeStyle = oscura ? "rgba(20,14,18,0.6)" : "rgba(120,90,60,0.3)"; g.lineWidth = 6; for (let i = 0; i < 7; i++) { g.beginPath(); g.moveTo(sd * 50, -170 + i * 44); g.lineTo(sd * (420 - (i % 3) * 60), -175 + i * 44); g.stroke(); } };
  const p = su(pasa);
  pagina(-1, p < 0.5); pagina(1, false);
  // la hoja que pasa (oscura por delante, clara por detrás)
  if (p > 0 && p < 1) { g.save(); g.scale(Math.cos(p * Math.PI), 1); pagina(1, p < 0.5); g.restore(); }
  else if (p === 0) pagina(1, true);
  g.restore();
  if (p > 0.5) { k.luzCalida(g, x, y, 800 * s, (p - 0.5) * 2); k.brillo(g, x, y - 40, 500 * s, "255,226,170", (p - 0.5) * 1.6); }
}

// el lago al amanecer, en calma (la paz)
export function lago(g, t, c, sol = 1) {
  conCam(g, c, (g) => {
    const cg = g.createLinearGradient(0, -200, 0, 1300); cg.addColorStop(0, "#3a3a6a"); cg.addColorStop(0.6, "#c87a8a"); cg.addColorStop(1, "#ffd8a0"); g.fillStyle = cg; g.fillRect(-1500, -1500, 4080, 2800);
    g.fillStyle = `rgba(255,236,190,${sol})`; g.beginPath(); g.arc(540, 1290, 160, Math.PI, 0); g.fill(); k.brillo(g, 540, 1280, 700, "255,200,140", 0.7 * sol);
    const lg = g.createLinearGradient(0, 1300, 0, 1900); lg.addColorStop(0, "#d89a8a"); lg.addColorStop(1, "#3a3050"); g.fillStyle = lg; g.fillRect(-1500, 1300, 4080, 700);
    g.strokeStyle = "rgba(255,236,200,0.5)"; g.lineWidth = 4; for (let i = 0; i < 9; i++) { const y = 1330 + i * 30, w = 200 - i * 14 + Math.sin(t * 2 + i) * 20; g.beginPath(); g.moveTo(540 - w, y); g.lineTo(540 + w, y); g.stroke(); }
    g.fillStyle = "#2a2030"; g.fillRect(-1500, 1700, 4080, 800);
  });
}
