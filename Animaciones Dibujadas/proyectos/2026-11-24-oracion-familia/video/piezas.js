// Las piezas de «Oración por mi familia». Los planos son nuevos: cuadros dentro del cuadro (la puerta, la ventana, el
// tríptico, la foto), la mirada propia (la mesa vista desde tu silla, el celular en tus manos), detalles muy cerca (el
// abrazo, los pasos, las manos) y contraluces al atardecer.
import * as k from "#kit";
import * as m from "./mundo.js";
import * as ca from "./calle.js";

const { suave: su, tramo: tr, mez: mz } = k;
export const SUELO = 1650;
export const MAMA = { ...k.ROPA, chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690", pelo: "#2a1a12" };
export const PAPA = { ...k.ROPA, chaqueta: "#3a5a8c", chaqueta2: "#263d60", claro: "#5f84bb", pantalon: "#3a3028", pantalon2: "#2a221c", piel: "#a8714c", piel2: "#6e4128" };
export const HIJO = { ...k.ROPA, chaqueta: "#e0a040", chaqueta2: "#a0702a", claro: "#f2c878", pantalon: "#3a4a6a", pantalon2: "#2a3650" };
export const ABUELA = { ...k.ROPA, chaqueta: "#8a5a8c", chaqueta2: "#5e3c60", claro: "#b384b5", pantalon: "#4a3a48", pantalon2: "#342834", pelo: "#d8d2cc", piel: "#c08a66" };
export const SIL = { ...k.ROPA, chaqueta: "#160d10", chaqueta2: "#0e080a", claro: "#3a1e1a", pantalon: "#120a0c", pantalon2: "#0c0708", piel: "#1a0f10", piel2: "#120a0b", pelo: "#0c0607", zapato: "#160d10" };

export const conCam = (g, c, fn) => { g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y); fn(g); g.restore(); };
const fondo = (g, a, b, x = -2000, y = -2000, w = 5080, h = 5920) => { const bg = g.createLinearGradient(0, y, 0, y + h); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(x, y, w, h); };
// una persona de pie, sentada o como sea, con los pies en el suelo dado
export const quien = (g, x, suelo, P, o = {}) => k.persona(g, x, suelo - k.alturaCadera(P) * (o.esc ?? 1), P, o);

// ---------------------------------------------------------------- el abrazo, muy cerca
// mamá (mirando a la derecha) abraza al hijo (mirando a la izquierda). aprieta 0..1. oro: todo se baña de luz dorada.
export function abrazo(g, t, x, suelo, esc, { aprieta = 1, oro = 0, ojos = 1 } = {}) {
  const a = aprieta;
  const PH = k.conVida(k.postura("de pie", null, 0, { torso: -0.08, cuello: -0.3 - 0.15 * a, brazoA: mz(1.4, 1.65, a), codoA: mz(0.3, 0.75, a), brazoB: mz(1.3, 1.55, a), codoB: mz(0.3, 0.8, a) }), t, 5);
  const PM = k.conVida(k.postura("de pie", null, 0, { torso: mz(0.1, 0.4, a), cuello: 0.15 + 0.35 * a, brazoA: mz(1.3, 0.5, a), codoA: mz(0.2, -0.6, a), brazoB: mz(1.2, 0.4, a), codoB: mz(0.3, -0.45, a) }), t, 2);
  const eh = esc * 0.66;
  const xh = x + mz(300, 175, a) * esc;
  // mamá, el hijo delante (sus brazos la rodean) y otra vez los brazos de mamá sobre la espalda del hijo
  const sm = quien(g, x, suelo, PM, { esc, mira: 1, t, ropa: MAMA, ojos, triste: 0 });
  const sh = quien(g, xh, suelo, PH, { esc: eh, mira: -1, t, ropa: HIJO, ojos, triste: 0 });
  const yc = suelo - k.alturaCadera(PM) * esc;
  g.save(); g.beginPath(); g.rect(xh - 30 * esc, yc - 230 * esc, 600 * esc, 300 * esc); g.clip();
  quien(g, x, suelo, PM, { esc, mira: 1, t, ropa: MAMA, ojos, triste: 0, sombra: false });
  g.restore();
  // la cabeza del hijo, apoyada en ella, por delante del brazo
  g.save(); g.beginPath(); g.arc(sh.cabeza[0], sh.cabeza[1], 62 * eh, 0, Math.PI * 2); g.clip();
  quien(g, xh, suelo, PH, { esc: eh, mira: -1, t, ropa: HIJO, ojos, triste: 0, sombra: false });
  g.restore();
  if (oro > 0) { k.luzCalida(g, (sh.cabeza[0] + sm.cabeza[0]) / 2, sm.cabeza[1], 700 * esc, 0.9 * oro); k.brillo(g, (sh.cabeza[0] + sm.cabeza[0]) / 2, sm.cabeza[1] + 40 * esc, 420 * esc, "255,214,150", 0.5 * oro); }
  return { sh, sm };
}

// ---------------------------------------------------------------- la sala vista por el marco de la puerta
// La sala cálida con la familia en el sofá; c es la cámara de la sala. hueco: el marco de la puerta en la pantalla.
export function sala(g, t, c, { luz = 1, tele = 1 } = {}) {
  conCam(g, c, (g) => {
    fondo(g, "#3a2418", "#24160f");
    g.fillStyle = "#1a100b"; g.fillRect(-2000, 1500, 5080, 3000);
    // la ventana de noche y el cuadro de la pared
    g.fillStyle = "#0e1424"; g.fillRect(120, 620, 260, 360); g.strokeStyle = "#5a3a26"; g.lineWidth = 18; g.strokeRect(120, 620, 260, 360); g.beginPath(); g.moveTo(250, 620); g.lineTo(250, 980); g.stroke();
    k.brillo(g, 300, 700, 40, "220,230,255", 0.8);
    // la lámpara
    g.fillStyle = "#2a1c14"; g.fillRect(866, 1000, 10, 500); g.fillStyle = "#e8c48a"; g.beginPath(); g.moveTo(820, 1000); g.lineTo(920, 1000); g.lineTo(895, 920); g.lineTo(845, 920); g.closePath(); g.fill();
    k.luzCalida(g, 870, 1000, 700, 0.9 * luz);
    // el sofá
    g.fillStyle = "#5a2c24"; k.redondo(g, 260, 1200, 600, 240, 40); g.fill();
    // la familia sentada, mirando la tele (a la izquierda, fuera del cuadro)
    const S = (de) => k.conVida(k.postura("sentada", null, 0, de), t, de.s || 1);
    quien(g, 380, 1500, S({ cuello: 0.05, s: 1 }), { esc: 0.62, mira: -1, t, ropa: PAPA });
    quien(g, 560, 1500, S({ cuello: -0.05, brazoA: 0.9, codoA: 1.2, s: 3 }), { esc: 0.42, mira: -1, t, ropa: HIJO });
    quien(g, 720, 1500, S({ cuello: 0.25, torso: 0.2, s: 2 }), { esc: 0.6, mira: -1, t, ropa: MAMA });
    g.fillStyle = "#6a3830"; k.redondo(g, 240, 1330, 640, 140, 30); g.fill();
    g.fillStyle = "#4a241c"; g.fillRect(250, 1460, 620, 40);
    // la luz azulada de la tele en sus caras
    const ti = tele * (0.7 + 0.3 * Math.sin(t * 9) * Math.sin(t * 3.3));
    g.save(); g.globalCompositeOperation = "lighter"; const tg = g.createLinearGradient(0, 0, 700, 0); tg.addColorStop(0, `rgba(120,150,220,${0.25 * ti})`); tg.addColorStop(1, "rgba(120,150,220,0)"); g.fillStyle = tg; g.fillRect(-200, 900, 1000, 700); g.restore();
  });
}

// La pared oscura del pasillo con el hueco de la puerta (x, y, w, h en la pantalla). Se dibuja ENCIMA de la escena.
export function marcoPuerta(g, x, y, w, h, { abre = 1 } = {}) {
  g.save();
  g.fillStyle = "#0b0807"; g.beginPath(); g.rect(-50, -50, 1180, 2020); g.rect(x, y, w, h); g.fill("evenodd");
  const pg = g.createLinearGradient(x - 60, 0, x, 0); pg.addColorStop(0, "#1a120d"); pg.addColorStop(1, "#3a2418");
  g.fillStyle = "#3a2418"; g.fillRect(x - 34, y - 34, 34, h + 34); g.fillRect(x + w, y - 34, 34, h + 34); g.fillRect(x - 34, y - 34, w + 68, 34);
  // la hoja de la puerta, abierta hacia dentro
  const ap = (1 - abre) * w;
  if (ap > 1) { g.fillStyle = "#4a2e1e"; g.fillRect(x, y, ap, h); g.fillStyle = "#c8a060"; g.beginPath(); g.arc(x + ap - 30, y + h * 0.55, 9, 0, Math.PI * 2); g.fill(); }
  // la luz que sale por el suelo del pasillo
  g.globalCompositeOperation = "lighter";
  const lg = g.createLinearGradient(0, y + h, 0, 1920); lg.addColorStop(0, "rgba(255,190,120,0.35)"); lg.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = lg; g.beginPath(); g.moveTo(x + ap, y + h); g.lineTo(x + w, y + h); g.lineTo(x + w + 260, 1920); g.lineTo(x + ap - 260, 1920); g.closePath(); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- la mesa vista desde tu silla (mirada propia)
export function mesa(g, t, c, { risa = 0, luz = 0 } = {}) {
  conCam(g, c, (g) => {
    fondo(g, "#3c2618", "#21140d");
    k.luzCalida(g, 540, 700, 900, 0.8 + 0.3 * luz);
    // la lámpara colgada sobre la mesa
    g.strokeStyle = "#1a100b"; g.lineWidth = 6; g.beginPath(); g.moveTo(540, -200); g.lineTo(540, 560); g.stroke();
    g.fillStyle = "#c8903e"; g.beginPath(); g.moveTo(430, 640); g.lineTo(650, 640); g.lineTo(590, 560); g.lineTo(490, 560); g.closePath(); g.fill();
    k.brillo(g, 540, 650, 260, "255,214,150", 0.8);
    const R = (s, f) => Math.sin(t * 15 + f) * 0.06 * risa * s;
    const S = (de, s) => k.conVida(k.postura("sentada", null, 0, de), t, s);
    // la familia al otro lado de la mesa
    quien(g, 250, 1500, S({ cuello: -0.25 * risa + R(1, 0), torso: -0.08 * risa, brazoA: 1.0, codoA: 0.6 }, 1), { esc: 0.85, mira: 1, t, ropa: PAPA, triste: 0, ojos: risa > 0.5 ? 0.7 : null });
    quien(g, 560, 1480, S({ cuello: -0.3 * risa + R(1, 1), brazoA: 1.6, codoA: 1.6 * risa + 0.3 }, 3), { esc: 0.58, mira: 1, t, ropa: HIJO, triste: 0, ojos: risa > 0.5 ? 0.7 : null });
    quien(g, 830, 1500, S({ cuello: -0.2 * risa + R(1, 2), torso: 0.1, brazoA: 1.0, codoA: 0.6 }, 2), { esc: 0.85, mira: -1, t, ropa: MAMA, triste: 0, ojos: risa > 0.5 ? 0.7 : null });
    // la mesa, muy cerca: tu lado
    const mg = g.createLinearGradient(0, 1290, 0, 2400); mg.addColorStop(0, "#6a3e22"); mg.addColorStop(1, "#2a160c");
    g.fillStyle = mg; g.beginPath(); g.moveTo(-600, 2400); g.lineTo(80, 1290); g.lineTo(1000, 1290); g.lineTo(1680, 2400); g.closePath(); g.fill();
    g.fillStyle = "#e8dccb"; g.beginPath(); g.ellipse(540, 1330, 340, 26, 0, 0, Math.PI * 2); g.fill();
    // los platos de ellos y el pan en medio
    for (const [px, pr] of [[260, 70], [560, 56], [820, 70]]) { g.fillStyle = "#f2ece2"; g.beginPath(); g.ellipse(px, 1340, pr, pr * 0.28, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = "#c88a40"; g.beginPath(); g.ellipse(540, 1400, 110, 40, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#e0a858"; g.beginPath(); g.ellipse(530, 1390, 80, 22, -0.1, 0, Math.PI * 2); g.fill();
    // tu plato y tus manos, abajo
    g.fillStyle = "#f4eee4"; g.beginPath(); g.ellipse(540, 1820, 330, 110, 0, 0, Math.PI * 2); g.fill(); g.fillStyle = "#e2d8c8"; g.beginPath(); g.ellipse(540, 1820, 230, 72, 0, 0, Math.PI * 2); g.fill();
    manoCerca(g, 140, 1880, 1, 0.5); manoCerca(g, 940, 1880, -1, -0.5);
  });
}

// una mano tuya, muy cerca (desde abajo de la pantalla). lado 1: la izquierda.
export function manoCerca(g, x, y, lado, rot = 0, esc = 1) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(lado * esc, esc);
  g.fillStyle = "#2a3a56"; k.redondo(g, -90, 40, 180, 400, 80); g.fill();
  const pg = g.createLinearGradient(-80, 0, 80, 0); pg.addColorStop(0, "#7a4a30"); pg.addColorStop(0.6, "#b9805a"); pg.addColorStop(1, "#d39a72");
  g.fillStyle = pg; g.beginPath(); k.redondo(g, -80, -110, 160, 170, 60); g.fill();
  [[-62, -150], [-24, -172], [14, -168], [50, -146]].forEach(([fx, fy], i) => { g.beginPath(); k.redondo(g, fx, fy, 34, [80, 96, 92, 72][i], 17); g.fill(); });
  g.beginPath(); g.save(); g.translate(78, -40); g.rotate(0.9); k.redondo(g, -17, -80, 34, 84, 17); g.fill(); g.restore();
  g.restore();
}

// ---------------------------------------------------------------- las manos que oran, muy cerca, con una vela
export function manosVela(g, t, { junta = 1, llama = 1, ojos = 0 } = {}) {
  fondo(g, "#120b08", "#060404", 0, 0, 1080, 1920);
  m.vela(g, t, 860, 1700, 1.5, 0.7, llama);
  const s = 4.6, y = mz(1900, 1380, su(junta));
  g.save(); g.lineCap = "round";
  g.strokeStyle = "#7a221b"; g.lineWidth = 130; g.beginPath(); g.moveTo(170, 2150); g.lineTo(470, y + 150); g.moveTo(910, 2150); g.lineTo(610, y + 150); g.stroke();
  g.strokeStyle = "#ef6a55"; g.globalAlpha = 0.25; g.lineWidth = 40; g.beginPath(); g.moveTo(190, 2130); g.lineTo(480, y + 140); g.stroke();
  g.restore();
  // la foto de la familia junto a la vela, un poco desenfocada
  g.save(); g.translate(250, 1560); g.rotate(-0.08); g.fillStyle = "#6a4428"; g.fillRect(-95, -130, 190, 240);
  g.save(); g.beginPath(); g.rect(-75, -110, 150, 200); g.clip(); g.translate(-75, -110); g.scale(150 / 1080, 150 / 1080); g.translate(0, -500);
  atardecer(g, t, { x: 540, y: 960, z: 1 }, {}); siluetas(g, t, [[380, 0.85, k.postura("de pie")], [560, 0.55, k.postura("de pie")], [720, 0.8, k.postura("de pie")]]);
  g.restore(); g.restore();
  m.manosJuntas(g, 540, y, s);
  // los dedos y los nudillos, para que se lean las manos de cerca
  g.save(); g.translate(540, y); g.scale(s, s); g.strokeStyle = "rgba(110,60,36,0.55)"; g.lineWidth = 1.6; g.lineCap = "round";
  for (const [x0, y0, x1, y1] of [[-14, -64, -18, -22], [-20, -50, -24, -6], [-24, -32, -26, 8], [8, -68, 14, -24], [14, -52, 20, -8]]) { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2 - 3, (y0 + y1) / 2, x1, y1); g.stroke(); }
  g.fillStyle = "rgba(255,226,190,0.35)"; g.beginPath(); g.ellipse(-8, -66, 5, 10, -0.2, 0, Math.PI * 2); g.fill();
  g.restore();
  k.luzCalida(g, 760, 1300, 800, 0.7 * llama);
}

// ---------------------------------------------------------------- el atardecer a contraluz
export function atardecer(g, t, c, { sol = 1, colina = true } = {}) {
  conCam(g, c, (g) => {
    const cg = g.createLinearGradient(0, -400, 0, 1500); cg.addColorStop(0, "#1c1430"); cg.addColorStop(0.45, "#7a3050"); cg.addColorStop(0.75, "#e0603a"); cg.addColorStop(1, "#f8b860");
    g.fillStyle = cg; g.fillRect(-2000, -2000, 5080, 3600);
    k.brillo(g, 540, 1330, 1300 * sol, "255,170,90", 0.6 * sol);
    g.fillStyle = `rgba(255,226,170,${0.95 * sol})`; g.beginPath(); g.arc(540, 1360, 230, 0, Math.PI * 2); g.fill();
    k.brillo(g, 540, 1360, 500, "255,214,150", 0.8 * sol);
    // nubes finas
    g.fillStyle = "rgba(120,40,60,0.45)"; for (let i = 0; i < 5; i++) { const x = ((i * 380 + t * 18) % 1900) - 400; k.redondo(g, x, 900 + i * 70, 420, 22, 11); g.fill(); }
    // las colinas
    g.fillStyle = "#3a1a24"; g.beginPath(); g.moveTo(-2000, 1560); for (let x = -2000; x <= 3080; x += 40) g.lineTo(x, 1520 + Math.sin(x * 0.004) * 40); g.lineTo(3080, 4000); g.lineTo(-2000, 4000); g.closePath(); g.fill();
    if (colina) { g.fillStyle = "#140c10"; g.beginPath(); g.moveTo(-2000, 1700); for (let x = -2000; x <= 3080; x += 40) g.lineTo(x, SUELO + Math.pow((x - 540) / 900, 2) * 120); g.lineTo(3080, 4000); g.lineTo(-2000, 4000); g.closePath(); g.fill(); }
  });
}
export const ySuelo = (x) => SUELO + Math.pow((x - 540) / 900, 2) * 120;

// la familia en silueta (sobre la colina). lista: [x, esc, P].
export function siluetas(g, t, lista, al = 1) {
  g.save(); g.globalAlpha *= al;
  for (const [x, esc, P] of lista) quien(g, x, ySuelo(x) + 8, P, { esc, t, ropa: SIL, sombra: false, ojos: 1 });
  g.restore();
}

// un corazón pequeño de luz que sube
export function corazonLuz(g, x, y, r, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = al; g.translate(x, y); g.scale(r / 50, r / 50);
  g.fillStyle = "rgba(255,170,140,0.9)"; g.beginPath(); g.moveTo(0, 40); g.bezierCurveTo(-70, -10, -40, -70, 0, -30); g.bezierCurveTo(40, -70, 70, -10, 0, 40); g.fill();
  g.restore(); k.brillo(g, x, y, r * 3, "255,170,140", 0.6 * al);
}

// ---------------------------------------------------------------- el tríptico: cada uno donde está
// u: cuánto ha entrado cada panel; dom: la cúpula de luz de cada panel (0..1)
export const PANELES = [[60, 640, 960, 380], [60, 1050, 960, 380], [60, 1460, 960, 380]];
export function triptico(g, t, u, dom) {
  fondo(g, "#0a0808", "#120c0a", 0, 0, 1080, 1920);
  PANELES.forEach(([x, y, w, h], i) => {
    const e = su(u[i]); if (e <= 0.003) return;
    const dx = (1 - e) * (i % 2 ? 1100 : -1100);
    g.save(); g.translate(dx, 0);
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y);
    [escuela, trabajo, carretera][i](g, t, w, h, dom[i]);
    g.restore();
    g.strokeStyle = "#e8dccb"; g.lineWidth = 10; g.strokeRect(x, y, w, h);
    g.restore();
  });
}
function escuela(g, t, w, h, dom) {
  fondo(g, "#8ac0e0", "#e8d8b0", 0, 0, w, h);
  g.fillStyle = "#c8603a"; g.fillRect(560, 70, 340, 240); g.fillStyle = "#a04a2c"; g.beginPath(); g.moveTo(540, 70); g.lineTo(730, 10); g.lineTo(920, 70); g.closePath(); g.fill();
  g.fillStyle = "#f2e0b0"; for (let i = 0; i < 3; i++) g.fillRect(590 + i * 105, 120, 70, 60); g.fillStyle = "#5a3020"; g.fillRect(700, 220, 60, 90);
  g.fillStyle = "#6a8a4a"; g.fillRect(0, 310, w, 70);
  const x = 140 + ((t * 70) % 460);
  const P = k.andando(t * 7);
  const s = quien(g, x, 330, P, { esc: 0.38, t, ropa: HIJO });
  g.fillStyle = "#3a6ab0"; k.redondo(g, x - 52, s.pecho[1] - 20, 40, 60, 10); g.fill();
  ca.cupula(g, t, x + 10, 330, 170, dom);
}
function trabajo(g, t, w, h, dom) {
  fondo(g, "#24203a", "#5a3a4a", 0, 0, w, h);
  for (let i = 0; i < 9; i++) { const bx = i * 115 - 20, bh = 140 + ((i * 53) % 120); g.fillStyle = "#16141f"; g.fillRect(bx, h - 60 - bh, 100, bh); g.fillStyle = "rgba(255,210,140,0.7)"; for (let j = 0; j < 6; j++) if ((i * 7 + j * 3) % 4) g.fillRect(bx + 14 + (j % 2) * 44, h - 40 - bh + Math.floor(j / 2) * 40, 22, 18); }
  g.fillStyle = "#2a2630"; g.fillRect(0, h - 60, w, 60);
  const x = w - 140 - ((t * 60) % 460);
  const P = k.andando(t * 6.5);
  const s = quien(g, x, h - 50, P, { esc: 0.48, mira: -1, t, ropa: PAPA });
  g.fillStyle = "#3a2618"; k.redondo(g, s.manoA[0] - 30, s.manoA[1], 60, 44, 6); g.fill();
  ca.cupula(g, t, x - 10, h - 50, 200, dom);
}
function carretera(g, t, w, h, dom) {
  fondo(g, "#f0a060", "#f6d8a0", 0, 0, w, h);
  g.fillStyle = "#8a5a50"; g.beginPath(); g.moveTo(0, 210); for (let x = 0; x <= w; x += 40) g.lineTo(x, 190 + Math.sin(x * 0.01) * 30); g.lineTo(w, h); g.lineTo(0, h); g.fill();
  g.fillStyle = "#3a3438"; g.fillRect(0, 270, w, 110); g.fillStyle = "#f2e0b0"; for (let i = 0; i < 8; i++) g.fillRect(((i * 160 - t * 300) % 1280 + 1280) % 1280 - 160, 322, 80, 8);
  ca.auto(g, 470, 330, 0.6, 1, true);
  ca.cupula(g, t, 470, 340, 230, dom);
}

// ---------------------------------------------------------------- los pasos, muy cerca, con huellas de luz
export function pasos(g, t, c, avance, luz = 1) {
  conCam(g, c, (g) => {
    fondo(g, "#2a1c16", "#5a3a26");
    g.fillStyle = "#6a4a32"; g.fillRect(-2000, 1500, 6000, 1400);
    g.fillStyle = "rgba(0,0,0,0.25)"; for (let i = -20; i < 60; i++) { const x = i * 90 - (avance % 90); g.fillRect(x, 1560 + (i % 3) * 60, 40, 6); }
    // las huellas que deja, que brillan
    for (let i = 0; i < 12; i++) {
      const x = 500 - i * 150, al = luz * Math.max(0, 1 - i * 0.12);
      g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.5 * al})`; g.beginPath(); g.ellipse(x, 1630 + (i % 2) * 40, 60, 18, 0, 0, Math.PI * 2); g.fill(); g.restore();
      k.brillo(g, x, 1630 + (i % 2) * 40, 90, "255,214,150", 0.5 * al);
    }
    const P = k.andando(avance / 60);
    quien(g, 640, 1660, P, { esc: 1.9, t, ropa: HIJO });
  });
}

// ---------------------------------------------------------------- la tormenta que no entra en la cúpula
export function tormenta(g, t, c, dom, rayo = 0) {
  conCam(g, c, (g) => {
    fondo(g, "#0c0e16", "#1a1a24");
    g.fillStyle = "#0a0a10"; g.fillRect(-2000, SUELO, 6000, 2000);
    const R = Math.min(560, 120 + 520 * su(dom)), cx = 540;
    // la lluvia, que se aparta de la cúpula
    g.strokeStyle = "rgba(170,190,230,0.35)"; g.lineWidth = 3;
    const az = k.azar(4);
    for (let i = 0; i < 260; i++) {
      const x0 = az() * 2400 - 700, v = 1800 + az() * 600, y = ((az() * 3000 + t * v) % 2600) - 600, x = x0 - (y - 600) * 0.12;
      const dx = x - cx, dy = y - SUELO, d = Math.hypot(dx, dy);
      if (d < R && dy < 0) continue;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + 8, y - 60); g.stroke();
    }
    // la familia junta bajo la luz
    const S = (de, s) => k.conVida(k.postura("de pie", null, 0, de), t, s);
    quien(g, 420, SUELO, S({ brazoA: 0.5, codoA: 0.4 }, 1), { esc: 0.75, t, ropa: PAPA, triste: 0.2 * (1 - dom) });
    quien(g, 560, SUELO, S({ cuello: -0.3 * dom }, 3), { esc: 0.48, mira: -1, t, ropa: HIJO, triste: 0.3 * (1 - dom) });
    quien(g, 690, SUELO, S({ brazoA: 0.6, codoA: 0.6 }, 2), { esc: 0.72, mira: -1, t, ropa: MAMA, triste: 0.2 * (1 - dom) });
    ca.cupula(g, t, cx, SUELO, R, su(dom));
    k.luzCalida(g, cx, SUELO - 200, R * 1.3, 0.7 * su(dom));
  });
  if (rayo > 0) { g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(190,205,255,${0.35 * rayo})`; g.fillRect(0, 0, 1080, 1920); g.restore(); }
}

// ---------------------------------------------------------------- la ventana de la abuela, vista desde fuera
export const VENTANA = { x: 190, y: 760, w: 700, h: 820 };
export function ventanaAbuela(g, t, c, { sol = 0, paz = 0 } = {}) {
  const V = VENTANA;
  conCam(g, c, (g) => {
    // la pared de fuera, de noche que amanece
        g.fillStyle = "#2a2028"; g.fillRect(-2000, -2000, 6000, 6000);
    g.fillStyle = "#33262e"; for (let j = 0; j < 40; j++) for (let i = 0; i < 12; i++) g.fillRect(-200 + i * 140 + (j % 2) * 70, -200 + j * 70, 130, 62);
    // dentro
    g.save(); g.beginPath(); g.rect(V.x, V.y, V.w, V.h); g.clip();
    fondo(g, "#2a1e1a", "#1a120e");
    g.fillStyle = "#3a2a22"; g.fillRect(V.x, V.y + V.h - 120, V.w, 120);
    k.luzCalida(g, 360, 1000, 700, 0.5 + 0.5 * sol);
    // la mecedora y ella
    const P = k.conVida(k.postura("encorvada", "sentada", su(sol), { cuello: -0.2 * paz }), t, 2);
    const mec = Math.sin(t * 1.6) * 0.03 * (0.4 + paz);
    g.save(); g.translate(560, 1500); g.rotate(mec); g.translate(-560, -1500);
    g.strokeStyle = "#5a3a24"; g.lineWidth = 16; g.beginPath(); g.moveTo(430, 1520); g.quadraticCurveTo(560, 1560, 700, 1500); g.stroke();
    g.fillStyle = "#6a4428"; g.fillRect(640, 1100, 30, 300); g.fillRect(450, 1330, 230, 26);
    const s = quien(g, 560, 1500, P, { esc: 0.8, mira: -1, t, ropa: ABUELA, ojos: paz > 0.5 ? 1 : null, triste: 0.5 * (1 - sol) });
    g.fillStyle = "#c8a878"; k.redondo(g, 430, 1330, 280, 60, 20); g.fill(); // la manta
    g.restore();
    // el sol que entra
    if (sol > 0) {
      g.save(); g.globalCompositeOperation = "lighter";
      const rg = g.createLinearGradient(V.x + V.w, V.y, 400, 1500); rg.addColorStop(0, `rgba(255,214,150,${0.55 * sol})`); rg.addColorStop(1, "rgba(255,214,150,0)");
      g.fillStyle = rg; g.beginPath(); g.moveTo(V.x + V.w, V.y); g.lineTo(V.x + V.w, V.y + 300); g.lineTo(300, V.y + V.h); g.lineTo(V.x + 120, V.y + V.h); g.closePath(); g.fill();
      g.restore();
      k.brillo(g, s.cabeza[0], s.cabeza[1], 260, "255,214,150", 0.5 * sol);
    }
    g.restore();
    // el marco, el cristal y la cortina
    g.strokeStyle = "#e8dccb"; g.lineWidth = 26; g.strokeRect(V.x, V.y, V.w, V.h); g.lineWidth = 14; g.beginPath(); g.moveTo(V.x + V.w / 2, V.y); g.lineTo(V.x + V.w / 2, V.y + V.h); g.moveTo(V.x, V.y + V.h * 0.45); g.lineTo(V.x + V.w, V.y + V.h * 0.45); g.stroke();
    g.fillStyle = "rgba(200,120,110,0.55)"; g.beginPath(); g.moveTo(V.x + 10, V.y + 10); g.quadraticCurveTo(V.x + 150, V.y + 300, V.x + 60, V.y + V.h - 10); g.lineTo(V.x + 10, V.y + V.h - 10); g.closePath(); g.fill();
    g.fillStyle = "#e8dccb"; g.fillRect(V.x - 50, V.y + V.h, V.w + 100, 40);
    // una maceta con flores en el alféizar
    g.fillStyle = "#a0502c"; g.fillRect(V.x + 520, V.y + V.h - 70, 90, 70);
    for (let i = 0; i < 4; i++) { g.fillStyle = ["#f26a6a", "#f2c26a", "#f28ad0", "#f2f2f2"][i]; g.beginPath(); g.arc(V.x + 530 + i * 24, V.y + V.h - 90 - (i % 2) * 22, 16 * (0.5 + 0.5 * paz), 0, Math.PI * 2); g.fill(); }
    g.save(); g.globalCompositeOperation = "lighter"; g.fillStyle = "rgba(255,255,255,0.05)"; g.beginPath(); g.moveTo(V.x + 80, V.y); g.lineTo(V.x + 260, V.y); g.lineTo(V.x + 60, V.y + V.h); g.lineTo(V.x - 120, V.y + V.h); g.closePath(); g.fill(); g.restore();
  });
}

// ---------------------------------------------------------------- la subida: papá ayuda a levantarse al hijo
export function subida(g, t, c, lev) {
  conCam(g, c, (g) => {
    fondo(g, "#f0b070", "#7a3a40");
    k.brillo(g, 900, 900, 900, "255,214,150", 0.6);
    g.fillStyle = "#3a2228"; g.beginPath(); g.moveTo(-2000, 2000); g.lineTo(-2000, 1800); g.lineTo(2000, 1300); g.lineTo(3000, 1300); g.lineTo(3000, 4000); g.lineTo(-2000, 4000); g.fill();
    const yS = (x) => 1800 - (x + 2000) * 0.125;
    // piedras
    g.fillStyle = "#2a1820"; for (const x of [200, 760, 1000]) { g.beginPath(); g.ellipse(x, yS(x) + 10, 70, 34, 0, 0, Math.PI * 2); g.fill(); }
    const u = su(lev);
    const PH = k.postura("arrodillada", "de pie", u, { torso: 0.25 * (1 - u), cuello: -0.3, brazoA: mz(1.9, 1.5, u) - mz(0.95, 0.08, u), codoA: mz(0.1, 0.3, u) - mz(1.75, 0.12, u) });
    const xh = 470 + 30 * u;
    const sh = quien(g, xh, yS(xh) + 6, PH, { esc: 0.72, mira: 1, t, ropa: HIJO, triste: 0.5 * (1 - u) });
    const PP = k.conVida(k.postura("de pie", null, 0, { torso: 0.25 * (1 - u) + 0.05, brazoA: mz(1.3, 1.6, u), codoA: mz(0.6, 0.2, u), cuello: 0.3 * (1 - u) }), t, 2);
    quien(g, 760, yS(760) + 4, PP, { esc: 0.9, mira: -1, t, ropa: PAPA, triste: 0 });
    k.brillo(g, sh.manoA[0] + 20, sh.manoA[1], 180, "255,214,150", 0.5 * u);
  });
}

// ---------------------------------------------------------------- el cuarto del hijo, visto desde la puerta, de noche
export function camaNino(g, t, c, { amor = 0, presencia = 0 } = {}) {
  conCam(g, c, (g) => {
    fondo(g, "#141a2a", "#0c0e18");
    g.fillStyle = "#0e1220"; g.fillRect(-2000, 1500, 6000, 2000);
    // la ventana con la luna y las estrellas de papel
    g.fillStyle = "#1e2a48"; g.fillRect(620, 560, 300, 380); g.strokeStyle = "#3a4664"; g.lineWidth = 14; g.strokeRect(620, 560, 300, 380);
    g.fillStyle = "#f2ecd8"; g.beginPath(); g.arc(820, 660, 46, 0, Math.PI * 2); g.fill(); g.fillStyle = "#1e2a48"; g.beginPath(); g.arc(840, 650, 40, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 6; i++) k.brillo(g, 160 + i * 90, 640 + (i % 2) * 60, 30, "255,236,200", 0.5 + 0.3 * Math.sin(t * 2 + i));
    // la cama
    g.fillStyle = "#4a2e1e"; g.fillRect(150, 1150, 40, 400); g.fillRect(150, 1350, 760, 160);
    g.fillStyle = "#f2ecd8"; k.redondo(g, 200, 1250, 200, 90, 40); g.fill(); // la almohada
    // su cabeza dormida
    g.fillStyle = HIJO.piel; g.beginPath(); g.arc(300, 1260, 62, 0, Math.PI * 2); g.fill();
    g.fillStyle = HIJO.pelo; g.beginPath(); g.arc(290, 1240, 64, Math.PI * 0.95, Math.PI * 2.05); g.fill();
    g.strokeStyle = "#3a2218"; g.lineWidth = 4; g.beginPath(); g.arc(325, 1268, 12, 0.2, Math.PI - 0.2); g.stroke();
    // la manta, que respira
    const r = Math.sin(t * 1.8) * 6;
    g.fillStyle = "#3a6ab0"; g.beginPath(); g.moveTo(240, 1320); g.quadraticCurveTo(520, 1250 - r, 900, 1300); g.lineTo(900, 1420); g.lineTo(220, 1420); g.closePath(); g.fill();
    g.fillStyle = "#e0a040"; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(380 + i * 110, 1350 - (i === 0 ? 0 : 0), 14, 0, Math.PI * 2); g.fill(); }
    // la luz de noche
    k.luzCalida(g, 870, 1330, 340, 0.6);
    // el amor: un corazón de luz sobre él; la presencia: una mano de luz sobre su cabeza
    corazonLuz(g, 520, 1080 - 30 * Math.sin(t * 2), 70 * (0.6 + 0.4 * su(amor)), su(amor) * (1 - 0.4 * presencia));
    m.manoLuz(g, 300, 1130, 0.55, 2.9, su(presencia));
    k.luzCalida(g, 300, 1230, 520, 0.7 * su(presencia));
  });
}

// ---------------------------------------------------------------- la foto de la familia en tus manos
export function fotoEnManos(g, t, c, { brilla = 0, lagrima = -1 } = {}) {
  conCam(g, c, (g) => {
    fondo(g, "#1a1210", "#0c0807");
    k.luzCalida(g, 540, 900, 900, 0.5);
    g.save(); g.translate(540, 1150); g.rotate(-0.04);
    const W = 640, H = 820;
    g.fillStyle = "#6a4428"; g.fillRect(-W / 2 - 50, -H / 2 - 50, W + 100, H + 100); g.fillStyle = "#8a5a34"; g.fillRect(-W / 2 - 30, -H / 2 - 30, W + 60, H + 60);
    g.save(); g.beginPath(); g.rect(-W / 2, -H / 2, W, H); g.clip();
    g.save(); g.translate(-W / 2, -H / 2); g.scale(W / 1080, W / 1080); g.translate(0, -560);
    atardecer(g, t, { x: 540, y: 960, z: 1 }, { sol: 1 });
    const P = (s) => k.postura("de pie", null, 0, { brazoA: 0.35, brazoB: -0.3 + s * 0 });
    siluetas(g, t, [[300, 0.8, P(0)], [470, 0.75, P(1)], [600, 0.5, P(2)], [720, 0.55, P(3)]]);
    g.restore();
    if (brilla > 0) { g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,214,150,${0.25 * brilla})`; g.fillRect(-W / 2, -H / 2, W, H); g.globalCompositeOperation = "source-over"; }
    // el reflejo del cristal
    g.fillStyle = "rgba(255,255,255,0.07)"; g.beginPath(); g.moveTo(-W / 2 + 80, -H / 2); g.lineTo(-W / 2 + 260, -H / 2); g.lineTo(-W / 2 - 20, H / 2); g.lineTo(-W / 2 - 200, H / 2); g.closePath(); g.fill();
    // una lágrima que cae sobre el cristal
    if (lagrima >= 0) { const ly = mz(-H / 2 - 200, 60, su(Math.min(1, lagrima * 2))); g.fillStyle = "rgba(220,235,255,0.7)"; g.beginPath(); g.ellipse(80, ly, 14, 20, 0, 0, Math.PI * 2); g.fill(); if (lagrima > 0.5) { g.fillStyle = "rgba(220,235,255,0.35)"; g.beginPath(); g.ellipse(80, 60 + 40 * (lagrima - 0.5), 18, 40 * (lagrima - 0.5) + 14, 0, 0, Math.PI * 2); g.fill(); } }
    g.restore();
    g.restore();
    // tus pulgares en el marco
    manoCerca(g, 140, 1700, 1, 0.25, 1.3); manoCerca(g, 940, 1720, -1, -0.25, 1.3);
    k.brillo(g, 540, 1150, 600, "255,214,150", 0.35 * brilla);
  });
}

// ---------------------------------------------------------------- el celular en tus manos (mirada propia)
// u: 0 la oración; toca: el pulgar toca «Compartir»; envia: sale el mensaje con el corazón
export function celular(g, t, c, { toca = 0, envia = 0 } = {}) {
  conCam(g, c, (g) => {
    fondo(g, "#1a1210", "#0a0706");
    k.luzCalida(g, 540, 1000, 900, 0.4);
    const X = 260, Y = 560, W = 560, H = 1120;
    g.fillStyle = "#0c0c10"; k.redondo(g, X - 22, Y - 22, W + 44, H + 44, 70); g.fill();
    g.save(); k.redondo(g, X, Y, W, H, 52); g.clip();
    const sg = g.createLinearGradient(0, Y, 0, Y + H); sg.addColorStop(0, "#2a1c30"); sg.addColorStop(1, "#5a2c30"); g.fillStyle = sg; g.fillRect(X, Y, W, H);
    // la tarjeta de la oración
    g.fillStyle = "#f6ead6"; k.redondo(g, X + 40, Y + 120, W - 80, 460, 30); g.fill();
    g.save(); g.beginPath(); k.redondo(g, X + 40, Y + 120, W - 80, 260, 30); g.clip(); g.translate(X + 40, Y + 120); g.scale((W - 80) / 1080, (W - 80) / 1080); g.translate(0, -700);
    atardecer(g, t, { x: 540, y: 960, z: 1 }, {}); siluetas(g, t, [[380, 0.8, k.postura("de pie")], [560, 0.5, k.postura("de pie")], [720, 0.78, k.postura("de pie")]]);
    g.restore();
    g.fillStyle = "#3a2418"; g.font = "800 40px Figtree"; g.textAlign = "center"; g.fillText("Oración por", X + W / 2, Y + 450); g.fillText("mi familia", X + W / 2, Y + 500);
    corazonLuz(g, X + W / 2, Y + 545, 16, 1);
    // el botón de compartir
    const bt = 1 - 0.08 * Math.sin(Math.PI * Math.min(1, toca * 2));
    g.save(); g.translate(X + W / 2, Y + 700); g.scale(bt, bt);
    g.fillStyle = toca > 0.5 ? "#F2A65A" : "#C9372C"; k.redondo(g, -190, -50, 380, 100, 50); g.fill();
    g.fillStyle = "#fff"; g.font = "800 44px Figtree"; g.fillText("Compartir", 0, 16);
    g.restore();
    // el mensaje enviado
    if (envia > 0) {
      const e = su(envia), my = mz(Y + H, Y + 860, e);
      g.fillStyle = "#2F6F6A"; k.redondo(g, X + 120, my, W - 160, 150, 36); g.fill();
      g.fillStyle = "#fff"; g.font = "700 36px Figtree"; g.textAlign = "left"; g.fillText("Para ti, mamá", X + 160, my + 66);
      corazonLuz(g, X + W - 110, my + 54, 22, 1);
      g.fillStyle = "rgba(255,255,255,0.7)"; g.font = "600 26px Figtree"; g.fillText("Enviado", X + 160, my + 116);
    }
    g.restore();
    // las manos que lo sostienen y el pulgar
    manoCerca(g, 210, 1760, 1, 0.35, 1.25); manoCerca(g, 880, 1780, -1, -0.35, 1.25);
    const pt = su(tr(toca, 0, 0.5)) * (1 - su(tr(toca, 0.5, 1)));
    g.save(); g.translate(mz(900, 600, pt), mz(1700, 1300, pt)); g.rotate(-0.6);
    g.fillStyle = "#c48a62"; k.redondo(g, -36, -150, 72, 200, 36); g.fill();
    g.restore();
    if (envia > 0) for (let i = 0; i < 6; i++) { const u = tr(envia, i * 0.08, 0.6 + i * 0.08); corazonLuz(g, 380 + i * 70, 1400 - u * 700, 30, Math.sin(Math.PI * u)); }
  });
}
