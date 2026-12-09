// «No confundas un día difícil con una vida sin esperanza.»
// Corte en «No»: una casilla gris, sola en la oscuridad, «HOY», con su nube de lluvia. «vida»: la cámara se aleja y
// es una entre cientos de días que se van encendiendo en ámbar desde ella hacia fuera; en «esperanza», toda la pared
// encendida y la gris, pequeñita en medio. Reposa antes del corte.
import * as k from "#kit";
import { velo } from "../mundo.js";
import { v } from "#voz";

const { suave: su, tramo: tr, mez: mz, CINE } = k;
const f6 = v.frase(6);
export const desde = (vv) => vv.frase(6).inicio;
const Tdia = f6.t("dia"), Tdif = f6.t("dificil"), Tvida = f6.t("vida"), Tesp = f6.t("esperanza");
export const momentos = { Tdia, Tvida, Tesp };

const C = 120, GAP = 18, PASO = C + GAP, NC = 21, NR = 41;
const az = k.azar(66);
const CELDAS = [];
for (let j = -(NR - 1) / 2; j <= (NR - 1) / 2; j++) for (let i = -(NC - 1) / 2; i <= (NC - 1) / 2; i++) {
  if (!i && !j) continue;
  const d = Math.hypot(i, j * 0.8);
  CELDAS.push({ i, j, d, on: Tvida - 0.15 + d * 0.055 + az() * 0.08, tono: 0.75 + az() * 0.25 });
}
// la cámara: el zoom va de cerca a lejos en escala logarítmica (se aleja sin tirones)
const zoom = (t) => Math.exp(mz(Math.log(4.4), Math.log(0.37), su(tr(t, Tdif + 0.15, Tesp + 0.3))) + 0.03 * Math.log(1 + 0.15 * tr(t, f6.inicio, Tdif)));
const nube = (g, x, y, s, al) => {
  g.save(); g.globalAlpha *= al; g.fillStyle = "#8d949e";
  for (const [dx, dy, r] of [[-20, 0, 18], [0, -10, 22], [22, 0, 17], [0, 6, 18]]) { g.beginPath(); g.arc(x + dx * s, y + dy * s, r * s, 0, 7); g.fill(); }
  g.strokeStyle = "rgba(160,185,220,0.8)"; g.lineWidth = 3 * s;
  for (let q = 0; q < 4; q++) { g.beginPath(); g.moveTo(x + (-18 + q * 12) * s, y + 26 * s); g.lineTo(x + (-22 + q * 12) * s, y + 40 * s); g.stroke(); }
  g.restore();
};

export function dibuja(g, t) {
  k.nocheCine(g, 0.8);
  const z = zoom(t);
  g.save(); g.translate(540, 1000); g.scale(z, z);
  // las demás casillas: apagadas (un contorno) hasta que les llega la luz
  for (const c of CELDAS) {
    const x = c.i * PASO - C / 2, y = c.j * PASO - C / 2;
    const sx = 540 + (x + C / 2) * z, sy = 1000 + (y + C / 2) * z;
    if (sx < -C * z || sx > 1080 + C * z || sy < -C * z || sy > 1920 + C * z) continue;
    const u = k.entra(tr(t, c.on, c.on + 0.35));
    k.redondo(g, x, y, C, C, 18);
    if (u < 1) { g.fillStyle = "rgba(40,32,28,0.9)"; g.fill(); }
    if (u > 0) {
      const gr = g.createLinearGradient(x, y, x + C, y + C);
      gr.addColorStop(0, `rgba(255,214,150,${u * c.tono})`); gr.addColorStop(1, `rgba(232,131,58,${u * c.tono})`);
      g.fillStyle = gr; g.fill();
    }
  }
  // la de hoy: gris, con su nube
  const x = -C / 2, y = -C / 2;
  g.shadowColor = "rgba(0,0,0,0.6)"; g.shadowBlur = 30; g.shadowOffsetY = 10;
  k.redondo(g, x, y, C, C, 18);
  const gg = g.createLinearGradient(x, y, x + C, y + C); gg.addColorStop(0, "#6b6f76"); gg.addColorStop(1, "#3c3f45");
  g.fillStyle = gg; g.fill(); g.shadowColor = "rgba(0,0,0,0)";
  g.strokeStyle = "rgba(220,225,235,0.35)"; g.lineWidth = 2; g.stroke();
  g.fillStyle = "#e9ecf1"; g.font = "800 26px Figtree"; g.textAlign = "center"; g.fillText("HOY", 0, -26);
  nube(g, 0, 10, 0.9, 1);
  g.restore();
  // el brillo de la pared encendida
  const enc = su(tr(t, Tvida, Tesp + 0.4));
  k.luzCalida(g, 540, 1000, 1300, 0.55 * enc);
  velo(g, enc);
  k.vineta(g, 0.6); k.grano(g, t, 0.07);
}
