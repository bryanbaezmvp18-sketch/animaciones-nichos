import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «devuélveles la esperanza.» Zoom al amanecer: la madre levanta la cara; a sus pies crece una flor y sale el sol.
export const desde = (vv) => vv.frase(8).t("devuélveles");
export const entrada = "zoom";
const T0 = f(8).t("devuélveles"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04 });
  const u = su(tr(t, T0 + 0.1, T0 + 1.0));
  k.objeto(g, "sol", 540, mz(820, 560, u), 0.9, { t });
  Q(g, t, M.MADRE, 430, 1880, 1.1, { cara: k.expresion("triste", "esperanza", u), pose: k.poseFrente("manos al pecho", "manos al cielo", u), luz: 0.5 * u, semilla: 21 });
  k.objeto(g, "flor", 760, 1880, 1.6 * u + 0.01, { t, color: "#e84a6a" });
  k.objeto(g, "mariposa", 820 + Math.sin(t * 2) * 40, 1300, 0.6 * u, { t });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
