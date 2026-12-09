import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Que nunca les falte tu amor ni tu presencia.» Zoom por el marco de la puerta: el hijo duerme; en «amor» un corazón
// de luz late sobre él; en «presencia» una mano de luz le cubre la cabeza.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "zoom";
const T0 = f(7).inicio, Tamo = f(7).t("amor"), Tpre = f(7).t("presencia"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  const s = mz(1.0, 1.25, su(tr(t, T0, Tfin)));
  const w = 640 * s, h = 1120 * s, x = 540 - w / 2, y = 1250 - h * 0.55;
  p.camaNino(g, t, { x: 470, y: 1180, z: 0.95 * s }, { amor: tr(t, Tamo - 0.2, Tamo + 0.4), presencia: tr(t, Tpre - 0.2, Tpre + 0.4) });
  p.marcoPuerta(g, x, y, w, h, { abre: 0.8 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
