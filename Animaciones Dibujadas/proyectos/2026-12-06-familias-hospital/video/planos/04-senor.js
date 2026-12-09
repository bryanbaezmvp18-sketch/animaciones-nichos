import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Señor, hoy quiero hacer una oración» Destello a la capilla: la madre, de rodillas, ora; bajan rayos de luz.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tfin = f(2).t("por");
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, T0, T0 + 0.8));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.6 * u);
  Q(g, t, M.MADRE, 540, 1860, 1.15, { postura: "orando arriba", cara: "ora arriba", pose: "orando", luz: 0.6 * u, semilla: 21 });
  k.objeto(g, "velas", 860, 1900, 0.75, { t });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
