import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «agradecerles todo lo que hicieron por mí.» Barrido: él, con la mano en el pecho, frente a sus padres; entre ellos
// aparece «GRACIAS» en letras de luz.
export const desde = (vv) => vv.frase(9).t("agradecerles") + 0.27;
export const entrada = "barrido";
const T0 = f(9).t("agradecerles") + 0.27, Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, p.PAPA, 760, 1850, 0.95, { cara: "feliz", pose: "manos al pecho", giro: -0.4, semilla: 4 });
  Q(g, t, p.MAMI, 940, 1860, 0.9, { cara: "llora", pose: "manos al pecho", giro: -0.4, semilla: 5 });
  p.el(g, t, 300, 1860, 1.05, { cara: "sonrie", pose: "mano al pecho", giro: 0.45, semilla: 2 });
  k.palabraAnimada(g, "GRACIAS", 540, 900, t, T0 + 0.1, { tam: 160 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
