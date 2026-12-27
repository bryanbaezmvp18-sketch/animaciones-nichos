// Lo que comparten los planos: el cuarto (pared, ventana con el cielo de noche, cama, reloj), la persona arrodillada
// en la ventana con las manos juntas en el alféizar, la vela, las palabras de la oración y la mano de luz.
// Estilo Cine Nocturno: noche cálida, luz ámbar en charcos, maqueta sencilla.
import * as k from "#kit";

const { CINE, suave: su, tramo: tr, mez: mz } = k;
export const ROJO = CINE.rojo, PIEL = "#b9805a", PIEL2 = "#7a4a30", PELO = "#1c1512", PANTALON = "#2a3240";

// ---------------------------------------------------------------- piezas
export function miembro(g, a, b, w, color, claro, lx = 1, ly = -1, al = 1) {
  g.save(); g.lineCap = "round"; g.globalAlpha *= al;
  g.strokeStyle = color; g.lineWidth = w;
  g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
  g.strokeStyle = claro; g.lineWidth = w * 0.42; g.globalAlpha *= 0.55;
  const o = w * 0.22;
  g.beginPath(); g.moveTo(a[0] + lx * o, a[1] + ly * o); g.lineTo(b[0] + lx * o, b[1] + ly * o); g.stroke();
  g.restore();
}

// Una cabeza de perfil mirando a la derecha; alza: 0 mira al frente, 1 mira arriba.
export function cabeza(g, x, y, r, alza = 0, lx = 1, ly = -0.6) {
  g.save(); g.translate(x, y); g.rotate(-0.45 * alza);
  const gr = g.createRadialGradient(lx * r * 0.45, ly * r * 0.45, r * 0.1, 0, 0, r * 1.1);
  gr.addColorStop(0, "#e0a77c"); gr.addColorStop(0.55, PIEL); gr.addColorStop(1, PIEL2);
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
  g.fillStyle = PIEL; g.beginPath(); g.ellipse(r * 0.98, r * 0.1, r * 0.16, r * 0.13, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = PELO;
  g.beginPath(); g.arc(0, 0, r * 1.05, Math.PI * 0.72, Math.PI * 1.78); g.closePath(); g.fill();
  g.beginPath(); g.ellipse(-r * 0.3, -r * 0.3, r * 0.78, r * 0.7, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = PIEL2; g.beginPath(); g.ellipse(-r * 0.05, r * 0.12, r * 0.14, r * 0.2, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#2a1a12"; g.beginPath(); g.ellipse(r * 0.6, r * 0.02, r * 0.07, r * 0.1, 0, 0, Math.PI * 2); g.fill();
  g.restore();
}

// Las manos juntas, de perfil (dedos hacia arriba), en (x, y). tiembla: desplazamiento.
export function manosJuntas(g, x, y, esc = 1) {
  g.save(); g.translate(x, y); g.scale(esc, esc);
  const gr = g.createLinearGradient(-30, 0, 30, 0); gr.addColorStop(0, PIEL2); gr.addColorStop(0.6, PIEL); gr.addColorStop(1, "#d99a6e");
  g.fillStyle = gr;
  g.beginPath(); g.moveTo(-26, 30); g.quadraticCurveTo(-30, -40, -6, -78); g.quadraticCurveTo(6, -86, 14, -70); g.quadraticCurveTo(30, -30, 26, 30); g.closePath(); g.fill();
  g.strokeStyle = "rgba(90,50,30,0.6)"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(2, -76); g.lineTo(0, 28); g.stroke();
  g.fillStyle = "#d99a6e"; g.beginPath(); g.ellipse(22, -6, 9, 22, -0.2, 0, Math.PI * 2); g.fill();
  g.restore();
}

// La persona arrodillada mirando a la derecha. Rodilla en (x, y). Devuelve cabeza, ojo, manos.
export function arrodillada(g, x, y, esc = 1, { alza = 0, tiembla = 0, inclina = 0, luz = [1, -0.6] } = {}) {
  const P = (px, py) => [x + px * esc, y + py * esc];
  const [lx, ly] = luz;
  const H = P(-10, -210), S = P(46 - 30 * inclina, -470 + 20 * inclina), C = [S[0] + 30 * esc, S[1] - 96 * esc];
  const M = P(186 + tiembla, -420 + tiembla * 0.6), E = P(150, -330);
  g.save();
  g.fillStyle = "rgba(0,0,0,0.4)"; g.beginPath(); g.ellipse(x - 90 * esc, y + 12 * esc, 170 * esc, 18 * esc, 0, 0, Math.PI * 2); g.fill();
  // las piernas: muslo vertical y espinilla en el suelo
  miembro(g, P(-30, -200), P(-20, -10), 64 * esc, "#1c222d", "#3a4558", lx, ly);
  miembro(g, P(-20, -6), P(-210, -6), 50 * esc, "#1c222d", "#3a4558", lx, ly);
  miembro(g, H, P(4, -10), 72 * esc, PANTALON, "#55627a", lx, ly);
  miembro(g, P(4, -8), P(-196, -8), 58 * esc, PANTALON, "#55627a", lx, ly);
  g.fillStyle = "#e9e1d8"; k.redondo(g, x - 250 * esc, y - 34 * esc, 60 * esc, 40 * esc, 12 * esc); g.fill();
  // el brazo de atrás, el torso, el cuello
  miembro(g, [S[0] - 8 * esc, S[1] + 14 * esc], [E[0] - 16 * esc, E[1] - 8 * esc], 46 * esc, "#7a221b", "#b2453a", lx, ly);
  miembro(g, H, [S[0], S[1] + 22 * esc], 128 * esc, ROJO, "#ef6a55", lx, ly);
  miembro(g, [S[0] + 6 * esc, S[1]], [C[0] - 10 * esc, C[1] + 34 * esc], 40 * esc, PIEL2, PIEL, lx, ly);
  // el brazo de delante, hasta las manos
  miembro(g, S, E, 50 * esc, ROJO, "#ef6a55", lx, ly);
  miembro(g, E, [M[0] - 10 * esc, M[1] + 40 * esc], 42 * esc, ROJO, "#ef6a55", lx, ly);
  manosJuntas(g, M[0], M[1], esc);
  cabeza(g, C[0], C[1], 60 * esc, alza, lx, ly);
  g.restore();
  return { cabeza: C, r: 60 * esc, ojo: [C[0] + 36 * esc, C[1] + 2 * esc], manos: M };
}

// La vela: base en (x, y). largo: 0..1 lo que queda; llama: 0..1.
export function vela(g, t, x, y, esc = 1, largo = 1, llama = 1) {
  const h = (40 + 140 * largo) * esc, w = 44 * esc;
  g.save();
  g.fillStyle = "#3a2e26"; g.beginPath(); g.ellipse(x, y, w * 1.2, 10 * esc, 0, 0, Math.PI * 2); g.fill();
  const cg = g.createLinearGradient(x - w / 2, 0, x + w / 2, 0); cg.addColorStop(0, "#cdb79c"); cg.addColorStop(0.5, "#f4e8d6"); cg.addColorStop(1, "#b59d82");
  g.fillStyle = cg; g.fillRect(x - w / 2, y - h, w, h);
  g.fillStyle = "#fff4e2"; g.beginPath(); g.ellipse(x, y - h, w / 2, 7 * esc, 0, 0, Math.PI * 2); g.fill();
  // una gota de cera
  g.fillStyle = "#efe1cc"; k.redondo(g, x + w * 0.2, y - h, 9 * esc, 40 * esc * (0.5 + largo * 0.5), 4 * esc); g.fill();
  g.strokeStyle = "#2a1d16"; g.lineWidth = 3 * esc; g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + 1 * esc, y - h - 14 * esc); g.stroke();
  if (llama > 0.01) {
    const fy = y - h - 14 * esc, l = (46 + 6 * Math.sin(t * 13) + 4 * Math.sin(t * 7.3)) * esc * llama, b = Math.sin(t * 5) * 3 * esc;
    k.luzCalida(g, x, fy - l * 0.4, 520 * esc * (0.4 + 0.6 * llama), llama);
    g.globalCompositeOperation = "lighter";
    const fg = g.createRadialGradient(x, fy - l * 0.3, 0, x, fy - l * 0.3, l * 0.8);
    fg.addColorStop(0, `rgba(255,245,210,${llama})`); fg.addColorStop(0.5, `rgba(255,180,80,${0.8 * llama})`); fg.addColorStop(1, "rgba(255,120,40,0)");
    g.fillStyle = fg; g.beginPath(); g.moveTo(x - 12 * esc * llama, fy); g.quadraticCurveTo(x - 14 * esc * llama, fy - l * 0.5, x + b, fy - l); g.quadraticCurveTo(x + 14 * esc * llama, fy - l * 0.5, x + 12 * esc * llama, fy); g.closePath(); g.fill();
    k.brillo(g, x, fy - l * 0.35, 120 * esc * llama, "255,200,120", 0.6 * llama);
  }
  g.restore();
}

// El humo de una vela apagada en t0, desde (x, y).
export function humo(g, t, t0, x, y, esc = 1) {
  const a = t - t0;
  if (a <= 0 || a > 4) return;
  g.save(); g.lineCap = "round";
  for (let i = 0; i < 3; i++) {
    g.strokeStyle = `rgba(200,190,180,${0.35 * (1 - a / 4) * (1 - i * 0.25)})`; g.lineWidth = (6 - i * 1.5) * esc;
    g.beginPath();
    for (let s = 0; s <= 30; s++) { const yy = y - s * 14 * esc * Math.min(1, a * 1.2), xx = x + Math.sin(s * 0.35 + t * 2 + i) * s * 1.2 * esc; s ? g.lineTo(xx, yy) : g.moveTo(xx, yy); }
    g.stroke();
  }
  g.restore();
}

// Una mano de luz abierta (palma hacia abajo), en (x, y), girada ang.
export function manoLuz(g, x, y, esc, ang = 0, al = 1) {
  if (al <= 0.003) return;
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(esc, esc);
  g.globalCompositeOperation = "lighter";
  const forma = () => {
    g.beginPath(); k.redondo(g, -90, -60, 180, 170, 70); g.fill();
    [[-75, -40], [-30, -55], [15, -55], [60, -45]].forEach(([fx, fy], i) => { g.beginPath(); k.redondo(g, fx - 2, fy - [130, 175, 170, 120][i], 38, [150, 195, 190, 140][i], 19); g.fill(); });
    g.beginPath(); g.save(); g.translate(80, 40); g.rotate(0.7); k.redondo(g, -18, -110, 38, 120, 19); g.fill(); g.restore();
  };
  for (const [s, a] of [[1.3, 0.05], [1.12, 0.08], [1, 0.16]]) { g.save(); g.scale(s, s); g.fillStyle = `rgba(255,214,150,${a * al})`; forma(); g.restore(); }
  g.fillStyle = `rgba(255,240,210,${0.06 * al})`; forma();
  g.globalCompositeOperation = "source-over"; g.strokeStyle = `rgba(255,226,170,${0.55 * al})`; g.lineWidth = 5; g.beginPath(); k.redondo(g, -90, -60, 180, 170, 70); g.stroke();
  g.restore();
  k.brillo(g, x, y - 80 * esc, 300 * esc, "255,214,150", 0.22 * al);
}

// Las palabras de la oración: una palabra de luz en (x, y).
export function palabraLuz(g, texto, x, y, tam, al) {
  if (al <= 0.003) return;
  g.save(); g.globalAlpha *= al; g.font = `800 ${tam}px Figtree`; g.textAlign = "center";
  g.shadowColor = "rgba(255,180,90,0.9)"; g.shadowBlur = tam * 0.6; g.fillStyle = "#ffe3b0"; g.fillText(texto, x, y);
  g.shadowBlur = 0; g.fillStyle = "#fff6e6"; g.fillText(texto, x, y);
  g.restore();
}
export const ORACION = ["Dios, por favor", "ayúdame", "escúchame", "te lo pido", "no puedo solo", "dame una señal", "¿estás ahí?"];

// ---------------------------------------------------------------- el cuarto (coordenadas del cuarto: 1080 × 1920)
// La ventana a la derecha (x 600..1000, alféizar en y 1180); la persona arrodillada con la rodilla en (380, 1640).
export const RODILLA = [380, 1640], VELA = [700, 1180], RELOJ = [240, 760];
const azC = k.azar(19);
const ESTRELLAS = Array.from({ length: 70 }, () => ({ x: 620 + azC() * 360, y: 620 + azC() * 540, s: 1 + azC() * 2.2, f: azC() * 6 }));
export function cuarto(g, t, { reloj = 0, techo = true } = {}) {
  const pg = g.createLinearGradient(0, 300, 0, 1650); pg.addColorStop(0, "#120e0d"); pg.addColorStop(1, "#211812");
  g.fillStyle = pg; g.fillRect(-500, 240, 2080, 1420);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45; g.drawImage(k.manchas, -500, 240, 2080, 1420); g.restore();
  // el suelo
  const sg = g.createLinearGradient(0, 1650, 0, 2300); sg.addColorStop(0, "#2a1d14"); sg.addColorStop(1, "#0e0906");
  g.fillStyle = sg; g.fillRect(-500, 1650, 2080, 700);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 3;
  for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(540 + i * 90, 1650); g.lineTo(540 + i * 200, 2300); g.stroke(); }
  g.fillStyle = "#1a120d"; g.fillRect(-500, 1640, 2080, 14);
  // el techo, en corte: una viga oscura
  if (techo) { g.fillStyle = "#0d0a09"; g.fillRect(-500, 200, 2080, 60); g.fillStyle = "#2a201a"; g.fillRect(-500, 256, 2080, 8); }
  // la ventana: cielo de noche vacío
  const vg = g.createLinearGradient(0, 600, 0, 1180); vg.addColorStop(0, "#070a14"); vg.addColorStop(1, "#121a2a");
  g.fillStyle = vg; g.fillRect(600, 600, 400, 580);
  for (const e of ESTRELLAS) { g.fillStyle = `rgba(230,235,255,${0.25 + 0.25 * Math.sin(t * 1.5 + e.f)})`; g.fillRect(e.x, e.y, e.s, e.s); }
  g.strokeStyle = "#2a211b"; g.lineWidth = 22; g.strokeRect(600, 600, 400, 580);
  g.lineWidth = 12; g.beginPath(); g.moveTo(800, 600); g.lineTo(800, 1180); g.stroke();
  // el alféizar
  g.fillStyle = "#4a3526"; g.fillRect(580, 1176, 440, 26); g.fillStyle = "#2a1e16"; g.fillRect(590, 1202, 420, 12);
  // la cama, al fondo a la izquierda
  g.fillStyle = "#2a1e17"; k.redondo(g, -300, 1260, 50, 390, 14); g.fill();
  const cg = g.createLinearGradient(0, 1400, 0, 1560); cg.addColorStop(0, "#c9bfb4"); cg.addColorStop(1, "#7d746c");
  g.fillStyle = cg; k.redondo(g, -260, 1400, 420, 120, 20); g.fill();
  const mg = g.createLinearGradient(-260, 0, 160, 0); mg.addColorStop(0, "#1f4a47"); mg.addColorStop(1, "#2F6F6A");
  g.fillStyle = mg; g.beginPath(); g.moveTo(-200, 1410); g.quadraticCurveTo(0, 1395, 170, 1415); g.lineTo(175, 1540); g.quadraticCurveTo(0, 1555, -200, 1540); g.closePath(); g.fill();
  // el reloj
  const [rx, ry] = RELOJ;
  g.fillStyle = "#3a2c22"; g.beginPath(); g.arc(rx, ry, 92, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#e9e1d6"; g.beginPath(); g.arc(rx, ry, 80, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#3a2c22"; g.lineWidth = 4;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; g.beginPath(); g.moveTo(rx + Math.cos(a) * 66, ry + Math.sin(a) * 66); g.lineTo(rx + Math.cos(a) * 74, ry + Math.sin(a) * 74); g.stroke(); }
  const hm = 11.75 + reloj; // horas
  const ah = (hm / 12) * Math.PI * 2 - Math.PI / 2, am = ((hm % 1) * Math.PI * 2) - Math.PI / 2;
  g.lineCap = "round"; g.lineWidth = 7; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + Math.cos(ah) * 40, ry + Math.sin(ah) * 40); g.stroke();
  g.lineWidth = 4.5; g.beginPath(); g.moveTo(rx, ry); g.lineTo(rx + Math.cos(am) * 62, ry + Math.sin(am) * 62); g.stroke();
  g.fillStyle = CINE.rojo; g.beginPath(); g.arc(rx, ry, 6, 0, 7); g.fill();
}

// El acabado de cine de cada plano: el aire (motas y bokeh, con paralaje), el resplandor, la viñeta y el grano.
// dx, dy: cuánto se ha movido la cámara en pantalla (para el paralaje).
export function acabado(g, t, { dx = 0, dy = 0, aire = 1, bokeh = 0.8, bloom = 0.35, vineta = 0.64, semilla = 1, velo = 0 } = {}) {
  k.atmosfera(g, t, dx, dy, { al: aire, bokeh, semilla });
  k.bloom(g, bloom);
  if (velo > 0) {
    const gr = g.createLinearGradient(0, 200, 0, 620);
    gr.addColorStop(0, "rgba(8,6,6,0)"); gr.addColorStop(0.3, `rgba(8,6,6,${0.55 * velo})`); gr.addColorStop(0.7, `rgba(8,6,6,${0.55 * velo})`); gr.addColorStop(1, "rgba(8,6,6,0)");
    g.fillStyle = gr; g.fillRect(0, 200, 1080, 420);
  }
  k.vineta(g, vineta); k.grano(g, t, 0.07);
}
// Una cámara { x, y, z } con golpe de zoom (s alrededor del centro de la pantalla).
export const conGolpe = (c, s) => ({ ...c, z: c.z * s });
// El desenfoque de movimiento de una cámara (t) => { x, y, z }: más cuanto más deprisa se mueve en pantalla.
export function desenfoqueDe(cam) {
  return (t) => {
    const a = cam(t - 1 / 60), b = cam(t);
    const vel = Math.hypot((b.x - a.x) * b.z, (b.y - a.y) * b.z) + Math.abs(Math.log(b.z / a.z)) * 1400;
    return Math.max(0, Math.min(1, (vel - 6) / 34));
  };
}
