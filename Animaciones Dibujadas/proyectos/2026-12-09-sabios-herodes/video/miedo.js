// Las piezas de «El miedo al mañana». Ella es la figura de frente con cara (k.figura), con la chaqueta roja de siempre.
import * as k from "#kit";
import * as m from "./mundo.js";
import * as pu from "./puerta.js";

const { suave: su, tramo: tr, mez: mz } = k;
export const ELLA = { tipo: "mujer", ropa: { chaqueta: "#C9372C", chaqueta2: "#7a221b", claro: "#ef6a55" } };
export const SOMBRA = { chaqueta: "#141012", chaqueta2: "#0c0a0b", claro: "#2a2224", pantalon: "#0f0d10", pantalon2: "#0a090b", piel: "#2a2226", piel2: "#1a1418", pelo: "#0a0808", zapato: "#1a1618" };
export const conCam = (g, c, fn) => { g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y); fn(g); g.restore(); };
export const fondo = (g, a, b, y0 = 0, y1 = 1920) => { const bg = g.createLinearGradient(0, y0, 0, y1); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(-1500, -1500, 4080, 4920); };

// ella (o quien sea) con la cara en (x, yCara) a la escala esc
export function ella(g, t, x, yCara, esc, o = {}) {
  const tipo = o.tipo || "mujer";
  return k.figura(g, x, yCara + k.altoCabeza(tipo, o.postura) * esc, { ...ELLA, ...o, ropa: { ...ELLA.ropa, ...(o.ropa || {}) }, tipo, esc, t });
}

// ---------------------------------------------------------------- el reloj de pared
export function reloj(g, t, x, y, r, vel = 1) {
  g.save(); g.translate(x, y);
  g.fillStyle = "#3a2a20"; g.beginPath(); g.arc(0, 0, r * 1.12, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#e8dcc8"; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#3a2a20"; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.fillRect(Math.cos(a) * r * 0.82 - 3, Math.sin(a) * r * 0.82 - 3, 6, 6); }
  const seg = Math.floor(t * vel) / vel; // a saltos, como un reloj
  g.strokeStyle = "#2a1a12"; g.lineCap = "round";
  g.lineWidth = r * 0.08; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-1.2 + t * 0.02) * r * 0.45, Math.sin(-1.2 + t * 0.02) * r * 0.45); g.stroke();
  g.lineWidth = r * 0.05; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(-0.4 + t * 0.2) * r * 0.7, Math.sin(-0.4 + t * 0.2) * r * 0.7); g.stroke();
  g.strokeStyle = "#C9372C"; g.lineWidth = r * 0.025; const a = -Math.PI / 2 + seg * (Math.PI / 30) * 6; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85); g.stroke();
  g.fillStyle = "#2a1a12"; g.beginPath(); g.arc(0, 0, r * 0.07, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- el calendario: «MAÑANA» entre la niebla
export function calendario(g, t, x, y, s, { pasa = 0, niebla = 1 } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.4)"; k.redondo(g, -250, -300, 520, 640, 24); g.fill();
  g.fillStyle = "#efe6d6"; k.redondo(g, -260, -320, 520, 640, 24); g.fill();
  g.fillStyle = "#C9372C"; k.redondo(g, -260, -320, 520, 150, 24); g.fill(); g.fillRect(-260, -200, 520, 30);
  g.fillStyle = "#2a1a12"; for (const ax of [-150, 150]) { g.beginPath(); g.arc(ax, -320, 16, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#fff"; g.font = "800 72px Figtree"; g.textAlign = "center"; g.fillText("MAÑANA", 0, -225);
  g.fillStyle = "#3a2a20"; g.font = "800 260px Figtree"; g.fillText("?", 0, 200);
  // la hoja de hoy, que se arranca
  if (pasa < 1) {
    g.save(); g.translate(0, -170); g.rotate(-0.9 * su(pasa)); g.translate(260 * su(pasa), 500 * pasa * pasa); g.globalAlpha = 1 - su(tr(pasa, 0.6, 1));
    g.fillStyle = "#f6efe2"; g.fillRect(-260, 0, 520, 470); g.fillStyle = "#3a2a20"; g.font = "800 200px Figtree"; g.fillText("HOY", 0, 300);
    g.restore();
  }
  g.restore();
  // la niebla que lo tapa
  if (niebla > 0) { const az = k.azar(9); g.save(); g.globalCompositeOperation = "lighter"; for (let i = 0; i < 14; i++) { const nx = x + (az() - 0.5) * 900 * s + Math.sin(t * 0.6 + i) * 40, ny = y + (az() - 0.3) * 700 * s; const ng = g.createRadialGradient(nx, ny, 0, nx, ny, 260 * s); ng.addColorStop(0, `rgba(150,150,170,${0.16 * niebla})`); ng.addColorStop(1, "rgba(150,150,170,0)"); g.fillStyle = ng; g.fillRect(nx - 300 * s, ny - 300 * s, 600 * s, 600 * s); } g.restore(); }
}

// ---------------------------------------------------------------- las nubes de pensamiento, con lo que le preocupa
const ICONOS = {
  reloj: (g, r) => { g.strokeStyle = "#3a2a20"; g.lineWidth = r * 0.12; g.beginPath(); g.arc(0, 0, r * 0.7, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r * 0.45); g.moveTo(0, 0); g.lineTo(r * 0.35, 0); g.stroke(); },
  pregunta: (g, r) => { g.fillStyle = "#3a2a20"; g.font = `800 ${r * 1.6}px Figtree`; g.textAlign = "center"; g.fillText("?", 0, r * 0.55); },
  dinero: (g, r) => { g.fillStyle = "#c8962c"; g.beginPath(); g.arc(0, 0, r * 0.7, 0, Math.PI * 2); g.fill(); g.fillStyle = "#7a5a14"; g.font = `800 ${r * 0.95}px Figtree`; g.textAlign = "center"; g.fillText("$", 0, r * 0.33); },
  corazon: (g, r) => { g.fillStyle = "#C9372C"; g.beginPath(); g.moveTo(0, r * 0.6); g.bezierCurveTo(-r * 1.1, -r * 0.1, -r * 0.6, -r * 0.9, 0, -r * 0.35); g.bezierCurveTo(r * 0.6, -r * 0.9, r * 1.1, -r * 0.1, 0, r * 0.6); g.fill(); g.strokeStyle = "#efe6d6"; g.lineWidth = r * 0.1; g.beginPath(); g.moveTo(0, -r * 0.35); g.lineTo(-r * 0.12, 0); g.lineTo(r * 0.1, r * 0.15); g.lineTo(0, r * 0.55); g.stroke(); },
  casa: (g, r) => { g.fillStyle = "#3a2a20"; g.beginPath(); g.moveTo(-r * 0.7, -r * 0.05); g.lineTo(0, -r * 0.7); g.lineTo(r * 0.7, -r * 0.05); g.fill(); g.fillRect(-r * 0.5, -r * 0.05, r, r * 0.65); g.fillStyle = "#efe6d6"; g.fillRect(-r * 0.12, r * 0.2, r * 0.24, r * 0.4); },
};
export function pensamientos(g, t, cx, cy, u, iconos, { oscuro = 0, radio = 330 } = {}) {
  iconos.forEach((ic, i) => {
    const e = su(tr(u, i * 0.12, i * 0.12 + 0.4)); if (e <= 0.003) return;
    const a = -Math.PI * 0.92 + (i / Math.max(1, iconos.length - 1)) * Math.PI * 0.84, rr = radio * (0.6 + 0.4 * e);
    const x = cx + Math.cos(a) * rr * 1.25, y = cy + Math.sin(a) * rr + Math.sin(t * 2 + i) * 8, r = 70 * e;
    // los puntitos hacia la cabeza
    g.fillStyle = mz(0, 1, oscuro) > 0.5 ? "#3a3440" : "#efe6d6";
    for (let j = 1; j <= 2; j++) { g.beginPath(); g.arc(mz(cx, x, j * 0.3), mz(cy, y, j * 0.3), 8 + j * 5, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = oscuro > 0.5 ? "#3a3440" : "#efe6d6";
    for (const [ox, oy, rb] of [[-0.6, 0.1, 0.65], [0, -0.3, 0.8], [0.6, 0.1, 0.65], [0, 0.35, 0.7]]) { g.beginPath(); g.arc(x + ox * r * 1.2, y + oy * r, rb * r * 1.25, 0, Math.PI * 2); g.fill(); }
    g.save(); g.translate(x, y); ICONOS[ic](g, r); g.restore();
  });
}

// ---------------------------------------------------------------- los signos de pregunta que flotan
export function preguntas(g, t, cx, cy, al, cae = 0) {
  if (al <= 0.003) return;
  const az = k.azar(5);
  g.save(); g.textAlign = "center";
  for (let i = 0; i < 14; i++) {
    const a = az() * Math.PI * 2 + t * (0.3 + az() * 0.3) * (i % 2 ? 1 : -1), r = 230 + az() * 260, tam = 70 + az() * 90;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * 0.8 + cae * cae * (600 + az() * 600);
    g.globalAlpha = al * (0.55 + 0.45 * az()) * (1 - su(cae));
    g.fillStyle = "#efe6d6"; g.font = `800 ${tam}px Figtree`; g.save(); g.translate(x, y); g.rotate(Math.sin(t + i) * 0.3 + cae * (az() - 0.5) * 3); g.fillText("?", 0, tam * 0.35); g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- la nube oscura sobre su cabeza
export function nubeOscura(g, t, x, y, r, al, rayo = 0) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha = al;
  const az = k.azar(3);
  for (let i = 0; i < 9; i++) { const ox = (az() - 0.5) * r * 2.2, oy = (az() - 0.5) * r * 0.6, rr = r * (0.45 + az() * 0.4); const cg = g.createRadialGradient(x + ox, y + oy - rr * 0.3, 0, x + ox, y + oy, rr); cg.addColorStop(0, "#4a4452"); cg.addColorStop(1, "#24202a"); g.fillStyle = cg; g.beginPath(); g.arc(x + ox + Math.sin(t + i) * 6, y + oy, rr, 0, Math.PI * 2); g.fill(); }
  if (rayo > 0) { g.strokeStyle = `rgba(230,230,255,${rayo})`; g.lineWidth = 8; g.beginPath(); g.moveTo(x - 20, y + r * 0.3); g.lineTo(x + 20, y + r * 0.7); g.lineTo(x - 10, y + r * 0.75); g.lineTo(x + 30, y + r * 1.2); g.stroke(); }
  // la lluvia que cae
  g.strokeStyle = "rgba(170,190,230,0.5)"; g.lineWidth = 3;
  for (let i = 0; i < 26; i++) { const lx = x + (az() - 0.5) * r * 2, ly = y + r * 0.4 + ((az() * 400 + t * 900) % 420); g.beginPath(); g.moveTo(lx, ly); g.lineTo(lx - 4, ly + 30); g.stroke(); }
  g.restore();
}

// la lluvia por toda la pantalla
export function lluvia(g, t, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.strokeStyle = `rgba(170,190,230,${0.35 * al})`; g.lineWidth = 3;
  const az = k.azar(8);
  for (let i = 0; i < 220; i++) { const x0 = az() * 1400 - 160, v = 1700 + az() * 600, y = ((az() * 3000 + t * v) % 2300) - 200, x = x0 - y * 0.1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 7, y - 55); g.stroke(); }
  g.restore();
}

// ---------------------------------------------------------------- el papel con su plan, que se rompe
export function plan(g, x, y, s, rompe = 0) {
  const d = su(rompe);
  for (const sd of [-1, 1]) {
    g.save(); g.translate(x + sd * d * 70 * s, y + d * d * 140 * s); g.rotate(sd * d * 0.4); g.scale(s, s);
    g.beginPath(); if (sd < 0) { g.moveTo(-150, -110); g.lineTo(5, -110); g.lineTo(-10, -50); g.lineTo(12, 0); g.lineTo(-6, 50); g.lineTo(8, 110); g.lineTo(-150, 110); } else { g.moveTo(5, -110); g.lineTo(150, -110); g.lineTo(150, 110); g.lineTo(8, 110); g.lineTo(-6, 50); g.lineTo(12, 0); g.lineTo(-10, -50); } g.closePath();
    g.save(); g.clip(); g.fillStyle = "#f2ead8"; g.fillRect(-150, -110, 300, 220);
    // el dibujo del plan: una casa, un corazón y una flecha que sube
    g.strokeStyle = "#3a5a8c"; g.lineWidth = 6; g.beginPath(); g.moveTo(-110, -10); g.lineTo(-70, -50); g.lineTo(-30, -10); g.lineTo(-30, 40); g.lineTo(-110, 40); g.closePath(); g.stroke();
    g.strokeStyle = "#C9372C"; g.beginPath(); g.moveTo(20, 60); g.lineTo(60, 10); g.lineTo(90, 30); g.lineTo(125, -60); g.stroke(); g.beginPath(); g.moveTo(105, -55); g.lineTo(125, -60); g.lineTo(128, -38); g.stroke();
    g.restore(); g.restore();
  }
}

// ---------------------------------------------------------------- el celular en sus manos (luz azul)
export function celular(g, x, y, s, al = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "#0c0c10"; k.redondo(g, -46, -80, 92, 160, 14); g.fill();
  g.fillStyle = "#8ab0e8"; k.redondo(g, -40, -72, 80, 144, 10); g.fill();
  g.restore();
  k.brillo(g, x, y - 40 * s, 300 * s, "140,180,255", 0.5 * al);
}

// ---------------------------------------------------------------- la sala de día (para «el presente»)
export function salaDia(g, t, c, sol = 1) {
  conCam(g, c, (g) => {
    fondo(g, "#5a3a26", "#2a1a10");
    g.fillStyle = "#3a2418"; g.fillRect(-1500, 1650, 4080, 1000);
    // la ventana grande con el jardín y el sol
    const W = { x: 560, y: 520, w: 460, h: 640 };
    const cg = g.createLinearGradient(0, W.y, 0, W.y + W.h); cg.addColorStop(0, "#9ad0f0"); cg.addColorStop(1, "#f2e0b0"); g.fillStyle = cg; g.fillRect(W.x, W.y, W.w, W.h);
    g.fillStyle = "#7aa84a"; g.fillRect(W.x, W.y + W.h * 0.7, W.w, W.h * 0.3);
    g.fillStyle = "#fff4c8"; g.beginPath(); g.arc(W.x + 340, W.y + 140, 60, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#e8dccb"; g.lineWidth = 20; g.strokeRect(W.x, W.y, W.w, W.h); g.lineWidth = 12; g.beginPath(); g.moveTo(W.x + W.w / 2, W.y); g.lineTo(W.x + W.w / 2, W.y + W.h); g.stroke();
    // el rayo de sol que entra
    g.save(); g.globalCompositeOperation = "lighter";
    const rg = g.createLinearGradient(W.x, W.y, 200, 1700); rg.addColorStop(0, `rgba(255,226,170,${0.4 * sol})`); rg.addColorStop(1, "rgba(255,226,170,0)");
    g.fillStyle = rg; g.beginPath(); g.moveTo(W.x, W.y); g.lineTo(W.x + W.w, W.y); g.lineTo(500, 1800); g.lineTo(-300, 1800); g.closePath(); g.fill(); g.restore();
    // el sofá
    g.fillStyle = "#6a3830"; k.redondo(g, 60, 1280, 520, 240, 40); g.fill();
  });
}

// ---------------------------------------------------------------- las preocupaciones que suben a la luz y se vuelven oro
export function burbujas(g, t, x0, y0, x1, y1, u) {
  const az = k.azar(12);
  for (let i = 0; i < 12; i++) {
    const d = az() * 0.6, v = tr(u, d, d + 0.55); if (v <= 0 || v >= 1) continue;
    const x = mz(x0 + (az() - 0.5) * 160, x1 + (az() - 0.5) * 200, su(v)) + Math.sin(t * 3 + i) * 18, y = mz(y0, y1, su(v)), oro = su(tr(v, 0.45, 0.85)), r = 22 + az() * 18;
    g.fillStyle = k.mezColor ? k.mezColor("#2a2430", "#ffd9a0", oro) : (oro > 0.5 ? "#ffd9a0" : "#2a2430");
    g.globalAlpha = 1 - su(tr(v, 0.85, 1)); g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.arc(x + r * 0.8, y + r * 0.2, r * 0.75, 0, Math.PI * 2); g.arc(x - r * 0.8, y + r * 0.2, r * 0.7, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
    if (oro > 0) k.brillo(g, x, y, r * 4, "255,214,150", oro * 0.7);
  }
}

// ---------------------------------------------------------------- el libro abierto con las páginas en blanco
export function libro(g, t, x, y, s, { brillo = 0, pluma = 0 } = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(0,0,0,0.45)"; g.beginPath(); g.ellipse(0, 190, 520, 60, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#5a2418"; k.redondo(g, -500, -260, 1000, 460, 20); g.fill();
  for (const sd of [-1, 1]) {
    const pg = g.createLinearGradient(sd * 20, 0, sd * 470, 0); pg.addColorStop(0, "#c8b89a"); pg.addColorStop(0.15, "#f4ecda"); pg.addColorStop(1, "#efe4cc");
    g.fillStyle = pg; g.beginPath(); g.moveTo(0, -230); g.quadraticCurveTo(sd * 240, -280, sd * 470, -240); g.lineTo(sd * 470, 170); g.quadraticCurveTo(sd * 240, 140, 0, 180); g.closePath(); g.fill();
  }
  // las páginas que pasan solas
  const hoja = (t * 1.3) % 1;
  if (brillo < 0.5) { g.save(); g.scale(Math.cos(hoja * Math.PI), 1); g.fillStyle = "rgba(244,236,218,0.9)"; g.beginPath(); g.moveTo(0, -230); g.quadraticCurveTo(240, -290, 460, -250); g.lineTo(460, 160); g.quadraticCurveTo(240, 130, 0, 180); g.closePath(); g.fill(); g.restore(); }
  g.restore();
  if (brillo > 0) { k.luzCalida(g, x, y - 40 * s, 800 * s, brillo); k.brillo(g, x, y - 40 * s, 500 * s, "255,226,170", 0.8 * brillo); }
  if (pluma > 0) { g.save(); g.translate(x + 260 * s, y - 60 * s - 40 * Math.sin(t * 3) * s); g.rotate(0.5); g.globalAlpha = pluma; g.fillStyle = "#fff0d0"; g.beginPath(); g.ellipse(0, -120 * s, 26 * s, 140 * s, 0, 0, Math.PI * 2); g.fill(); g.restore(); k.brillo(g, x + 260 * s, y - 120 * s, 200 * s, "255,226,170", 0.6 * pluma); }
}

// ---------------------------------------------------------------- el amanecer (para el final)
export function amanecer(g, t, c, sol = 1) {
  conCam(g, c, (g) => {
    const cg = g.createLinearGradient(0, -400, 0, 1600); cg.addColorStop(0, "#2a2448"); cg.addColorStop(0.5, "#b0587a"); cg.addColorStop(0.8, "#f29a5a"); cg.addColorStop(1, "#ffd890");
    g.fillStyle = cg; g.fillRect(-1500, -1500, 4080, 3200);
    k.brillo(g, 540, 1420, 1300, "255,190,120", 0.6 * sol);
    g.fillStyle = `rgba(255,236,190,${0.95 * sol})`; g.beginPath(); g.arc(540, 1460, 200 + 30 * sol, 0, Math.PI * 2); g.fill();
    k.rayosLuz(g, t, 540, 1460, 0, 900, 1600, 0.4 * sol);
    g.fillStyle = "#4a2440"; g.beginPath(); g.moveTo(-1500, 1580); for (let x = -1500; x <= 2580; x += 40) g.lineTo(x, 1560 + Math.sin(x * 0.004) * 30); g.lineTo(2580, 3500); g.lineTo(-1500, 3500); g.closePath(); g.fill();
    g.fillStyle = "#2a1420"; g.fillRect(-1500, 1650, 4080, 2000);
  });
}

// la sombra del miedo (una figura oscura) que se deshace en polvo
export function sombraMiedo(g, t, x, yCara, esc, deshace = 0, al = 0.85) {
  if (deshace >= 1) return;
  g.save(); g.globalAlpha = al * (1 - deshace);
  k.figura(g, x, yCara + k.altoCabeza("mujer") * esc, { tipo: "mujer", ropa: SOMBRA, cara: { cierra: 1, triste: 0.6 }, t, esc, sombra: false });
  g.restore();
  if (deshace > 0) { const az = k.azar(7); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(30,24,28,${(1 - deshace) * az()})`; g.fillRect(x + (az() - 0.5) * 300 * esc, yCara + az() * 700 * esc - deshace * 400 * az(), 7, 7); } }
}

export { m, pu };
