import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «y que ninguna persona pierda la esperanza.» Barrido a la montaña al amanecer: la abuela mira al cielo; sale el sol.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "barrido";
const T0 = f(7).t("y"), Tes = f(7).t("esperanza"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tes + 0.2));
  k.brillo(g, 540, 1000, 900, "255,220,150", 0.6 * u);
  Q(g, t, p.ABUELA2, 540, 1890, 1.15, { cara: k.expresion("triste", "esperanza", u), pose: "manos al pecho", luz: u * 0.5, semilla: 44 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
