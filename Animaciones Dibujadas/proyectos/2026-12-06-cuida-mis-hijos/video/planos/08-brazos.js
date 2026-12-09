import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «cuando mis brazos ya no puedan protegerlos.» Barrido a la calle: los hijos, ya jóvenes, se van caminando; la madre
// les extiende la mano y no llega.
export const desde = (vv) => vv.frase(3).t("ya") - 0.1;
export const entrada = "barrido";
const T0 = f(3).t("ya") - 0.1, Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-dia", t, T0, Tfin, { z0: 1.05, z1: 1.1, x: 600 });
  const c = k.camina(t, T0, Tfin + 0.5, 600, 900);
  Q(g, t, M.HIJO, c.x, 1720, 0.62, { cara: "neutra", pose: "abajo", paso: c.paso, giro: c.giro, semilla: 9 });
  Q(g, t, { tipo: "joven-chica", ropa: M.NINA.ropa }, c.x + 110, 1720, 0.58, { cara: "neutra", pose: "abajo", paso: c.paso && c.paso + 1, giro: c.giro, semilla: 12 });
  Q(g, t, M.MADRE, 300, 1900, 1.15, { cara: "triste", pose: "mano extendida", giro: 0.45, semilla: 21 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
