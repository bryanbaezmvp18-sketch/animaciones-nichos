// Las piezas nuevas de este vídeo: la foto de los dos (con su marco), las fotos de recuerdos, los anillos, la casa
// que soñaron (hecha de luz), el hilo rojo y el lago al amanecer con su reflejo.
import * as k from "#kit";

const { suave: su, tramo: tr, mez: mz } = k;
const ELLA = k.ROPA, EL = { ...k.ROPA, chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690" };
export { EL };

// Dos figuritas juntas, dentro de una foto (en coordenadas de la foto, centradas).
function pareja(g, w, h) {
  const fg = g.createLinearGradient(0, -h / 2, 0, h / 2); fg.addColorStop(0, "#f2b46a"); fg.addColorStop(1, "#7a3f3a");
  g.fillStyle = fg; g.fillRect(-w / 2, -h / 2, w, h);
  k.brillo(g, 0, h * 0.1, w * 0.6, "255,220,160", 0.8);
  for (const [dx, col] of [[-w * 0.13, ELLA.chaqueta], [w * 0.13, EL.chaqueta]]) {
    g.fillStyle = col; k.redondo(g, dx - w * 0.09, -h * 0.05, w * 0.18, h * 0.5, w * 0.06); g.fill();
    g.fillStyle = "#b9805a"; g.beginPath(); g.arc(dx, -h * 0.15, w * 0.08, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#1c1512"; g.beginPath(); g.arc(dx, -h * 0.18, w * 0.08, Math.PI, 2 * Math.PI); g.fill();
  }
  g.strokeStyle = "#b9805a"; g.lineWidth = w * 0.04; g.lineCap = "round"; g.beginPath(); g.moveTo(-w * 0.05, h * 0.08); g.lineTo(w * 0.05, h * 0.08); g.stroke();
}

// La foto enmarcada. abajo: boca abajo (solo se ve el dorso del marco).
export function foto(g, x, y, esc, rot = 0, { abajo = false, brillo = 0.5 } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 24; g.shadowOffsetY = 10;
  g.fillStyle = abajo ? "#3a2a1e" : "#6a4a2e"; g.fillRect(-110, -140, 220, 280);
  g.shadowColor = "rgba(0,0,0,0)";
  if (!abajo) {
    g.save(); g.beginPath(); g.rect(-90, -120, 180, 240); g.clip(); g.translate(0, 0); pareja(g, 180, 240); g.restore();
    g.fillStyle = `rgba(255,255,255,${0.12 * brillo})`; g.beginPath(); g.moveTo(-90, -120); g.lineTo(-10, -120); g.lineTo(-90, 0); g.closePath(); g.fill();
  } else { g.strokeStyle = "#2a1c12"; g.lineWidth = 5; g.strokeRect(-80, -110, 160, 220); g.fillStyle = "#2a1c12"; g.fillRect(-12, 40, 24, 70); }
  g.restore();
}

// Una foto de recuerdo (polaroid) con una escena de los dos.
export function polaroid(g, x, y, esc, rot, escena = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc); g.globalAlpha *= al;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
  g.fillStyle = "#f1ece4"; g.fillRect(-100, -120, 200, 240);
  g.shadowColor = "rgba(0,0,0,0)";
  g.save(); g.beginPath(); g.rect(-86, -106, 172, 172); g.clip(); g.translate(0, -20);
  pareja(g, 172, 172);
  if (escena === 1) { g.fillStyle = "rgba(255,255,255,0.8)"; for (let i = 0; i < 5; i++) g.fillRect(-70 + i * 32, -70, 4, 4); }
  if (escena === 2) { g.fillStyle = "#c9372c"; g.beginPath(); g.arc(50, -55, 12, 0, 7); g.fill(); }
  g.restore();
  k.luzCalida(g, 0, 0, 220, 0.25);
  g.restore();
}

// Dos anillos sobre la mesa.
export function anillos(g, x, y, r) {
  for (const [dx, dy, rot] of [[-r * 0.55, 0, -0.2], [r * 0.55, r * 0.1, 0.25]]) {
    g.save(); g.translate(x + dx, y + dy); g.rotate(rot);
    g.strokeStyle = "#8a6a2a"; g.lineWidth = r * 0.28; g.beginPath(); g.ellipse(0, 0, r, r * 0.45, 0, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = "#ffd36a"; g.lineWidth = r * 0.14; g.beginPath(); g.ellipse(0, -r * 0.04, r, r * 0.45, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.restore();
  }
  k.brillo(g, x, y - r * 0.2, r * 2.6, "255,214,150", 0.5);
}

// La casa que soñaron, dibujada con líneas de luz. dibujo: 0..1 lo trazado; deshace: 0..1 se va en chispas.
export function casaSueno(g, t, x, y, s, dibujo = 1, deshace = 0) {
  const L = [[[-1, 0], [-1, -0.9], [0, -1.6], [1, -0.9], [1, 0], [-1, 0]], [[-0.25, 0], [-0.25, -0.5], [0.25, -0.5], [0.25, 0]], [[0.45, -0.75], [0.75, -0.75], [0.75, -0.45], [0.45, -0.45], [0.45, -0.75]], [[-1.6, 0.05], [1.6, 0.05]]];
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; g.lineJoin = "round";
  const az = k.azar(4);
  L.forEach((l, i) => {
    const n = Math.max(1, Math.floor(l.length * Math.min(1, dibujo * 1.3 - i * 0.12)));
    g.strokeStyle = `rgba(255,214,150,${0.85 * (1 - deshace)})`; g.lineWidth = 5; g.shadowColor = "rgba(255,190,100,0.9)"; g.shadowBlur = 16;
    g.beginPath(); l.slice(0, n).forEach(([a, b], j) => (j ? g.lineTo(x + a * s, y + b * s) : g.moveTo(x + a * s, y + b * s))); g.stroke();
  });
  if (deshace > 0) for (let i = 0; i < 80; i++) { const px = x + (az() * 3.2 - 1.6) * s, py = y - az() * 1.6 * s - deshace * 300 * az(); g.fillStyle = `rgba(255,220,160,${(1 - deshace) * az()})`; g.fillRect(px + Math.sin(t * 3 + i) * 20 * deshace, py, 4, 4); }
  g.restore();
}

// El hilo rojo: de las manos (x, y) hacia la derecha, tenso; suelta: 0..1 se escurre y se va.
export function hilo(g, t, x, y, suelta = 0) {
  const fin = 1300, sale = 1600 * suelta * suelta;
  g.save(); g.strokeStyle = "#d8342a"; g.lineWidth = 9; g.lineCap = "round"; g.shadowColor = "rgba(201,55,44,0.7)"; g.shadowBlur = 14;
  g.beginPath(); const x0 = x + sale; g.moveTo(x0, y);
  const vib = Math.sin(t * 40) * 3 * (1 - suelta);
  g.quadraticCurveTo((x0 + fin) / 2, y + vib + 40 * suelta, fin, y - 10);
  g.stroke(); g.restore();
}

// El lago al amanecer: cielo, sol, agua con su reflejo. ellaEn(g, espejo): dibuja a la persona; con espejo = true se
// dibuja reflejada (el lago la invierte). brillo: el reflejo se ilumina.
export const PIE_LAGO = [520, 1330];
export function lago(g, t, c, ellaEn, brillo = 0) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const hy = 1200, orilla = 1600;
  const cg = g.createLinearGradient(0, -300, 0, hy); cg.addColorStop(0, "#1d1830"); cg.addColorStop(0.65, "#7a3f3a"); cg.addColorStop(1, "#f2a65a");
  g.fillStyle = cg; g.fillRect(-1500, -500, 4000, hy + 500);
  k.brillo(g, 700, hy - 40, 700, "255,200,130", 0.9); g.fillStyle = "#ffe2a8"; g.beginPath(); g.arc(700, hy - 40, 70, 0, Math.PI * 2); g.fill();
  // montes lejanos
  g.fillStyle = "#2a1c22"; g.beginPath(); g.moveTo(-1500, hy); for (let x = -1500; x <= 2500; x += 100) g.lineTo(x, hy - 60 - 50 * Math.sin(x * 0.004) - 30 * Math.sin(x * 0.011)); g.lineTo(2500, hy); g.closePath(); g.fill();
  // el agua: reflejo del cielo, con ondas
  const ag = g.createLinearGradient(0, hy, 0, orilla); ag.addColorStop(0, "#d98a50"); ag.addColorStop(1, "#2a2030");
  g.fillStyle = ag; g.fillRect(-1500, hy, 4000, orilla - hy + 400);
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26; i++) { const yy = hy + 10 + i * 18, w = 200 - i * 5; g.fillStyle = `rgba(255,214,160,${0.35 - i * 0.012})`; g.fillRect(700 - w / 2 + Math.sin(t * 2 + i) * 14, yy, w, 3); }
  g.restore();
  // la orilla
  g.fillStyle = "#1a1410"; g.beginPath(); g.moveTo(-1500, orilla + 10); g.quadraticCurveTo(300, orilla - 30, 2500, orilla + 20); g.lineTo(2500, 2600); g.lineTo(-1500, 2600); g.closePath(); g.fill();
  // su reflejo en el agua (invertido desde sus pies), la roca donde está y ella
  const [px, py] = PIE_LAGO;
  g.save(); g.beginPath(); g.rect(-1500, hy, 4000, orilla - hy - 10); g.clip();
  g.translate(0, 2 * py + 8); g.scale(1, -1); g.globalAlpha = 0.35 + 0.5 * brillo;
  ellaEn(g, true);
  g.restore();
  if (brillo > 0) k.luzCalida(g, px, py + 160, 380, 0.9 * brillo);
  g.fillStyle = "#2a2024"; g.beginPath(); g.ellipse(px, py + 14, 110, 26, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,200,140,0.25)"; g.beginPath(); g.ellipse(px - 20, py + 6, 70, 10, 0, 0, Math.PI * 2); g.fill();
  ellaEn(g, false);
  g.restore();
}
