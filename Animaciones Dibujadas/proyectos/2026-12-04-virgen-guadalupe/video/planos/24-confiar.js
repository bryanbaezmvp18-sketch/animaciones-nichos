import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Enséñame a confiar en Dios,» Destello a la iglesia al amanecer: él levanta las manos al cielo; bajan rayos de luz.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "destello";
const T0 = f(9).inicio, Tco = f(9).t("confiar"), Tfin = f(9).t("incluso");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, T0, Tco + 0.3));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1900, 0.6 * u);
  p.el(g, t, 540, 1880, 1.25, { cara: "ora arriba", pose: k.poseFrente("orando", "manos al cielo", u), luz: u, semilla: 2 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
