import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Tú conoces las heridas que guardamos,» Barrido: la mano en el pecho; bajo ella, un corazón agrietado.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, The = f(4).t("heridas"), Tfin = f(4).t("palabras") - 0.1;
export function dibuja(g, t) {
  p.fondo(g, "dormitorio-noche", t, T0, Tfin, { z0: 1.3, z1: 1.36, oscuro: 0.4 });
  const u = su(tr(t, The - 0.2, The + 0.4));
  const s = p.elCara(g, t, 540, 820, 2.3, { cara: "triste", pose: "mano al pecho", semilla: 2 });
  p.corazonLuz(g, s.pecho[0] - 40, s.pecho[1] + 40, 140, { grieta: u, oscuro: 0.4 * u });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
