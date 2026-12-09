import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y guíalos cuando se sientan perdidos.» Barrido a la niebla: aparece una estrella y el hijo camina hacia ella.
export const desde = (vv) => vv.frase(6).t("guíalos") - 0.15;
export const entrada = "barrido";
const T0 = f(6).t("guíalos") - 0.15, Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, T0 + 0.6));
  k.objeto(g, "estrella-navidad", 760, 620, 0.8 * u + 0.01, { t });
  const c = k.camina(t, T0 + 0.5, Tfin + 0.3, 300, 560);
  Q(g, t, M.HIJO, c.x, 1860, 0.9, { cara: k.expresion("triste", "esperanza", u), pose: "abajo", paso: c.paso, giro: c.giro, semilla: 9 });
  M.veloArriba(g, 0.45);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
