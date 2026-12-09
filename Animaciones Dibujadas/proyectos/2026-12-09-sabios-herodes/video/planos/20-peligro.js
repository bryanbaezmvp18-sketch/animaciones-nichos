import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../herodes.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…el peligro apenas comenzaba.» Zoom: Belén de noche, tranquila… y detrás de las colinas se alza la sombra gigante de Herodes; el cielo se vuelve rojo.
export const desde = (vv) => vv.frase(11).t("el");
export const entrada = "zoom";
const T0 = f(11).t("el"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  const s = ap(t, T0, f(11).t("comenzaba"));
  const sk = g.createLinearGradient(0, 0, 0, 1500); sk.addColorStop(0, "#1a0c18"); sk.addColorStop(1, `rgb(${Math.round(60 + 150 * s)},${Math.round(30 + 30 * s)},${Math.round(50 + 10 * s)})`); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  p.sombraRey(g, t, 540, mz(2400, 1700, s), 2.0, 1);
  g.fillStyle = "#120a10"; g.beginPath(); g.moveTo(0, 1500); g.quadraticCurveTo(540, 1380, 1080, 1500); g.lineTo(1080, 1920); g.lineTo(0, 1920); g.fill();
  for (let i = 0; i < 7; i++) { g.fillStyle = "#1e1418"; g.fillRect(60 + i * 140, 1560 - (i % 3) * 40, 110, 400); g.fillStyle = "rgba(255,190,100,0.8)"; g.fillRect(95 + i * 140, 1610 - (i % 3) * 40, 36, 40); }
  p.velo(g);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
