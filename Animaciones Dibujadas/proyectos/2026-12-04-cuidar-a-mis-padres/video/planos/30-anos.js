import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Señor, dame muchos años» Destello a la montaña al amanecer: él, de rodillas, levanta las manos al cielo; sale el sol.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "destello";
const T0 = f(12).inicio, Tan = f(12).t("anos"), Tfin = f(12).t("para");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04, y0: 1020, y1: 960 });
  const u = su(tr(t, T0, Tan + 0.2));
  k.rayosLuz(g, t, 540, 900, -Math.PI / 2, 800, 1400, 0.6 * u);
  k.brillo(g, 540, 900, 700, "255,214,150", 0.5 * u);
  p.el(g, t, 540, 1900, 1.7, { postura: "arrodillada", cara: "ora arriba", pose: k.poseFrente("orando", "manos al cielo", u), luz: u, semilla: 2 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
