import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Amén.» Zoom: la Virgen con su resplandor y la madre, de rodillas, ora a sus pies; caen rosas.
export const desde = (vv) => vv.frase(11).t("siempre") - 0.1;
export const entrada = "zoom";
const T0 = f(11).t("siempre") - 0.1, Tfin = T0 + 3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1200, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "cielo-nubes", t, T0, Tfin, {});
    p.virgen(g, t, 540, 1420, 0.8, {});
    Q(g, t, M.MADRE, 540, 1760, 0.75, { postura: "arrodillada", cara: "ora", pose: "orando", luz: 0.6, semilla: 21 });
  });
  p.lluviaRosas(g, t, 1, 18, 5);
  M.veloArriba(g, 0.45);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
