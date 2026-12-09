import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Si sus fuerzas comienzan a faltar,» Barrido a la casa: su papá, con bastón, se detiene cansado; sobre él, una batería
// que se vacía.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tfa = f(7).t("faltar"), Tfin = f(7).t("dame");
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.1, z1: 1.18, oscuro: 0.15 });
  const u = su(tr(t, T0, Tfa + 0.3));
  Q(g, t, p.PAPA, 540, 1860, 1.2, { cara: k.expresion("neutra", "cansada", u), pose: "con bastón", baston: true, giro: 0.1, inclina: 0.1 * u, semilla: 4 });
  p.bateria(g, 540, 700, 1.3, mz(0.9, 0.12, u), su(tr(t, T0 + 0.1, T0 + 0.4)));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
