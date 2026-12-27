// Las piezas de «La noche en que nació Jesús». La estrella de Belén, el ángel Gabriel, María y José, el viaje por el
// desierto, las puertas que se cierran, el establo, los pastores con su fogata y el cielo lleno de alabanzas.
import * as k from "#kit";
import * as gr from "./gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
export * from "./gratitud.js";

export const MARIA = { tipo: "maria" }, JOSE = { tipo: "jose" }, ANGEL = { tipo: "angel" }, PASTOR = { tipo: "pastor-belen" };
export const fig = (g, t, P, x, suelo, esc, o = {}) => k.figura(g, x, suelo, { ...P, ...o, t, esc });

// ---------------------------------------------------------------- cielo de noche con muchas estrellas
export function cieloNoche(g, t, { a = "#1c2350", b = "#05060f", n = 90, semilla = 3 } = {}) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, b); bg.addColorStop(0.7, a); bg.addColorStop(1, "#2a2440"); g.fillStyle = bg; g.fillRect(-600, -600, 2280, 3120);
  gr.titilan(g, t, { n, y0: -200, y1: 1500, semilla });
}

// ---------------------------------------------------------------- la estrella de Belén (con su estela)
export function estrellaBelen(g, t, x, y, r, al = 1, { estela = null } = {}) {
  if (al <= 0.003) return;
  if (estela) { const [ex, ey] = estela; const eg = g.createLinearGradient(ex, ey, x, y); eg.addColorStop(0, "rgba(255,226,150,0)"); eg.addColorStop(1, `rgba(255,240,200,${0.7 * al})`); g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = eg; g.lineCap = "round"; g.lineWidth = r * 0.5; g.beginPath(); g.moveTo(ex, ey); g.lineTo(x, y); g.stroke(); g.restore(); }
  k.brillo(g, x, y, r * 7, "255,226,150", 0.6 * al);
  g.save(); g.translate(x, y); g.globalAlpha *= al; g.globalCompositeOperation = "lighter";
  for (const [n, L, w, rot] of [[4, 3.4, 0.16, 0], [4, 2.0, 0.12, Math.PI / 4]]) {
    g.fillStyle = "rgba(255,246,220,0.95)";
    for (let i = 0; i < n; i++) { g.save(); g.rotate(rot + i * Math.PI / 2 + Math.sin(t * 0.8) * 0.03); g.beginPath(); g.moveTo(0, -r * L * (1 + 0.06 * Math.sin(t * 3 + i))); g.lineTo(r * w, 0); g.lineTo(0, r * 0.3); g.lineTo(-r * w, 0); g.closePath(); g.fill(); g.restore(); }
  }
  g.fillStyle = "#fffdf4"; g.beginPath(); g.arc(0, 0, r * 0.35, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- la estrella que se vuelve corazón (u 0..1)
export function estrellaCorazon(g, t, x, y, r, u) {
  estrellaBelen(g, t, x, y, r, 1 - su(u));
  if (u > 0.01) gr.corazonLuz(g, x, y, r * 1.5 * su(u), { al: su(u) });
}

// ---------------------------------------------------------------- el establo (x, y = el suelo en el centro)
export function establo(g, t, x, y, s, luz = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  k.luzCalida(g, 0, -150, 420, 0.8 * luz);
  g.fillStyle = "#3a2618"; g.fillRect(-260, -300, 20, 300); g.fillRect(240, -300, 20, 300); g.fillRect(-20, -380, 40, 80);
  g.fillStyle = "#5a3a22"; g.beginPath(); g.moveTo(-320, -280); g.lineTo(0, -420); g.lineTo(320, -280); g.lineTo(300, -260); g.lineTo(0, -390); g.lineTo(-300, -260); g.closePath(); g.fill();
  g.fillStyle = `rgba(255,200,120,${0.25 + 0.5 * luz})`; g.fillRect(-240, -270, 480, 270);
  g.fillStyle = "#c8a050"; g.beginPath(); g.ellipse(0, -10, 260, 26, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#3a2618"; g.lineWidth = 10; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(i * 120 - 60, -270); g.lineTo(i * 120 + 60, -270); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- dunas en capas (paralaje): off = cuánto ha viajado la cámara
export function dunas(g, t, off) {
  [[1100, "#c87a4a", 0.25, 120], [1350, "#a85a3a", 0.5, 160], [1600, "#7a3a2a", 1.0, 200]].forEach(([y, col, vel, amp]) => {
    g.fillStyle = col; g.beginPath(); g.moveTo(-100, 1920);
    for (let x = -100; x <= 1180; x += 40) g.lineTo(x, y + Math.sin((x + off * vel * 600) / 260) * amp * 0.4 + Math.sin((x + off * vel * 600) / 120) * amp * 0.12);
    g.lineTo(1180, 1920); g.closePath(); g.fill();
  });
}

// ---------------------------------------------------------------- una calle de Belén de noche: puertas que se cierran una a una (u 0..1)
export function calleBelen(g, t, u) {
  cieloNoche(g, t, { n: 40 });
  [[180, 0], [540, 1], [900, 2]].forEach(([x, i]) => {
    const c = su(tr(u, i * 0.28, i * 0.28 + 0.25));
    g.fillStyle = ["#7a5a46", "#8a6a50", "#6a4a3a"][i]; g.fillRect(x - 170, 820, 340, 900);
    g.fillStyle = "#5a3a2a"; g.fillRect(x - 185, 800, 370, 40);
    // ventana
    g.fillStyle = `rgba(255,200,120,${0.9 * (1 - c)})`; g.fillRect(x - 110, 940, 90, 90); g.fillStyle = "#3a2418"; g.fillRect(x - 70, 940, 10, 90);
    k.luzCalida(g, x - 65, 985, 200, 0.6 * (1 - c));
    // puerta: se cierra (la hoja gira hacia el hueco iluminado)
    g.fillStyle = "#1a0e08"; g.fillRect(x - 10, 1340, 150, 380);
    g.fillStyle = `rgba(255,200,120,${0.8 * (1 - c)})`; g.fillRect(x - 10, 1340, 150, 380);
    const w = 150 * mz(0.15, 1, c); g.fillStyle = "#4a2e1e"; g.fillRect(x - 10, 1340, w, 380); g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(x - 10 + w - 20, 1540, 8, 0, Math.PI * 2); g.fill();
  });
  g.fillStyle = "#2a1e1a"; g.fillRect(0, 1720, 1080, 200);
}

// ---------------------------------------------------------------- un palacio dorado (se deshace en arena con u)
export function palacio(g, t, x, y, s, u = 0) {
  g.save(); g.translate(x, y); g.scale(s, s); g.globalAlpha *= 1 - su(u);
  const gg = g.createLinearGradient(0, -700, 0, 0); gg.addColorStop(0, "#ffe08a"); gg.addColorStop(1, "#c8902a"); g.fillStyle = gg;
  g.fillRect(-300, -320, 600, 320);
  for (const [tx, tw, th] of [[-300, 110, 560], [190, 110, 560], [-80, 160, 480]]) { g.fillRect(tx, -th, tw, th); g.beginPath(); g.arc(tx + tw / 2, -th, tw / 2, Math.PI, 0); g.fill(); g.beginPath(); g.moveTo(tx + tw / 2, -th - tw / 2 - 70); g.lineTo(tx + tw / 2 + 8, -th - tw / 2); g.lineTo(tx + tw / 2 - 8, -th - tw / 2); g.fill(); }
  g.fillStyle = "#7a4a1a"; g.beginPath(); g.moveTo(-50, 0); g.lineTo(-50, -150); g.arc(0, -150, 50, Math.PI, 0); g.lineTo(50, 0); g.fill();
  g.restore();
  if (u > 0) { const az = k.azar(8); for (let i = 0; i < 60; i++) { const px = x + (az() - 0.5) * 600 * s, py = y - az() * 600 * s + su(u) * (300 + az() * 500) * s; k.brillo(g, px + (az() - 0.5) * 200 * u, py, 10, "255,214,120", (1 - u) * 0.8); } }
  k.brillo(g, x, y - 300 * s, 700 * s, "255,214,120", 0.35 * (1 - su(u)));
}

// ---------------------------------------------------------------- una corona dorada
export function corona(g, x, y, s, rot = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s); g.globalAlpha *= al;
  const cg = g.createLinearGradient(0, -120, 0, 60); cg.addColorStop(0, "#fff0a0"); cg.addColorStop(1, "#c8902a"); g.fillStyle = cg;
  g.beginPath(); g.moveTo(-150, 60); g.lineTo(-150, -60); g.lineTo(-90, 0); g.lineTo(-45, -110); g.lineTo(0, -10); g.lineTo(45, -110); g.lineTo(90, 0); g.lineTo(150, -60); g.lineTo(150, 60); g.closePath(); g.fill();
  for (const [jx, col] of [[-75, "#d8304a"], [0, "#3a7ad8"], [75, "#2a9a5a"]]) { g.fillStyle = col; g.beginPath(); g.arc(jx, 30, 16, 0, Math.PI * 2); g.fill(); }
  g.restore();
  k.brillo(g, x, y, 260 * s, "255,226,150", 0.4 * al);
}

// ---------------------------------------------------------------- notas musicales de luz que giran (alabanzas)
export function notas(g, t, cx, cy, u, { n = 18, radio = 420 } = {}) {
  const az = k.azar(21);
  for (let i = 0; i < n; i++) {
    const a = su(tr(u, i / n * 0.6, i / n * 0.6 + 0.3)); if (a <= 0) continue;
    const ang = az() * Math.PI * 2 + t * (0.4 + az() * 0.5), r = radio * (0.4 + az() * 0.6) * (0.6 + 0.4 * a);
    const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r * 0.6 - a * 40;
    g.save(); g.globalAlpha = a; g.fillStyle = "#fff4d0"; g.font = `700 ${50 + az() * 40}px Figtree`; g.textAlign = "center"; g.fillText(az() > 0.5 ? "♪" : "♫", x, y); g.restore();
    k.brillo(g, x, y - 20, 70, "255,226,150", 0.5 * a);
  }
}

// ---------------------------------------------------------------- la fogata de los pastores con chispas
export function fogata(g, t, x, y, s, al = 1) {
  k.luzCalida(g, x, y - 60 * s, 700 * s, 0.8 * al);
  g.save(); g.translate(x, y); g.scale(s, s);
  g.strokeStyle = "#3a2418"; g.lineWidth = 22; g.lineCap = "round"; g.beginPath(); g.moveTo(-90, 10); g.lineTo(90, -20); g.moveTo(-90, -20); g.lineTo(90, 10); g.stroke();
  for (const [c, w, h] of [["#e8502a", 80, 170], ["#f6a030", 55, 125], ["#fff0a0", 28, 70]]) { const fl = 1 + 0.12 * Math.sin(t * 13 + w); g.fillStyle = c; g.beginPath(); g.moveTo(-w, 0); g.quadraticCurveTo(-w * 0.8, -h * 0.6 * fl, 0, -h * fl); g.quadraticCurveTo(w * 0.8, -h * 0.6 * fl, w, 0); g.closePath(); g.fill(); }
  g.restore();
  const az = k.azar(5); for (let i = 0; i < 14; i++) { const v = (t * (0.5 + az() * 0.6) + az()) % 1; k.brillo(g, x + (az() - 0.5) * 120 * s + Math.sin(t * 3 + i) * 20, y - 100 * s - v * 500 * s, 10, "255,190,100", (1 - v) * al); }
}

// ---------------------------------------------------------------- plumas que caen
export function plumas(g, t, x0, w, al = 1) {
  if (al <= 0.003) return;
  const az = k.azar(17);
  for (let i = 0; i < 10; i++) { const v = (t * (0.12 + az() * 0.1) + az()) % 1, x = x0 + (az() - 0.5) * w + Math.sin(t * 2 + i) * 40, y = -100 + v * 2100;
    g.save(); g.translate(x, y); g.rotate(Math.sin(t * 2 + i) * 0.6); g.globalAlpha = al * 0.85; g.fillStyle = "#fffaf0"; g.beginPath(); g.ellipse(0, 0, 10, 30, 0, 0, Math.PI * 2); g.fill(); g.restore(); }
}
