import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y ordenó una terrible…» Fundido: Herodes señala desde el balcón; abajo, siluetas de soldados con lanzas marchan bajo un cielo rojo.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "fundido";
const T0 = f(10).inicio, Tfin = f(10).t("matanza");
export function dibuja(g, t) {
  const sk = g.createLinearGradient(0, 0, 0, 1500); sk.addColorStop(0, "#1a0810"); sk.addColorStop(1, "#8a2a2a"); g.fillStyle = sk; g.fillRect(0, 0, 1080, 1920);
  g.fillStyle = "#1a0c10"; g.fillRect(0, 1500, 1080, 420);
  p.soldados(g, t, mz(-300, 100, u(t)), 1640, 0.8, 6, t * 6);
  g.fillStyle = "#24141a"; g.fillRect(620, 300, 460, 760); g.fillRect(580, 1020, 500, 40);
  p.fig(g, t, p.HERODES, 830, 1030, 0.7, { cara: "preocupada", pose: "señala", giro: -0.4, habla: 0.6 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
