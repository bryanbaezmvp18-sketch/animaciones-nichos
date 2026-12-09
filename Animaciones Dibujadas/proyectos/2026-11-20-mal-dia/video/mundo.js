// Lo que comparten los planos: el cuarto (la cama, la lámpara, la ventana con lluvia, el celular), la persona (sentada
// o andando de espaldas) y la lluvia. Estilo Cine Nocturno: noche cálida, luz ámbar en charcos, maqueta sencilla.
import * as k from "#kit";

const { CINE } = k;
export const ROJO = CINE.rojo, PIEL = "#b9805a", PIEL2 = "#7a4a30", PELO = "#1c1512", PANTALON = "#2a3240";

// ---------------------------------------------------------------- piezas sueltas
// Un miembro de maqueta: un trazo grueso redondeado con su lado de luz.
function miembro(g, a, b, w, color, claro, lx = 1, ly = -1, al = 1) {
  g.save(); g.lineCap = "round"; g.globalAlpha *= al;
  g.strokeStyle = color; g.lineWidth = w;
  g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  g.strokeStyle = claro; g.lineWidth = w * 0.42; g.globalAlpha *= 0.55;
  const o = w * 0.22;
  g.beginPath(); g.moveTo(a[0] + lx * o, a[1] + ly * o); g.lineTo(b[0] + lx * o, b[1] + ly * o); g.stroke();
  g.restore();
}

function cabeza(g, x, y, r, lx = 1, ly = -0.6, mira = 1, al = 1) {
  g.save(); g.globalAlpha *= al;
  const gr = g.createRadialGradient(x + lx * r * 0.45, y + ly * r * 0.45, r * 0.1, x, y, r * 1.1);
  gr.addColorStop(0, "#e0a77c"); gr.addColorStop(0.55, PIEL); gr.addColorStop(1, PIEL2);
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  // la nariz, delante
  g.fillStyle = PIEL; g.beginPath(); g.ellipse(x + mira * r * 0.98, y + r * 0.1, r * 0.16, r * 0.13, 0, 0, Math.PI * 2); g.fill();
  // el pelo, por detrás y arriba (mira = 1: a la derecha)
  g.fillStyle = PELO;
  g.beginPath(); g.arc(x, y, r * 1.05, Math.PI * 0.72, Math.PI * 1.78); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(x - mira * r * 0.3, y - r * 0.3, r * 0.78, r * 0.7, 0, 0, Math.PI * 2); g.fill();
  // la oreja y el ojo
  g.fillStyle = PIEL2; g.beginPath(); g.ellipse(x - mira * r * 0.05, y + r * 0.12, r * 0.14, r * 0.2, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#2a1a12"; g.beginPath(); g.ellipse(x + mira * r * 0.6, y + r * 0.02, r * 0.07, r * 0.1, 0, 0, Math.PI * 2); g.fill();
  g.restore();
}

// La persona sentada, de perfil, mirando a la derecha. Cadera en (x, y). enc: 0 erguida, 1 encogida. alza: levanta la
// cabeza (0..1). luz: de dónde viene la luz ([lx, ly]). Devuelve dónde quedan la cabeza, el ojo, el pecho y las manos.
export function sentada(g, x, y, esc = 1, { enc = 0.5, alza = 0, luz = [1, -0.6], al = 1, sinCabeza = false } = {}) {
  const P = (px, py) => [x + px * esc, y + py * esc];
  const e = enc * (1 - alza * 0.6), ec = enc * (1 - alza);
  const H = P(0, 0), K = P(150, 6), F = P(168, 230);
  const S = P(-6 + 52 * e, -262 + 58 * e);
  const C = [S[0] + (34 + 52 * ec) * esc, S[1] + (-92 + 62 * ec) * esc];
  const E = P(96 + 20 * e, -60 + 30 * e), M = P(150 + 6 * e, -20 + 10 * e);
  const [lx, ly] = luz;
  g.save(); g.globalAlpha *= al;
  // la sombra en la cama
  g.fillStyle = "rgba(0,0,0,0.35)"; g.beginPath(); g.ellipse(x + 60 * esc, y + 18 * esc, 150 * esc, 18 * esc, 0, 0, Math.PI * 2); g.fill();
  // la pierna de atrás, más oscura
  miembro(g, P(-6, 0), P(140, 0), 64 * esc, "#1c222d", "#3a4558", lx, ly);
  miembro(g, P(140, 0), P(150, 224), 54 * esc, "#1c222d", "#3a4558", lx, ly);
  // el brazo de atrás
  miembro(g, [S[0] - 6 * esc, S[1] + 10 * esc], [E[0] - 14 * esc, E[1] + 4 * esc], 46 * esc, "#7a221b", "#b2453a", lx, ly);
  // el torso: la chaqueta roja
  miembro(g, H, [S[0], S[1] + 20 * esc], 128 * esc, ROJO, "#ef6a55", lx, ly);
  // la pierna de delante
  miembro(g, H, K, 70 * esc, PANTALON, "#55627a", lx, ly);
  miembro(g, K, F, 58 * esc, PANTALON, "#55627a", lx, ly);
  // el zapato
  g.fillStyle = "#e9e1d8"; k.redondo(g, F[0] - 26 * esc, F[1] - 2 * esc, 92 * esc, 34 * esc, 14 * esc); g.fill();
  // el cuello
  miembro(g, [S[0] + 4 * esc, S[1]], [C[0] - 8 * esc, C[1] + 30 * esc], 40 * esc, PIEL2, PIEL, lx, ly);
  // el brazo de delante, con la mano en las rodillas
  miembro(g, S, E, 50 * esc, ROJO, "#ef6a55", lx, ly);
  miembro(g, E, M, 42 * esc, ROJO, "#ef6a55", lx, ly);
  g.fillStyle = PIEL; g.beginPath(); g.arc(M[0] + 14 * esc, M[1] + 4 * esc, 22 * esc, 0, Math.PI * 2); g.fill();
  if (!sinCabeza) cabeza(g, C[0], C[1], 60 * esc, lx, ly, 1);
  g.restore();
  const ang = Math.atan2(C[1] - S[1], C[0] - S[0]);
  return { cabeza: C, r: 60 * esc, ojo: [C[0] + 36 * esc, C[1] + 2 * esc], pecho: P(20 + 26 * e, -150 + 34 * e), manos: [M[0] + 14 * esc, M[1]], hombro: S, ang };
}
export { cabeza as dibujaCabeza };

// La persona andando, de espaldas, con los pies en (x, y). fase: el paso (radianes).
export function deEspaldas(g, x, y, esc, fase = 0, al = 1, color = ROJO, luz = null) {
  g.save(); g.globalAlpha *= al;
  const P = (px, py) => [x + px * esc, y + py * esc];
  const s = Math.sin(fase), c = Math.cos(fase);
  g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.ellipse(x, y + 4 * esc, 70 * esc, 14 * esc, 0, 0, Math.PI * 2); g.fill();
  // las piernas: una adelante (más corta, sube) y otra atrás
  const pie1 = -14 * s, pie2 = 14 * s;
  miembro(g, P(-24, -200), P(-24, -6 + pie1 - 6 * Math.max(0, c)), 46 * esc, PANTALON, "#55627a", 0, -1);
  miembro(g, P(24, -200), P(24, -6 + pie2 - 6 * Math.max(0, -c)), 46 * esc, PANTALON, "#55627a", 0, -1);
  // los brazos, al revés que las piernas
  miembro(g, P(-62, -380), P(-74, -230 - 16 * s), 40 * esc, color === ROJO ? "#7a221b" : color, color === ROJO ? "#b2453a" : color, 0, -1);
  miembro(g, P(62, -380), P(74, -230 + 16 * s), 40 * esc, color === ROJO ? "#7a221b" : color, color === ROJO ? "#b2453a" : color, 0, -1);
  // el torso
  g.fillStyle = color; k.redondo(g, x - 70 * esc, y - 410 * esc, 140 * esc, 220 * esc, 40 * esc); g.fill();
  if (luz) { g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createLinearGradient(x - 70 * esc, 0, x + 70 * esc, 0); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, `rgba(${luz},0.35)`); g.fillStyle = gr; k.redondo(g, x - 70 * esc, y - 410 * esc, 140 * esc, 220 * esc, 40 * esc); g.fill(); g.restore(); }
  // la cabeza, de espaldas: pelo
  const hx = x, hy = y - 470 * esc;
  g.fillStyle = color === ROJO ? PIEL2 : color; g.fillRect(hx - 16 * esc, hy + 30 * esc, 32 * esc, 34 * esc);
  g.fillStyle = color === ROJO ? PELO : color; g.beginPath(); g.arc(hx, hy, 56 * esc, 0, Math.PI * 2); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- la lluvia (en pantalla)
const azL = k.azar(77);
const GOTAS = Array.from({ length: 300 }, () => ({ x: azL() * 1200 - 60, y: azL() * 1920, v: 1700 + azL() * 1200, l: 30 + azL() * 60, a: 0.08 + azL() * 0.22, w: 1 + azL() * 1.6 }));
export function lluvia(g, t, al = 1, estira = 1, x0 = 0, y0 = 0, w = 1080, h = 1920) {
  if (al <= 0.003) return;
  g.save(); g.lineCap = "round";
  for (const d of GOTAS) {
    const y = y0 + ((d.y + t * d.v) % h);
    const x = x0 + (d.x / 1080) * w - (y - y0) * 0.08;
    const L = d.l * estira;
    g.strokeStyle = `rgba(190,205,230,${d.a * al})`; g.lineWidth = d.w;
    g.beginPath(); g.moveTo(x, y - L); g.lineTo(x + L * 0.08, y); g.stroke();
  }
  g.restore();
}

// ---------------------------------------------------------------- el cuarto (en coordenadas del cuarto: 1080 × 1920)
const azC = k.azar(31);
const BOKEH = Array.from({ length: 26 }, () => ({ x: 130 + azC() * 330, y: 580 + azC() * 400, r: 6 + azC() * 16, c: azC() < 0.7 ? "150,180,230" : "242,166,90", a: 0.15 + azC() * 0.35 }));
const RVENT = Array.from({ length: 40 }, () => ({ x: 130 + azC() * 330, y: azC() * 440, v: 30 + azC() * 80, l: 10 + azC() * 30 }));
export const LAMPARA = [965, 1030], CADERA = [560, 1238], CELULAR = [868, 1118];

export function ventana(g, t, luzCuarto) {
  // fuera: noche azul con luces desenfocadas de la ciudad y la lluvia resbalando
  const gr = g.createLinearGradient(0, 560, 0, 1000);
  gr.addColorStop(0, "#0b1220"); gr.addColorStop(1, "#141c2c");
  g.fillStyle = gr; g.fillRect(120, 560, 350, 440);
  g.save(); g.beginPath(); g.rect(120, 560, 350, 440); g.clip();
  g.globalCompositeOperation = "lighter";
  for (const b of BOKEH) { const rg = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r); rg.addColorStop(0, `rgba(${b.c},${b.a})`); rg.addColorStop(1, `rgba(${b.c},0)`); g.fillStyle = rg; g.fillRect(b.x - b.r, b.y - b.r, 2 * b.r, 2 * b.r); }
  g.globalCompositeOperation = "source-over";
  g.strokeStyle = "rgba(200,215,240,0.25)"; g.lineWidth = 2;
  for (const d of RVENT) { const y = 560 + ((d.y + t * d.v) % 440); g.beginPath(); g.moveTo(d.x, y - d.l); g.lineTo(d.x + 1, y); g.stroke(); }
  g.restore();
  // el marco
  g.strokeStyle = "#2a211b"; g.lineWidth = 22; g.strokeRect(120, 560, 350, 440);
  g.lineWidth = 12; g.beginPath(); g.moveTo(295, 560); g.lineTo(295, 1000); g.moveTo(120, 780); g.lineTo(470, 780); g.stroke();
  g.strokeStyle = `rgba(${CINE.ambarRgb},${0.25 * luzCuarto})`; g.lineWidth = 3; g.strokeRect(131, 571, 328, 418);
}

export function celular(g, t, encendido = 0, x = CELULAR[0], y = CELULAR[1], esc = 1) {
  g.save(); g.translate(x, y); g.scale(esc, esc);
  // el soporte
  g.fillStyle = "#1a1512"; g.beginPath(); g.moveTo(-26, 62); g.lineTo(26, 62); g.lineTo(18, 46); g.lineTo(-18, 46); g.fill();
  g.fillStyle = "#0e0d10"; k.redondo(g, -30, -62, 60, 112, 9); g.fill();
  g.strokeStyle = "#3a332e"; g.lineWidth = 2; g.stroke();
  if (encendido > 0) {
    g.globalAlpha = encendido; g.fillStyle = "#1b1a20"; k.redondo(g, -26, -57, 52, 102, 6); g.fill();
    g.globalAlpha = 1;
    k.luzCalida(g, 0, 0, 130, 0.35 * encendido, "230,225,240");
  }
  g.restore();
}

export function lampara(g, luz = 1) {
  const [x, y] = LAMPARA;
  // la mesita
  const mg = g.createLinearGradient(830, 0, 1040, 0); mg.addColorStop(0, "#2b2019"); mg.addColorStop(1, "#4a3526");
  g.fillStyle = mg; g.fillRect(830, 1180, 210, 270);
  g.fillStyle = "#5c4332"; g.fillRect(822, 1168, 226, 18);
  g.strokeStyle = "#1a130f"; g.lineWidth = 3; g.strokeRect(850, 1230, 170, 80); g.strokeRect(850, 1330, 170, 80);
  g.fillStyle = "#c59a6a"; g.fillRect(925, 1266, 20, 6); g.fillRect(925, 1366, 20, 6);
  // el pie
  g.fillStyle = "#3a2c22"; g.beginPath(); g.ellipse(x, 1166, 46, 12, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#6b5442"; g.lineWidth = 10; g.beginPath(); g.moveTo(x, 1162); g.lineTo(x, y + 30); g.stroke();
  // la pantalla de tela, encendida por dentro
  const sg = g.createLinearGradient(x - 100, 0, x + 100, 0);
  sg.addColorStop(0, k.mezColor("#3b3029", "#f6c487", luz)); sg.addColorStop(0.5, k.mezColor("#4a3c33", "#ffe0ae", luz)); sg.addColorStop(1, k.mezColor("#2c241f", "#e9a65f", luz));
  g.fillStyle = sg; g.beginPath(); g.moveTo(x - 62, y - 50); g.lineTo(x + 62, y - 50); g.lineTo(x + 100, y + 32); g.lineTo(x - 100, y + 32); g.closePath(); g.fill();
  g.fillStyle = `rgba(255,236,200,${0.7 * luz})`; g.beginPath(); g.ellipse(x, y + 32, 100, 12, 0, 0, Math.PI * 2); g.fill();
}

// El cuarto entero (sin la persona): pared, suelo, ventana, cama, mesita, lámpara. luz: la lámpara (0..1).
export function cuarto(g, t, luz = 1) {
  // la pared
  const pg = g.createLinearGradient(0, 300, 0, 1450);
  pg.addColorStop(0, "#120e0d"); pg.addColorStop(1, "#231a14");
  g.fillStyle = pg; g.fillRect(-400, -200, 1880, 1700);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45; g.drawImage(k.manchas, -400, -200, 1880, 1700); g.restore();
  // el suelo de madera
  const sg = g.createLinearGradient(0, 1450, 0, 2100); sg.addColorStop(0, "#2a1d14"); sg.addColorStop(1, "#120c08");
  g.fillStyle = sg; g.fillRect(-400, 1450, 1880, 700);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 3;
  for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(540 + i * 90, 1450); g.lineTo(540 + i * 210, 2100); g.stroke(); }
  g.fillStyle = "#1a120d"; g.fillRect(-400, 1440, 1880, 14);
  ventana(g, t, luz);
  // la cama: cabecero, colchón, manta, almohada
  g.fillStyle = "#2a1e17"; k.redondo(g, 70, 980, 60, 470, 16); g.fill();
  g.fillStyle = "#3a2a20"; k.redondo(g, 78, 990, 44, 450, 12); g.fill();
  const cg = g.createLinearGradient(0, 1230, 0, 1360); cg.addColorStop(0, "#d9cfc4"); cg.addColorStop(1, "#8d837a");
  g.fillStyle = cg; k.redondo(g, 120, 1225, 690, 120, 20); g.fill();
  const mg = g.createLinearGradient(120, 0, 820, 0); mg.addColorStop(0, "#1f4a47"); mg.addColorStop(1, "#2F6F6A");
  g.fillStyle = mg; g.beginPath(); g.moveTo(330, 1232); g.quadraticCurveTo(560, 1210, 815, 1240); g.lineTo(830, 1370); g.quadraticCurveTo(560, 1395, 320, 1365); g.closePath(); g.fill();
  g.fillStyle = "#2a1e17"; g.fillRect(140, 1345, 26, 105); g.fillRect(770, 1345, 26, 105);
  g.fillStyle = "#e8e0d6"; k.redondo(g, 135, 1168, 200, 70, 30); g.fill();
  lampara(g, luz);
}

// La luz de la lámpara (se suma encima de todo lo del cuarto, persona incluida).
export function luzCuarto(g, luz = 1) {
  if (luz <= 0.003) return;
  const [x, y] = LAMPARA;
  k.luzCalida(g, x - 120, y + 120, 820, 0.95 * luz);
  k.luzCalida(g, x, y, 260, 0.9 * luz, "255,214,160");
}

// Un velo oscuro suave detrás del subtítulo (y 318-482), para cuando detrás hay algo claro.
export function velo(g, al = 1) {
  if (al <= 0.003) return;
  const gr = g.createLinearGradient(0, 200, 0, 620);
  gr.addColorStop(0, "rgba(8,6,6,0)"); gr.addColorStop(0.3, `rgba(8,6,6,${0.6 * al})`); gr.addColorStop(0.7, `rgba(8,6,6,${0.6 * al})`); gr.addColorStop(1, "rgba(8,6,6,0)");
  g.fillStyle = gr; g.fillRect(0, 200, 1080, 420);
}
