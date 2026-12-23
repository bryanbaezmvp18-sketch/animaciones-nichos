// Las piezas y los sitios de este vídeo: la puerta (con su luz detrás), el pasillo, el pasillo de puertas, la carta
// con su sello, la caja dorada, el abismo detrás de la puerta y el camino al amanecer.
import * as k from "#kit";
import * as m from "./mundo.js";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
export const SUELO = 1650;
export const SOMBRA = { ...k.ROPA, chaqueta: "#2a2326", chaqueta2: "#1b1618", claro: "#4a3d40", pantalon: "#1d1a1f", pantalon2: "#141216", piel: "#6e5446", piel2: "#4a372d", pelo: "#120e0d", zapato: "#3a332e" };

// ---------------------------------------------------------------- la puerta
// De frente; (x, y): el centro de abajo. abre: 0 cerrada, 1 abierta del todo (gira hacia dentro, bisagra a la
// izquierda). luz: lo que brilla detrás (0..1). trasera: vista desde el otro lado (más oscura).
export function puerta(g, x, y, w, h, { abre = 0, luz = 1, trasera = false, t = 0 } = {}) {
  const x0 = x - w / 2, y0 = y - h;
  // el hueco: luz cálida detrás
  const lg = g.createLinearGradient(0, y0, 0, y);
  lg.addColorStop(0, k.mezColor("#1a1410", "#ffd9a0", luz)); lg.addColorStop(1, k.mezColor("#120d0a", "#f2a65a", luz));
  g.fillStyle = lg; g.fillRect(x0, y0, w, h);
  // la hoja: se estrecha al abrirse (perspectiva sencilla)
  const ang = abre * Math.PI * 0.42, pw = w * Math.cos(ang), sesgo = h * 0.06 * Math.sin(ang);
  if (pw > 2) {
    const dg = g.createLinearGradient(x0, 0, x0 + pw, 0);
    const base = trasera ? ["#2a1c14", "#3a281c"] : ["#5a3a22", "#7a5232"];
    dg.addColorStop(0, base[0]); dg.addColorStop(1, k.mezColor(base[1], "#2a1c14", abre));
    g.fillStyle = dg;
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + pw, y0 + sesgo); g.lineTo(x0 + pw, y - sesgo); g.lineTo(x0, y); g.closePath(); g.fill();
    // los cuarterones
    g.strokeStyle = "rgba(20,12,8,0.6)"; g.lineWidth = 6;
    const px = (u) => x0 + pw * u, py = (u, v) => mz(y0 + sesgo * u, y - sesgo * u, v);
    for (const [v0, v1] of [[0.08, 0.45], [0.55, 0.92]]) { g.beginPath(); g.moveTo(px(0.15), py(0.15, v0)); g.lineTo(px(0.85), py(0.85, v0)); g.lineTo(px(0.85), py(0.85, v1)); g.lineTo(px(0.15), py(0.15, v1)); g.closePath(); g.stroke(); }
    // el pomo
    if (!trasera) { g.fillStyle = "#d9a55a"; g.beginPath(); g.arc(px(0.86), py(0.86, 0.52), Math.max(3, 14 * pw / w), 0, Math.PI * 2); g.fill(); }
    // la textura
    g.save(); g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + pw, y0 + sesgo); g.lineTo(x0 + pw, y - sesgo); g.lineTo(x0, y); g.closePath(); g.clip();
    g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.35; g.drawImage(k.red, x0, y0, w, h); g.restore();
  }
  // la luz que se cuela: por debajo, por los lados y por el hueco
  if (luz > 0.01) {
    g.save(); g.globalCompositeOperation = "lighter";
    g.fillStyle = `rgba(255,214,150,${0.9 * luz})`; g.fillRect(x0 + 8, y - 6, w - 16, 6);
    k.luzCalida(g, x, y + 30, w * 1.2, 0.7 * luz);
    if (abre > 0.02) k.luzCalida(g, x0 + pw + (w - pw) / 2, y - h / 2, h * 0.9, luz * Math.min(1, abre * 3));
    g.restore();
  }
  // el marco
  g.strokeStyle = trasera ? "#120c08" : "#2a1c12"; g.lineWidth = 26; g.strokeRect(x0 - 13, y0 - 13, w + 26, h + 13);
}

// ---------------------------------------------------------------- el pasillo con la puerta
export const PUERTA = { x: 540, w: 430, h: 860 };
// c: { x, y, z }. o: { abre, luz, gente: [{ P, x, mira, ropa, triste, al }], extra(g, ss) }
export function escenaPasillo(g, t, c, o = {}) {
  const { abre = 0, luz = 1 } = o;
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const pg = g.createLinearGradient(0, 300, 0, SUELO); pg.addColorStop(0, "#0e0b0a"); pg.addColorStop(1, "#1e1611");
  g.fillStyle = pg; g.fillRect(-1500, -800, 4000, SUELO + 800);
  g.save(); g.globalCompositeOperation = "multiply"; g.globalAlpha = 0.45; g.drawImage(k.manchas, -1500, -800, 4000, SUELO + 800); g.restore();
  const sg = g.createLinearGradient(0, SUELO, 0, 2400); sg.addColorStop(0, "#2a1d14"); sg.addColorStop(1, "#0a0705");
  g.fillStyle = sg; g.fillRect(-1500, SUELO, 4000, 800);
  g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 3;
  for (let i = -10; i < 18; i++) { g.beginPath(); g.moveTo(540 + i * 90, SUELO); g.lineTo(540 + i * 220, 2400); g.stroke(); }
  for (const d of o.puertas || [{ x: PUERTA.x, abre, luz }]) puerta(g, d.x, SUELO, d.w || PUERTA.w, d.h || PUERTA.h, { abre: d.abre, luz: d.luz, t });
  if (o.antes) o.antes(g);
  const ss = (o.gente || []).map((p) => {
    g.save(); g.globalAlpha = p.al ?? 1;
    const P = p.vida === false ? p.P : k.conVida(p.P, t, p.semilla ?? 3);
    const s = k.persona(g, p.x, p.y ?? SUELO - k.alturaCadera(P), P, { t, semilla: p.semilla ?? 3, mira: p.mira ?? 1, triste: p.triste ?? 0.8, ropa: p.ropa || k.ROPA });
    g.restore();
    return s;
  });
  if (o.extra) o.extra(g, ss);
  g.restore();
  return ss;
}

// ---------------------------------------------------------------- el pasillo de puertas
// Puertas a los dos lados, hasta el fondo; cada una se cierra en su momento (cierres[i] en segundos).
export function pasilloDePuertas(g, t, cierres, avance = 0) {
  const bg = g.createLinearGradient(0, 0, 0, 1920); bg.addColorStop(0, "#0c0908"); bg.addColorStop(1, "#1a120d");
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  k.luzCalida(g, 540, 900, 500, 0.35);
  // el suelo y el techo en perspectiva
  g.fillStyle = "#140e0a"; g.beginPath(); g.moveTo(0, 1920); g.lineTo(1080, 1920); g.lineTo(600, 1020); g.lineTo(480, 1020); g.closePath(); g.fill();
  const n = cierres.length;
  for (let i = n - 1; i >= 0; i--) {
    const d = i / 2 + 0.6 - avance * 0.6, s = 1 / (1 + d * 0.9);
    if (d < 0.05) continue;
    const lado = i % 2 ? 1 : -1, x = 540 + lado * 470 * s, yb = 1020 + 900 * s;
    const ab = 0.55 * (1 - su(tr(t, cierres[i] - 0.15, cierres[i] + 0.05)));
    g.save(); g.globalAlpha = Math.min(1, s * 2.2);
    puerta(g, x, yb, 280 * s, 600 * s, { abre: ab, luz: 0.3 + ab * 1.2, t });
    g.restore();
  }
}

// ---------------------------------------------------------------- la carta con su sello
// sello: 0..1 cae el sello; oro: 0..1 el sello pasa a ser de oro y cambia su texto.
export function carta(g, t, x, y, esc, { sello = 1, oro = 0, rot = -0.04 } = {}) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(esc, esc);
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 40; g.shadowOffsetY = 18;
  const pg = g.createLinearGradient(-260, -340, 260, 340); pg.addColorStop(0, "#f4ede2"); pg.addColorStop(1, "#d8ccb9");
  g.fillStyle = pg; g.fillRect(-260, -340, 520, 680);
  g.shadowColor = "rgba(0,0,0,0)";
  g.fillStyle = "#3a2e26"; g.font = "800 30px Figtree"; g.fillText("Estimado/a:", -210, -260);
  g.fillStyle = "rgba(58,46,38,0.45)";
  const az = k.azar(3);
  for (let i = 0; i < 11; i++) g.fillRect(-210, -210 + i * 42, 420 * (0.55 + 0.45 * az()), 10);
  if (sello > 0) {
    const s = mz(2.2, 1, k.entra(sello)), a = Math.min(1, sello * 3);
    const cambia = oro > 0.5, flip = Math.abs(Math.cos(Math.PI * oro));
    const col = cambia ? "255,200,90" : "201,40,30", texto = cambia ? "BENDICIÓN" : "RECHAZADO";
    g.save(); g.translate(0, 120); g.rotate(-0.18); g.scale(s, s * flip); g.globalAlpha = a;
    g.font = "900 64px Figtree"; g.textAlign = "center"; const w = g.measureText(texto).width + 60;
    if (cambia) { g.shadowColor = "rgba(255,200,90,0.9)"; g.shadowBlur = 30; }
    g.strokeStyle = `rgb(${col})`; g.lineWidth = 9; k.redondo(g, -w / 2, -60, w, 100, 14); g.stroke();
    g.fillStyle = `rgb(${col})`; g.fillText(texto, 0, 22);
    g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- la caja dorada
// brillo 0..1; deshace 0..1: se apaga y se deshace en polvo negro que cae.
export function caja(g, t, x, y, s, { brillo = 1, deshace = 0 } = {}) {
  const al = 1 - su(tr(deshace, 0.3, 0.8));
  if (brillo > 0 && deshace < 0.5) { k.luzCalida(g, x, y - s * 0.4, s * 4, 0.9 * brillo * (1 - deshace * 2)); k.brillo(g, x, y - s * 0.5, s * 2.5, "255,214,150", 0.6 * brillo * (1 - deshace * 2)); }
  if (al > 0.01) {
    g.save(); g.globalAlpha = al; g.translate(x, y);
    const oro = (u) => k.mezColor(u ? "#ffd36a" : "#c58a2a", "#2a2420", su(deshace * 1.6));
    const cg = g.createLinearGradient(-s, 0, s, 0); cg.addColorStop(0, oro(0)); cg.addColorStop(0.5, oro(1)); cg.addColorStop(1, oro(0));
    g.fillStyle = cg; g.fillRect(-s, -s * 1.4, s * 2, s * 1.4);
    g.fillStyle = oro(1); g.fillRect(-s * 1.08, -s * 1.6, s * 2.16, s * 0.3);
    g.fillStyle = k.mezColor("#c9372c", "#2a2420", su(deshace * 1.6)); g.fillRect(-s * 0.12, -s * 1.6, s * 0.24, s * 1.6);
    g.beginPath(); g.ellipse(-s * 0.3, -s * 1.75, s * 0.3, s * 0.16, -0.4, 0, Math.PI * 2); g.ellipse(s * 0.3, -s * 1.75, s * 0.3, s * 0.16, 0.4, 0, Math.PI * 2); g.fill();
    g.restore();
  }
  if (deshace > 0.2) {
    const az = k.azar(77), u = deshace;
    for (let i = 0; i < 120; i++) {
      const px = x + (az() - 0.5) * s * 2, py = y - az() * s * 1.6, cae = (u - 0.2) * (u - 0.2) * 900 * (0.5 + az());
      g.fillStyle = `rgba(30,24,22,${1 - su(tr(u, 0.7, 1))})`; g.fillRect(px + (az() - 0.5) * 60 * u, py + cae, 4 + az() * 5, 4 + az() * 5);
    }
  }
}

// ---------------------------------------------------------------- detrás de la puerta: el abismo
const azA = k.azar(12);
const ROCAS = Array.from({ length: 14 }, () => ({ x: 560 + azA() * 500, t0: azA() * 3, v: 500 + azA() * 400, r: 8 + azA() * 20 }));
export function abismo(g, t, c, proteccion = 0) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const ag = g.createLinearGradient(0, 400, 0, 2400); ag.addColorStop(0, "#0b0d14"); ag.addColorStop(1, "#020203");
  g.fillStyle = ag; g.fillRect(-1500, -800, 4000, 3400);
  // niebla del fondo
  for (let i = 0; i < 6; i++) { const ny = 1800 + i * 90 + Math.sin(t * 0.5 + i) * 20; const ng = g.createLinearGradient(0, ny - 120, 0, ny + 120); ng.addColorStop(0, "rgba(60,64,80,0)"); ng.addColorStop(0.5, "rgba(60,64,80,0.18)"); ng.addColorStop(1, "rgba(60,64,80,0)"); g.fillStyle = ng; g.fillRect(-1500, ny - 120, 4000, 240); }
  // el suelo, que se acaba roto
  g.fillStyle = "#2a1d14"; g.beginPath(); g.moveTo(-1500, SUELO); g.lineTo(480, SUELO);
  const az = k.azar(5); for (let i = 0; i <= 8; i++) g.lineTo(480 + az() * 60 - 30, SUELO + i * 40);
  g.lineTo(380, SUELO + 420); g.lineTo(-1500, SUELO + 420); g.closePath(); g.fill();
  // rocas que caen del borde
  for (const r of ROCAS) { const a = ((t + r.t0) % 3) / 3; const yy = SUELO + 20 + a * a * 900; g.fillStyle = `rgba(42,29,20,${1 - a})`; g.beginPath(); g.arc(r.x - 60 + a * 30, yy, r.r, 0, Math.PI * 2); g.fill(); }
  // la puerta, vista desde atrás, y la luz que la protege del otro lado
  puerta(g, 40, SUELO, PUERTA.w, PUERTA.h, { abre: 0, luz: 0.2, trasera: true, t });
  if (proteccion > 0) {
    k.luzCalida(g, 40, SUELO - PUERTA.h / 2, 900, 0.9 * proteccion);
    g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(255,214,150,${0.6 * proteccion})`; g.lineWidth = 10;
    g.beginPath(); g.arc(40, SUELO, PUERTA.h * 0.75, Math.PI, 2 * Math.PI); g.stroke(); g.restore();
  }
  g.restore();
}

// ---------------------------------------------------------------- el camino al amanecer
export const yCamino = (x) => { const u = Math.max(0, Math.min(1, (x + 2500) / 4900)); return (1 - u) ** 2 * 1710 + 2 * u * (1 - u) * 1580 + u * u * 1315; };
export function camino(g, t, c, alba = 1, extra = null) {
  g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920);
  g.save(); g.translate(540, 960); g.scale(c.z, c.z); g.translate(-c.x, -c.y);
  const hy = 1300;
  const cg = g.createLinearGradient(0, -400, 0, hy); cg.addColorStop(0, k.mezColor("#07080d", "#1d1830", alba)); cg.addColorStop(0.7, k.mezColor("#120f16", "#7a3f3a", alba)); cg.addColorStop(1, k.mezColor("#21170F", "#f2a65a", alba));
  g.fillStyle = cg; g.fillRect(-2500, -600, 6000, hy + 600);
  k.brillo(g, 1200, hy, 1300 * alba, "255,190,120", 0.9 * alba); k.luzCalida(g, 1200, hy, 1600, 0.7 * alba, "255,170,110");
  const tg = g.createLinearGradient(0, hy, 0, 2300); tg.addColorStop(0, k.mezColor("#141a14", "#4a3a26", alba)); tg.addColorStop(1, "#0a0806");
  g.fillStyle = tg; g.fillRect(-2500, hy, 6000, 1200);
  // el camino: de la izquierda (de donde viene) a la derecha
  g.fillStyle = k.mezColor("#2a2018", "#a8784a", alba * 0.8); g.beginPath(); g.moveTo(-2500, 1760); g.quadraticCurveTo(0, 1600, 2400, 1330); g.lineTo(2400, 1300); g.quadraticCurveTo(0, 1560, -2500, 1660); g.closePath(); g.fill();
  // la puerta que se cerró, lejos, atrás
  g.save(); g.globalAlpha = 0.9; puerta(g, -1200, 1690, 170, 340, { abre: 0, luz: 0.6, t }); g.restore();
  if (extra) extra(g);
  g.restore();
}
