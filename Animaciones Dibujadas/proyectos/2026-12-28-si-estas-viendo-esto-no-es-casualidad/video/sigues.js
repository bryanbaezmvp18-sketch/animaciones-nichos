// Las piezas de «Mírate ahora, sigues aquí». Ella es la figura de frente (k.figura) con la chaqueta roja.
import * as k from "#kit";
import * as mi from "./miedo.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { ella, ELLA, conCam, pensamientos, nubeOscura, lluvia, amanecer, SOMBRA } = mi;

export const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };

// ---------------------------------------------------------------- el espejo: ella se mira y el reflejo sonríe
export function espejo(g, t, x, y, w, h, dentro) {
  g.save();
  g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.ellipse(x + 14, y + 18, w / 2 + 40, h / 2 + 40, 0, 0, Math.PI * 2); g.fill();
  const mg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); mg.addColorStop(0, "#c8963e"); mg.addColorStop(0.5, "#f2d088"); mg.addColorStop(1, "#8a6224");
  g.fillStyle = mg; g.beginPath(); g.ellipse(x, y, w / 2 + 36, h / 2 + 36, 0, 0, Math.PI * 2); g.fill();
  g.save(); g.beginPath(); g.ellipse(x, y, w / 2, h / 2, 0, 0, Math.PI * 2); g.clip();
  const bg = g.createLinearGradient(0, y - h / 2, 0, y + h / 2); bg.addColorStop(0, "#c8d8e0"); bg.addColorStop(1, "#8aa0b0"); g.fillStyle = bg; g.fillRect(x - w, y - h, w * 2, h * 2);
  dentro(g);
  // el brillo del cristal
  g.fillStyle = "rgba(255,255,255,0.14)"; g.beginPath(); g.moveTo(x - w * 0.5, y - h * 0.2); g.lineTo(x - w * 0.2, y - h * 0.5); g.lineTo(x - w * 0.05, y - h * 0.5); g.lineTo(x - w * 0.5, y + h * 0.05); g.closePath(); g.fill();
  g.restore(); g.restore();
}

// ---------------------------------------------------------------- el muro enorme de los problemas
export function muro(g, t, grieta = 0, luz = 0) {
  oscuro(g, "#2a2430", "#0a080c");
  g.fillStyle = "#3a3440"; g.fillRect(90, 300, 900, 1400);
  g.strokeStyle = "#24202a"; g.lineWidth = 6;
  for (let j = 0; j < 22; j++) { const y = 300 + j * 64; g.beginPath(); g.moveTo(90, y); g.lineTo(990, y); g.stroke(); for (let i = 0; i < 6; i++) { const x = 90 + i * 160 + (j % 2) * 80; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 64); g.stroke(); } }
  if (grieta > 0) {
    g.save(); g.strokeStyle = `rgba(255,214,150,${grieta})`; g.lineWidth = 10; g.shadowColor = "rgba(255,214,150,0.9)"; g.shadowBlur = 30; g.beginPath(); g.moveTo(540, 300);
    const pts = [[520, 500], [570, 700], [510, 900], [560, 1100], [530, 1350], [545, 1700]]; const n = Math.floor(grieta * pts.length);
    for (let i = 0; i <= Math.min(n, pts.length - 1); i++) g.lineTo(pts[i][0], pts[i][1]); g.stroke(); g.restore();
    k.brillo(g, 540, 1000, 700, "255,214,150", 0.4 * grieta);
  }
  g.fillStyle = "#16121a"; g.fillRect(0, 1700, 1080, 220);
  if (luz > 0) k.luzCalida(g, 540, 1100, 800, luz);
}

// ---------------------------------------------------------------- la silla vacía con una vela
export function sillaVacia(g, t, x, suelo, s = 1, luz = 1) {
  g.save(); g.translate(x, suelo); g.scale(s, s);
  g.fillStyle = "#5a3a24"; g.fillRect(-110, -560, 22, 560); g.fillRect(88, -560, 22, 560); g.fillRect(-110, -560, 220, 30); g.fillRect(-110, -470, 220, 22);
  g.fillStyle = "#7a5034"; g.fillRect(-130, -300, 260, 30); g.fillStyle = "#5a3a24"; g.fillRect(-120, -270, 20, 270); g.fillRect(100, -270, 20, 270);
  g.restore();
  k.luzCalida(g, x, suelo - 320 * s, 500 * s, 0.6 * luz);
}

// ---------------------------------------------------------------- la gente que pasa sin ver (siluetas de perfil)
export function gentePasa(g, t, suelo, al = 1) {
  for (let i = 0; i < 4; i++) {
    const dir = i % 2 ? -1 : 1, v = 160 + i * 30, x = ((t * v * dir + i * 380) % 1600 + 1600) % 1600 - 260;
    const P = k.andando(t * 6 + i);
    g.save(); g.globalAlpha = al * 0.9;
    k.persona(g, x, suelo - k.alturaCadera(P) * 0.95 + (i % 2) * 40, P, { esc: 0.95, mira: dir, t, ropa: { ...k.ROPA, ...SOMBRA }, sombra: false });
    g.restore();
  }
}

// el viento de la tormenta (líneas que cruzan)
export function viento(g, t, fuerza = 1) {
  g.save(); g.strokeStyle = `rgba(200,210,230,${0.25 * fuerza})`; g.lineWidth = 4; g.lineCap = "round";
  const az = k.azar(11);
  for (let i = 0; i < 40; i++) { const y = az() * 1900, v = 900 + az() * 900, x = ((az() * 2000 - t * v) % 1500 + 1500) % 1500 - 200, l = 80 + az() * 160; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - l / 2, y - 10, x - l, y + 4); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- la colina: el camino que ya recorrió, con sus luces
export const HITOS = [[160, 1760], [420, 1620], [240, 1470], [520, 1340], [380, 1220], [600, 1110]];
export function colina(g, t, c, luces = 1, sol = 1) {
  conCam(g, c, (g) => {
    const cg = g.createLinearGradient(0, -200, 0, 1200); cg.addColorStop(0, "#2a2448"); cg.addColorStop(0.6, "#b0587a"); cg.addColorStop(1, "#f6b070"); g.fillStyle = cg; g.fillRect(-1500, -1500, 4080, 3000);
    k.brillo(g, 860, 1000, 900, "255,190,120", 0.6 * sol);
    g.fillStyle = "#3a1e2c"; g.beginPath(); g.moveTo(-1500, 2600); g.lineTo(-1500, 1500); g.quadraticCurveTo(300, 1250, 620, 1080); g.quadraticCurveTo(900, 1100, 2580, 1500); g.lineTo(2580, 2600); g.closePath(); g.fill();
    // el sendero en zigzag
    g.strokeStyle = "#8a5a40"; g.lineWidth = 40; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(HITOS[0][0], HITOS[0][1] + 200); for (const [x, y] of HITOS) g.lineTo(x, y); g.stroke();
    HITOS.forEach(([x, y], i) => { const a = su(tr(luces, i / HITOS.length, (i + 1) / HITOS.length)); if (a <= 0) return; k.brillo(g, x, y, 130, "255,214,150", a); g.fillStyle = `rgba(255,236,200,${a})`; g.beginPath(); g.arc(x, y, 14, 0, Math.PI * 2); g.fill(); });
  });
}

// ---------------------------------------------------------------- los deseos en burbujas que se alejan
export function deseos(g, t, cx, cy, u, iconos) {
  iconos.forEach((ic, i) => {
    const e = su(tr(u, i * 0.1, i * 0.1 + 0.3)), lejos = su(tr(u, 0.45 + i * 0.08, 0.95));
    if (e <= 0.003 || lejos >= 0.99) return;
    const a = -Math.PI * 0.9 + (i / (iconos.length - 1)) * Math.PI * 0.8, r = 330 + lejos * 500;
    const x = cx + Math.cos(a) * r * 1.2, y = cy + Math.sin(a) * r + Math.sin(t * 2 + i) * 10;
    g.save(); g.globalAlpha = e * (1 - lejos);
    g.strokeStyle = "rgba(230,240,255,0.8)"; g.lineWidth = 5; g.fillStyle = "rgba(200,220,255,0.18)"; g.beginPath(); g.arc(x, y, 80, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc(x - 28, y - 30, 12, 0, Math.PI * 2); g.fill();
    g.restore();
    g.save(); g.globalAlpha = e * (1 - lejos); g.translate(x, y); ICONO[ic](g, 48); g.restore();
  });
}
const ICONO = {
  casa: (g, r) => { g.fillStyle = "#efe6d6"; g.beginPath(); g.moveTo(-r * 0.7, -r * 0.05); g.lineTo(0, -r * 0.7); g.lineTo(r * 0.7, -r * 0.05); g.fill(); g.fillRect(-r * 0.5, -r * 0.05, r, r * 0.65); },
  dinero: (g, r) => { g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(0, 0, r * 0.7, 0, Math.PI * 2); g.fill(); g.fillStyle = "#7a5a14"; g.font = `800 ${r * 0.95}px Figtree`; g.textAlign = "center"; g.fillText("$", 0, r * 0.33); },
  corazon: (g, r) => { g.fillStyle = "#ef6a6a"; g.beginPath(); g.moveTo(0, r * 0.6); g.bezierCurveTo(-r * 1.1, -r * 0.1, -r * 0.6, -r * 0.9, 0, -r * 0.35); g.bezierCurveTo(r * 0.6, -r * 0.9, r * 1.1, -r * 0.1, 0, r * 0.6); g.fill(); },
  auto: (g, r) => { g.fillStyle = "#5f84bb"; k.redondo(g, -r * 0.8, -r * 0.1, r * 1.6, r * 0.5, r * 0.15); g.fill(); k.redondo(g, -r * 0.45, -r * 0.45, r * 0.9, r * 0.45, r * 0.15); g.fill(); g.fillStyle = "#222"; for (const s of [-1, 1]) { g.beginPath(); g.arc(s * r * 0.45, r * 0.42, r * 0.18, 0, Math.PI * 2); g.fill(); } },
  maleta: (g, r) => { g.fillStyle = "#c8703a"; k.redondo(g, -r * 0.7, -r * 0.4, r * 1.4, r * 0.9, r * 0.12); g.fill(); g.strokeStyle = "#c8703a"; g.lineWidth = r * 0.12; g.strokeRect(-r * 0.25, -r * 0.65, r * 0.5, r * 0.25); },
};

// ---------------------------------------------------------------- la cama de noche (ella sentada al borde)
export function camaNoche(g, t, lampara = 1) {
  oscuro(g, "#1c1a2a", "#07060c");
  // la ventana con la luna
  g.fillStyle = "#121a30"; g.fillRect(620, 520, 340, 440); g.strokeStyle = "#2a2a40"; g.lineWidth = 18; g.strokeRect(620, 520, 340, 440); g.beginPath(); g.moveTo(790, 520); g.lineTo(790, 960); g.stroke();
  g.fillStyle = "#f2ecd8"; g.beginPath(); g.arc(880, 620, 44, 0, Math.PI * 2); g.fill(); k.brillo(g, 880, 620, 200, "220,230,255", 0.6);
  // la cama detrás de ella
  g.fillStyle = "#3a2a3a"; g.fillRect(40, 1150, 1000, 70); g.fillStyle = "#e8e0d8"; k.redondo(g, 60, 1180, 340, 120, 40); g.fill();
  g.fillStyle = "#5a4a7a"; k.redondo(g, 40, 1260, 1000, 300, 30); g.fill(); g.fillStyle = "#4a3a66"; g.fillRect(40, 1500, 1000, 200);
  g.fillStyle = "#0e0c14"; g.fillRect(0, 1700, 1080, 220);
  // la lámpara de la mesita
  g.fillStyle = "#3a2a20"; g.fillRect(860, 1300, 160, 400); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(880, 1300); g.lineTo(1000, 1300); g.lineTo(970, 1200); g.lineTo(910, 1200); g.closePath(); g.fill();
  k.luzCalida(g, 940, 1260, 700, 0.8 * lampara);
}

// ---------------------------------------------------------------- los recuerdos dorados (cuadritos que flotan a su alrededor)
export function recuerdos(g, t, cx, cy, u) {
  const esc = ["muro", "silla", "tormenta", "colina", "puerta"];
  esc.forEach((e, i) => {
    const a = su(tr(u, i * 0.12, i * 0.12 + 0.4)); if (a <= 0) return;
    const ang = -Math.PI * 0.95 + (i / (esc.length - 1)) * Math.PI * 0.9, r = 380;
    const x = cx + Math.cos(ang) * r * 1.15, y = cy + Math.sin(ang) * r * 0.9 + Math.sin(t * 1.6 + i) * 12;
    g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(Math.sin(t + i) * 0.08);
    g.fillStyle = "#f2d088"; g.fillRect(-78, -62, 156, 124); g.fillStyle = "#3a2418"; g.fillRect(-66, -50, 132, 100);
    g.fillStyle = "#ffd9a0";
    if (e === "muro") { g.fillStyle = "#6a6070"; g.fillRect(-60, -44, 120, 88); g.strokeStyle = "#ffd9a0"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, -44); g.lineTo(-6, 0); g.lineTo(6, 44); g.stroke(); }
    if (e === "silla") { g.fillStyle = "#c8903e"; g.fillRect(-20, -36, 6, 70); g.fillRect(14, -36, 6, 70); g.fillRect(-24, 0, 48, 8); }
    if (e === "tormenta") { g.fillStyle = "#4a4452"; g.beginPath(); g.arc(-14, -14, 22, 0, Math.PI * 2); g.arc(14, -10, 20, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#ffd9a0"; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 4); g.lineTo(-8, 22); g.lineTo(6, 22); g.lineTo(-4, 42); g.stroke(); }
    if (e === "colina") { g.fillStyle = "#f6b070"; g.fillRect(-66, -50, 132, 100); g.fillStyle = "#3a1e2c"; g.beginPath(); g.moveTo(-66, 50); g.quadraticCurveTo(0, -20, 66, 50); g.fill(); }
    if (e === "puerta") { g.fillStyle = "#ffd9a0"; g.fillRect(-22, -40, 44, 80); g.fillStyle = "#7a5232"; g.fillRect(-22, -40, 16, 80); }
    g.restore();
    k.brillo(g, x, y, 220, "255,214,150", 0.45 * a);
  });
}
