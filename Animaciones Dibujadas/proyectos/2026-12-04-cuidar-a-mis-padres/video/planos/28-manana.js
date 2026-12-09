import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «no esperes a mañana para decirles» Barrido: un calendario enorme; la hoja de «MAÑANA» se arranca y vuela, y queda «HOY»
// brillando.
export const desde = (vv) => vv.frase(11).t("no");
export const entrada = "barrido";
const T0 = f(11).t("no"), Tma = f(11).t("manana"), Tfin = f(11).t("cuanto");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.4, z0: 1.1, z1: 1.15 });
  const u = su(tr(t, Tma + 0.15, Tma + 0.7));
  p.calendario(g, t, 540, 1150, 1.5, { mes: "HOY", dia: "4", brillo: u });
  if (u < 1) {
    g.save(); g.translate(540 + 600 * u * u, 1150 - 500 * u); g.rotate(0.9 * u); g.translate(-540, -1150);
    p.calendario(g, t, 540, 1150, 1.5, { mes: "MAÑANA", dia: "5", al: 1 - u });
    g.restore();
  }
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
