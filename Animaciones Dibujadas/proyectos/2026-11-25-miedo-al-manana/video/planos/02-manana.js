import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const noche = (g, t, c, o = {}) => p.conCam(g, c, (g) => m.cuarto(g, t, o));
const oscuro = (g, a = "#1a1210", b = "#070505") => { const bg = g.createRadialGradient(540, 1000, 0, 540, 1000, 1300); bg.addColorStop(0, a); bg.addColorStop(1, b); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…un mañana que todavía no ha llegado?» Zoom: un calendario; la hoja de «HOY» se arranca y debajo está «MAÑANA»,
// con un signo de pregunta, entre la niebla.
export const desde = (vv) => vv.frase(1).t("manana");
export const entrada = "zoom";
const T0 = f(1).t("manana"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  oscuro(g, "#2a2030", "#0a0810");
  const s = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  p.calendario(g, t, 540, 1180, s, { pasa: tr(t, T0 + 0.1, T0 + 1.1), niebla: 0.6 + 0.4 * su(tr(t, T0 + 0.8, Tfin)) });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
