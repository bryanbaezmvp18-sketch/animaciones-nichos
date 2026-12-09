import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Pero hoy estoy aquí,» Destello: sale el sol, la lluvia se acaba y él, todavía de rodillas, levanta la cara a la luz.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tfin = f(5).t("de");
export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.12, z1: 1.06 });
  k.rayosLuz(g, t, 540, -200, 0, 700, 1900, 0.6 * u);
  p.el(g, t, 540, 1880, 1.25, { postura: "arrodillada", cara: k.expresion("triste", "esperanza", u), pose: k.poseFrente("cara en las manos", "mano al pecho", u), luz: u, semilla: 2 });
  p.lluvia(g, t, 1 - u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
