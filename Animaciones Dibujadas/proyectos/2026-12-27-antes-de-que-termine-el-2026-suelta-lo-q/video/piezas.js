// Las piezas de «¿Quién cuida de quien cuida a todos?». Ella (suéter azul, pelo largo) siempre ayuda a todos y nadie le
// pregunta cómo está. Su amiga, su vecina mayor, un amigo. Tono frío y azul que se vuelve cálido al final.
import * as k from "#kit";
import * as al from "./alegria.js";
const { suave: su, tramo: tr, mez: mz } = k;
export const { oscuro, corazonLuz, corazonesSuben, reloj, cupula, figuraLuz, fondo, quien, lluvia, motivo, gris, foto } = al;
export const ELLA = { tipo: "mujer", pelo: "largo", ropa: { chaqueta: "#4f7aa8", chaqueta2: "#34557a", claro: "#7aa0c8", pelo: "#2a1a12" } };
export const AMIGA = { tipo: "mujer", pelo: "coletas", ropa: { chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878", pelo: "#5a3420" } };
export const AMIGO = { tipo: "hombre", ropa: { chaqueta: "#4a6a3a", chaqueta2: "#30482a", claro: "#6a9a5a" } };
export const VECINA = { tipo: "abuela" };
export const NINA = { tipo: "nina" };
export const ella = (g, t, x, suelo, esc, o = {}) => quien(g, t, ELLA, x, suelo, esc, o);
export const frio = (g, al_ = 0.3) => { g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = `rgba(110,140,200,${al_})`; g.fillRect(0, 0, 1080, 1920); g.restore(); };

// ---------------------------------------------------------------- un paraguas abierto (x, y = la punta del mango en la mano)
export function paraguas(g, t, x, y, s, { col = "#4f7aa8", col2 = "#34557a", rot = 0, alto = 330 } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.strokeStyle = "#2a2020"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -alto); g.stroke();
  g.beginPath(); g.arc(-16, 0, 16, 0, Math.PI); g.stroke();
  g.translate(0, -alto);
  g.fillStyle = col; g.beginPath(); g.moveTo(-300, 40); g.quadraticCurveTo(-280, -150, 0, -170); g.quadraticCurveTo(280, -150, 300, 40);
  for (let i = 5; i >= 0; i--) { const x0 = -300 + i * 100; g.quadraticCurveTo(x0 + 50, 10, x0, 40); }
  g.closePath(); g.fill();
  g.fillStyle = col2; for (const sx of [-1, 1]) { g.beginPath(); g.moveTo(0, -170); g.quadraticCurveTo(sx * 120, -120, sx * 100, 40); g.quadraticCurveTo(sx * 50, 14, 0, 40); g.closePath(); g.fill(); }
  g.fillStyle = "#2a2020"; g.beginPath(); g.arc(0, -172, 10, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- grietas que parten la pantalla (su mundo se derrumba)
export function grietas(g, t, u, cx = 540, cy = 1300) {
  if (u <= 0.003) return;
  const az = k.azar(83);
  g.save(); g.strokeStyle = "rgba(10,8,14,0.9)"; g.lineCap = "round"; g.lineJoin = "round";
  for (let r = 0; r < 9; r++) {
    const a0 = az() * Math.PI * 2, largo = (500 + az() * 700) * su(tr(u, r * 0.06, r * 0.06 + 0.5));
    if (largo < 5) continue;
    g.lineWidth = 9 - r * 0.6; g.beginPath(); g.moveTo(cx, cy);
    let x = cx, y = cy, a = a0;
    for (let d = 0; d < largo; d += 60) { a += (az() - 0.5) * 0.9; x += Math.cos(a) * 60; y += Math.sin(a) * 60; g.lineTo(x, y); }
    g.stroke();
    g.strokeStyle = "rgba(200,220,255,0.18)"; g.lineWidth = 2; g.stroke(); g.strokeStyle = "rgba(10,8,14,0.9)";
  }
  g.restore();
  const cae = tr(u, 0.4, 1); if (cae > 0) { for (let i = 0; i < 14; i++) { const d = az() * 0.5, v = tr(cae, d, d + 0.5); if (v <= 0) continue; g.save(); g.translate(cx + (az() - 0.5) * 900, cy - 300 + az() * 600 + v * v * 900); g.rotate(v * 3 + i); g.fillStyle = `rgba(30,26,40,${1 - v})`; g.beginPath(); g.moveTo(-30, -20); g.lineTo(35, -10); g.lineTo(10, 30); g.closePath(); g.fill(); g.restore(); } }
}

// ---------------------------------------------------------------- su celular: todos le piden favores, nadie le pregunta cómo está
export function chatFavores(g, t, x, y, s, u = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const W = 520, H = 980;
  g.fillStyle = "#0c0c10"; k.redondo(g, -W / 2 - 20, -H / 2 - 20, W + 40, H + 40, 64); g.fill();
  g.save(); k.redondo(g, -W / 2, -H / 2, W, H, 48); g.clip();
  g.fillStyle = "#eef0f4"; g.fillRect(-W / 2, -H / 2, W, H);
  g.fillStyle = "#34557a"; g.fillRect(-W / 2, -H / 2, W, 120); g.fillStyle = "#fff"; g.font = "800 38px Figtree"; g.textAlign = "center"; g.fillText("Mensajes", 0, -H / 2 + 78);
  const msgs = [["Mamá", "¿Me ayudas con algo?"], ["Jefe", "Necesito que te quedes"], ["Ana", "¿Me escuchas? Estoy mal"], ["Hermano", "¿Me prestas?"], ["Vecina", "¿Puedes venir?"], ["Primo", "Hazme un favor"]];
  msgs.forEach(([de, txt], i) => {
    const a = su(tr(u, i * 0.12, i * 0.12 + 0.18)); if (a <= 0) return;
    const yy = -H / 2 + 170 + i * 128;
    g.save(); g.globalAlpha = a; g.translate(0, (1 - a) * 40);
    g.fillStyle = "#fff"; k.redondo(g, -W / 2 + 24, yy, W - 48, 108, 24); g.fill();
    g.fillStyle = "#c8d4e4"; g.beginPath(); g.arc(-W / 2 + 76, yy + 54, 32, 0, Math.PI * 2); g.fill();
    g.textAlign = "left"; g.fillStyle = "#1a2030"; g.font = "800 28px Figtree"; g.fillText(de, -W / 2 + 124, yy + 44);
    g.fillStyle = "#4a5060"; g.font = "500 26px Figtree"; g.fillText(txt, -W / 2 + 124, yy + 82);
    g.fillStyle = "#d9443a"; g.beginPath(); g.arc(W / 2 - 60, yy + 54, 16, 0, Math.PI * 2); g.fill();
    g.restore();
  });
  g.restore(); g.restore();
  k.brillo(g, x, y, 380 * s, "160,200,255", 0.25);
}

// ---------------------------------------------------------------- un globo de diálogo
export function globo(g, x, y, texto, al_ = 1, { tam = 38, cola = "abajo", garabato = false } = {}) {
  if (al_ <= 0.003) return;
  g.save(); g.globalAlpha *= al_; g.font = `700 ${tam}px Figtree`;
  const w = garabato ? 260 : g.measureText(texto).width + 60, h = tam + 44;
  g.fillStyle = "rgba(255,255,255,0.95)"; k.redondo(g, x - w / 2, y - h / 2, w, h, h / 2); g.fill();
  g.beginPath(); if (cola === "abajo") { g.moveTo(x - 20, y + h / 2 - 4); g.lineTo(x - 36, y + h / 2 + 30); g.lineTo(x + 8, y + h / 2 - 4); } g.fill();
  if (garabato) { g.strokeStyle = "#5a6070"; g.lineWidth = 5; g.lineCap = "round"; for (let i = 0; i < 2; i++) { g.beginPath(); for (let j = 0; j <= 16; j++) { const xx = x - 100 + j * 12.5, yy = y - 10 + i * 20 + Math.sin(j * 1.7 + i) * 6; j ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); } }
  else { g.fillStyle = "#1a2030"; g.textAlign = "center"; g.fillText(texto, x, y + tam * 0.35); }
  g.restore();
}

// ---------------------------------------------------------------- una pila de cajas (lo que carga)
export function cajas(g, x, y, s, al_ = 1, separa = 0) {
  if (al_ <= 0.003) return;
  g.save(); g.globalAlpha *= al_; g.translate(x, y); g.scale(s, s);
  [["Trabajo", 0], ["Casa", 1], ["Todos", 2]].forEach(([w, i]) => {
    g.save(); g.translate((i - 1) * separa * 160, i * separa * 60 - i * 120 * (1 - separa)); g.rotate((i - 1) * separa * 0.3);
    g.fillStyle = ["#8a6038", "#9a7048", "#7a5030"][i]; g.fillRect(-120, -110, 240, 110); g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(-120, -64, 240, 14);
    g.fillStyle = "#f6f0e2"; g.font = "800 30px Figtree"; g.textAlign = "center"; g.fillText(w, 0, -22);
    g.restore();
  });
  g.restore();
}

// ---------------------------------------------------------------- una manta sobre los hombros
export function manta(g, s, figura, al_ = 1) {
  if (al_ <= 0.003) return;
  const [[hx0, hy0], [hx1, hy1]] = figura.hombros, w = Math.abs(hx1 - hx0);
  g.save(); g.globalAlpha *= al_;
  g.fillStyle = "#c9706a"; g.beginPath(); g.moveTo(hx0 - w * 0.35, hy0 - 10); g.quadraticCurveTo((hx0 + hx1) / 2, hy0 - 50, hx1 + w * 0.35, hy1 - 10); g.lineTo(hx1 + w * 0.45, hy1 + w * 1.3); g.quadraticCurveTo((hx0 + hx1) / 2, hy0 + w * 1.0, hx0 - w * 0.45, hy0 + w * 1.3); g.closePath(); g.fill();
  g.strokeStyle = "rgba(255,230,210,0.5)"; g.lineWidth = 6; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(hx0 - w * 0.4, hy0 + i * w * 0.3); g.quadraticCurveTo((hx0 + hx1) / 2, hy0 + i * w * 0.3 + 40, hx1 + w * 0.4, hy1 + i * w * 0.3); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- corazones que viajan de unos puntos a otro (de los demás hacia ella, o de ella a los demás)
export function corazonesViajan(g, t, desde, hacia, u, tam = 26) {
  desde.forEach(([x0, y0], i) => {
    const v = su(tr(u, i * 0.08, i * 0.08 + 0.6)); if (v <= 0 || v >= 1) return;
    const x = mz(x0, hacia[0], v), y = mz(y0, hacia[1], v) - Math.sin(Math.PI * v) * 160;
    corazonLuz(g, x, y, tam, { al: Math.min(1, Math.sin(Math.PI * v) * 2) });
  });
}
