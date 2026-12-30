// Las piezas y los sitios de este vídeo: el cuarto de noche (ella sentada al borde de la cama), la sala iluminada (las
// personas que le hicieron daño), las palabras afiladas, la máscara, el corazón agrietado (con oro y flores), la
// piedra, el saco y el campo al amanecer.
import * as k from "#kit";
import * as m from "./mundo.js";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
export const SOMBRA = { ...k.ROPA, chaqueta: "#2a2326", chaqueta2: "#1b1618", claro: "#4a3d40", pantalon: "#1d1a1f", pantalon2: "#141216", piel: "#6e5446", piel2: "#4a372d", pelo: "#120e0d", zapato: "#3a332e" };

// ---------------------------------------------------------------- el cuarto
export const CADERA = [150, 1398];
const medir = k.lienzo(4, 4).getContext("2d");
export const medidas = (P, x = CADERA[0], y = CADERA[1]) => k.persona(medir, x, y, P, { sombra: false });

// La luna en la ventana (x 600..1000, y 600..1180), en el punto u (0..1) de su arco.
function luna(g, u) {
  const x = mz(560, 1040, u), y = 1000 - Math.sin(u * Math.PI) * 330;
  g.save(); g.beginPath(); g.rect(611, 611, 378, 558); g.clip();
  k.luzCalida(g, x, y, 220, 0.5, "200,215,255");
  g.fillStyle = "#e9eef8"; g.beginPath(); g.arc(x, y, 46, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(160,170,190,0.4)"; g.beginPath(); g.arc(x - 12, y - 8, 10, 0, 7); g.arc(x + 14, y + 12, 7, 0, 7); g.fill();
  g.restore();
}

// c: { x, y, z }. o: { P, triste, oscuro, luna (0..1 o null), rayos (0..1), extra(g, s), antes(g) }
export function escenaCuarto(g, t, c, o = {}) {
  const P = k.conVida(o.P || k.postura("encorvada"), t, 4);
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  m.cuarto(g, t, { reloj: 2 });
  if (o.luna !== undefined && o.luna !== null) luna(g, o.luna);
  // la luz fría de la ventana en el suelo
  g.save(); g.globalCompositeOperation = "lighter";
  const lg = g.createLinearGradient(800, 1180, 300, 1700); lg.addColorStop(0, "rgba(140,160,210,0.16)"); lg.addColorStop(1, "rgba(140,160,210,0)");
  g.fillStyle = lg; g.beginPath(); g.moveTo(610, 1180); g.lineTo(990, 1180); g.lineTo(700, 1700); g.lineTo(150, 1700); g.closePath(); g.fill(); g.restore();
  if (o.antes) o.antes(g);
  const [cx0, cy0] = o.cadera || CADERA;
  const s = k.persona(g, cx0, cy0, P, { t, semilla: 4, triste: o.triste ?? 1, mira: o.mira ?? 1 });
  if (o.oscuro) { g.fillStyle = `rgba(4,3,3,${o.oscuro})`; g.fillRect(-2000, -2000, 5000, 6000); }
  if (o.rayos > 0) k.rayosLuz(g, t, 800, 620, 0.55, 700, 1500, o.rayos, "255,226,170", 8, 5);
  if (o.extra) o.extra(g, s);
  g.restore();
  return s;
}

// ---------------------------------------------------------------- la sala iluminada y quienes hicieron daño
// Tres personas de pie en la luz cálida de una sala; a la derecha, la oscuridad (y ella, si `ella`).
export const SALA = { personas: [[360, 1620, 1], [540, 1630, -1], [730, 1615, -1]], ella: [1560, 1640] };
export function escenaSala(g, t, c, o = {}) {
  const { risa = 0, desvanece = 0, ella = false, mirando = 0 } = o;
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  // la pared oscura y la sala iluminada (una abertura grande)
  g.fillStyle = "#0e0b0a"; g.fillRect(-1200, -600, 3600, 3000);
  const sg = g.createLinearGradient(0, 700, 0, 1660); sg.addColorStop(0, "#5a3a22"); sg.addColorStop(1, "#8a5a32");
  g.fillStyle = sg; g.fillRect(150, 700, 780, 960);
  k.luzCalida(g, 540, 820, 700, 1.1);
  g.fillStyle = "#2a1c12"; g.fillRect(150, 1640, 780, 30);
  // una lámpara colgante
  g.strokeStyle = "#1a120c"; g.lineWidth = 6; g.beginPath(); g.moveTo(540, 700); g.lineTo(540, 790); g.stroke();
  g.fillStyle = "#f6c487"; g.beginPath(); g.moveTo(490, 830); g.lineTo(590, 830); g.lineTo(565, 790); g.lineTo(515, 790); g.closePath(); g.fill();
  k.brillo(g, 540, 835, 260, "255,214,150", 0.8);
  // el marco de la abertura
  g.strokeStyle = "#1a120c"; g.lineWidth = 30; g.strokeRect(150, 700, 780, 960);
  // el suelo oscuro de delante
  const fg = g.createLinearGradient(0, 1660, 0, 2300); fg.addColorStop(0, "#1a120d"); fg.addColorStop(1, "#060403");
  g.fillStyle = fg; g.fillRect(-1200, 1660, 3600, 700);
  // las personas, riendo (la cabeza atrás, a saltos suaves)
  g.save(); g.globalAlpha = 1 - desvanece;
  SALA.personas.forEach(([x, suelo, mira], i) => {
    const b = risa * (0.5 + 0.5 * Math.sin(t * 9 + i * 2));
    const P = k.postura("de pie", null, 0, { cuello: -0.35 * risa - 0.1 * b, torso: -0.05 * b + 0.04 * mirando, brazoA: 0.25 + 0.3 * b * (i === 1 ? 1 : 0), codoA: 0.4 + 1.2 * b * (i === 1 ? 1 : 0) });
    k.persona(g, x, suelo - k.alturaCadera(P) * 0.95, P, { esc: 0.95, mira, t, semilla: 7 + i, ropa: SOMBRA, triste: 0 });
  });
  g.restore();
  // ella, sola en la oscuridad
  if (ella) {
    const P = k.conVida(k.postura("en el suelo"), t, 4);
    const s = k.persona(g, SALA.ella[0], SALA.ella[1] - k.alturaCadera(P) + 10, P, { t, semilla: 4, triste: 1 });
    g.fillStyle = "rgba(4,3,3,0.35)"; g.fillRect(1150, 600, 900, 1300);
    o.ellaEn = s;
  }
  if (o.extra) o.extra(g);
  g.restore();
  return o.ellaEn;
}

// ---------------------------------------------------------------- las palabras afiladas
export const FILOS = ["no sirves", "exagerada", "siempre igual", "es tu culpa", "nadie te quiere", "ya cállate"];
export function palabraFilo(g, texto, x, y, tam, rot, al) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= al;
  g.font = `800 ${tam}px Figtree`; g.textAlign = "center";
  const w = g.measureText(texto).width;
  g.shadowColor = "rgba(201,55,44,0.9)"; g.shadowBlur = tam * 0.5; g.fillStyle = "#ff5a48"; g.fillText(texto, 0, 0);
  g.shadowBlur = 0; g.fillStyle = "#ffd0c8"; g.globalAlpha *= 0.6; g.fillText(texto, 0, 0);
  // el filo: una línea quebrada debajo
  g.globalAlpha = al; g.strokeStyle = "#ff5a48"; g.lineWidth = tam * 0.06; g.beginPath();
  for (let i = 0; i <= 8; i++) { const xx = -w / 2 + (i / 8) * w, yy = tam * 0.22 + (i % 2 ? -1 : 1) * tam * 0.07; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
  g.stroke();
  g.restore();
}

// ---------------------------------------------------------------- la máscara
export function mascara(g, x, y, esc, rot = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc); g.globalAlpha *= al;
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20; g.shadowOffsetY = 8;
  const mg = g.createLinearGradient(-60, -80, 60, 80); mg.addColorStop(0, "#ffffff"); mg.addColorStop(1, "#d9d2c8");
  g.fillStyle = mg; g.beginPath(); g.ellipse(0, 0, 62, 82, 0, 0, Math.PI * 2); g.fill();
  g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "#1a1412"; g.beginPath(); g.ellipse(-22, -14, 12, 7, -0.1, 0, Math.PI * 2); g.ellipse(22, -14, 12, 7, 0.1, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#1a1412"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.arc(0, 18, 26, 0.25, Math.PI - 0.25); g.stroke();
  g.fillStyle = "rgba(255,140,140,0.35)"; g.beginPath(); g.arc(-34, 14, 10, 0, 7); g.arc(34, 14, 10, 0, 7); g.fill();
  g.restore();
}

// ---------------------------------------------------------------- el corazón
const azH = k.azar(55);
const GRIETAS = [[-0.2, 0.15], [0.25, -0.1], [-0.05, 0.4], [0.1, -0.35]].map(([dx, dy], i) => {
  const l = [[dx * 40, dy * 40]]; let x = l[0][0], y = l[0][1], a = i * 1.6 + azH();
  for (let s = 0; s < 7; s++) { a += (azH() - 0.5) * 1.1; x += Math.cos(a) * 18; y += Math.sin(a) * 18; l.push([x, y]); }
  return l;
});
function forma(g, r) {
  g.beginPath(); g.moveTo(0, r * 0.95);
  g.bezierCurveTo(-r * 1.35, r * 0.05, -r * 0.95, -r * 1.05, 0, -r * 0.4);
  g.bezierCurveTo(r * 0.95, -r * 1.05, r * 1.35, r * 0.05, 0, r * 0.95); g.closePath();
}
// El corazón en (x, y) de radio r. grietas, oro, brillo: 0..1. flores: 0..1 (brotan de las grietas).
export function corazon(g, t, x, y, r, { grietas = 1, oro = 0, brillo = 0.5, flores = 0, al = 1 } = {}) {
  g.save(); g.translate(x, y); g.globalAlpha *= al;
  const late = 1 + 0.03 * Math.max(0, Math.sin(t * 5.5)) ** 8;
  g.scale(late, late);
  k.luzCalida(g, 0, 0, r * 3.2, 0.6 * brillo + 0.4 * oro, oro > 0.3 ? "255,200,120" : "230,90,80");
  forma(g, r);
  const hg = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.2); hg.addColorStop(0, "#ff7a6a"); hg.addColorStop(0.6, "#c9372c"); hg.addColorStop(1, "#6e1a14");
  g.fillStyle = hg; g.fill();
  g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.35, r * 0.18, r * 0.1, -0.6, 0, Math.PI * 2); g.fill();
  // las grietas: oscuras, o de oro
  g.save(); forma(g, r); g.clip(); g.lineJoin = "round"; g.lineCap = "round";
  for (const l of GRIETAS) {
    const n = Math.max(2, Math.ceil(l.length * grietas));
    g.beginPath(); l.slice(0, n).forEach(([a, b], j) => { const X = (a / 40) * r, Y = (b / 40) * r; j ? g.lineTo(X, Y) : g.moveTo(X, Y); });
    g.strokeStyle = "rgba(30,6,5,0.9)"; g.lineWidth = r * 0.09; g.stroke();
    if (oro > 0) { g.strokeStyle = `rgba(255,210,120,${oro})`; g.lineWidth = r * 0.1; g.shadowColor = "rgba(255,200,100,0.9)"; g.shadowBlur = r * 0.4 * oro; g.stroke(); g.shadowBlur = 0; }
  }
  g.restore();
  // las flores que brotan
  if (flores > 0) for (let i = 0; i < 9; i++) {
    const a = -Math.PI / 2 + (i - 4) * 0.42, d = r * (1.0 + 0.5 * (i % 3) / 2);
    const u = k.entra(tr(flores, i * 0.07, i * 0.07 + 0.45));
    if (u <= 0) continue;
    const fx = Math.cos(a) * d * (0.6 + 0.4 * u), fy = Math.sin(a) * d * (0.6 + 0.4 * u);
    g.strokeStyle = "#7fbf6a"; g.lineWidth = r * 0.04; g.beginPath(); g.moveTo(Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5); g.lineTo(fx, fy); g.stroke();
    flor(g, fx, fy, r * 0.32 * u, t + i);
  }
  g.restore();
}

// Una flor de luz en (x, y) de tamaño s.
export function flor(g, x, y, s, fase = 0) {
  if (s <= 0.5) return;
  g.save(); g.translate(x, y); g.rotate(fase * 0.2);
  for (let p = 0; p < 5; p++) {
    g.rotate((Math.PI * 2) / 5);
    const pg = g.createLinearGradient(0, 0, 0, -s); pg.addColorStop(0, "#fff2d6"); pg.addColorStop(1, "#f2a65a");
    g.fillStyle = pg; g.beginPath(); g.ellipse(0, -s * 0.55, s * 0.32, s * 0.55, 0, 0, Math.PI * 2); g.fill();
  }
  g.fillStyle = "#ffcf4a"; g.beginPath(); g.arc(0, 0, s * 0.22, 0, Math.PI * 2); g.fill();
  g.restore();
  k.brillo(g, x, y, s * 2.6, "255,214,150", 0.55);
}

// ---------------------------------------------------------------- la piedra y el saco
export function piedra(g, x, y, r, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot);
  const pg = g.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r * 1.1); pg.addColorStop(0, "#4a4446"); pg.addColorStop(1, "#141214");
  g.fillStyle = pg; g.beginPath();
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, rr = r * (0.82 + 0.18 * Math.sin(i * 2.7)); i ? g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.85) : g.moveTo(Math.cos(a) * rr, Math.sin(a) * rr * 0.85); }
  g.closePath(); g.fill();
  g.strokeStyle = "rgba(242,166,90,0.25)"; g.lineWidth = 3; g.stroke();
  g.restore();
}
export function saco(g, x, y, esc, rot = 0) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc);
  const sg = g.createLinearGradient(-90, 0, 90, 0); sg.addColorStop(0, "#2a2220"); sg.addColorStop(1, "#4a3a30");
  g.fillStyle = sg; g.beginPath(); g.moveTo(-70, -110); g.quadraticCurveTo(-120, 40, -80, 120); g.quadraticCurveTo(0, 150, 80, 120); g.quadraticCurveTo(120, 40, 70, -110); g.quadraticCurveTo(0, -140, -70, -110); g.fill();
  g.strokeStyle = "#1a1412"; g.lineWidth = 8; g.beginPath(); g.moveTo(-50, -100); g.quadraticCurveTo(0, -85, 50, -100); g.stroke();
  // las piedras que asoman
  for (const [px, py, r] of [[-30, -110, 26], [18, -118, 22], [44, -104, 18]]) piedra(g, px, py, r);
  g.restore();
}

// ---------------------------------------------------------------- el campo al amanecer
const azC = k.azar(21);
export const CAMPO = Array.from({ length: 140 }, () => ({ x: -900 + azC() * 2900, y: 1520 + Math.pow(azC(), 1.6) * 600, s: 14 + azC() * 22, d: azC() }));
export function campo(g, t, alba, florece) {
  const hy = 1460;
  const cg = g.createLinearGradient(0, -400, 0, hy);
  cg.addColorStop(0, k.mezColor("#07080d", "#1d1830", alba)); cg.addColorStop(0.7, k.mezColor("#120f16", "#7a3f3a", alba)); cg.addColorStop(1, k.mezColor("#21170F", "#f2a65a", alba));
  g.fillStyle = cg; g.fillRect(-1500, -600, 4200, hy + 600);
  if (alba > 0) { k.brillo(g, 540, hy, 1300 * alba, "255,190,120", 0.9 * alba); k.luzCalida(g, 540, hy, 1400, 0.7 * alba, "255,170,110"); }
  const tg = g.createLinearGradient(0, hy, 0, 2300); tg.addColorStop(0, k.mezColor("#141a14", "#3a3020", alba)); tg.addColorStop(1, "#070806");
  g.fillStyle = tg; g.fillRect(-1500, hy, 4200, 1000);
  // la hierba y las flores que se abren desde el centro
  for (const f of CAMPO) {
    const d = Math.hypot(f.x - 540, (f.y - 1560) * 2) / 1400, u = k.entra(tr(florece, d * 0.7, d * 0.7 + 0.3));
    g.strokeStyle = "#2a3a24"; g.lineWidth = 3; g.beginPath(); g.moveTo(f.x, f.y + 20); g.quadraticCurveTo(f.x + 6, f.y, f.x, f.y - f.s * u * 0.8); g.stroke();
    if (u > 0) flor(g, f.x, f.y - f.s * u * 0.8, f.s * u * (0.7 + 0.5 * f.d), t * 0.5 + f.d * 6);
  }
}

// ---------------------------------------------------------------- su pecho por dentro (de cerca)
// Su silueta translúcida y, dentro, el corazón. o: { grietas, oro, brillo, flores, mano (0..1 la mano de luz), z }
export function escenaPecho(g, t, o = {}) {
  const { grietas = 1, oro = 0, brillo = 0.5, flores = 0, mano = 0, z = 1 } = o;
  const bg = g.createRadialGradient(540, 1080, 0, 540, 1080, 1300); bg.addColorStop(0, "#2a1614"); bg.addColorStop(1, "#080505");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 1080); g.scale(z, z); g.translate(-540, -1080);
  // la silueta: hombros, cuello y cabeza, en rojo oscuro translúcido, con el borde de luz
  g.save(); g.globalAlpha = 0.55;
  const cg = g.createLinearGradient(0, 600, 0, 1900); cg.addColorStop(0, "#5a1a16"); cg.addColorStop(1, "#2a0c0a");
  g.fillStyle = cg; k.redondo(g, 180, 760, 720, 1400, 260); g.fill();
  g.fillStyle = "#3a2018"; k.redondo(g, 470, 560, 140, 240, 60); g.fill();
  g.beginPath(); g.arc(540, 420, 170, 0, Math.PI * 2); g.fill();
  g.restore();
  g.strokeStyle = `rgba(242,166,90,${0.35 + 0.3 * oro})`; g.lineWidth = 5; k.redondo(g, 180, 760, 720, 1400, 260); g.stroke();
  if (mano > 0) m.manoLuz(g, 560, 1180, 1.9, -0.05, mano);
  corazon(g, t, 540, 1080, 170, { grietas, oro, brillo, flores });
  g.restore();
}
