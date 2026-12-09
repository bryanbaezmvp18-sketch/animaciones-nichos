import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «por cada una de ellas.» Barrido: las madres, una al lado de la otra; la luz baja sobre cada una cuando se nombra.
export const desde = (vv) => vv.frase(5).t("cada") - 0.3;
export const entrada = "barrido";
const T0 = f(5).t("cada") - 0.3, Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  M.MADRES.forEach((P, i) => {
    const x = 140 + i * 200, l = su(tr(t, T0 + 0.2 + i * 0.22, T0 + 0.6 + i * 0.22));
    k.brillo(g, x, 1400, 220, "255,226,160", 0.5 * l);
    Q(g, t, P, x, 1860, 0.8, { cara: k.expresion("triste", "paz", l), pose: "manos al pecho", giro: (540 - x) / 1400, luz: l * 0.7, semilla: 40 + i });
  });
  k.rayosLuz(g, t, 540, -200, 0, 900, 1900, 0.4);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
