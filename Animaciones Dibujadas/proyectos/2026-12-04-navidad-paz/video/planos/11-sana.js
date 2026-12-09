import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Dios mío, sana las diferencias que nos han separado.» Destello: entre los dos hermanos, una grieta en el suelo; en
// «sana» se llena de luz y se cierra, y ellos se miran.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tsa = f(5).t("sana"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.3, z0: 1.12, z1: 1.06 });
  const u = su(tr(t, Tsa - 0.2, Tsa + 1.2));
  k.rayosLuz(g, t, 540, -200, 0, 500, 1900, 0.5 * u);
  p.grieta(g, t, 330, 750, 1820, 1 - 0.8 * u, 0.3 + 0.7 * u);
  p.el(g, t, 230, 1860, 1.0, { cara: k.expresion("triste", "esperanza", u), pose: "abajo", giro: mz(-0.4, 0.5, u), luz: u, semilla: 2 });
  Q(g, t, p.HERMANO, 850, 1860, 1.0, { cara: k.expresion("triste", "esperanza", u), pose: "abajo", giro: mz(0.4, -0.5, u), luz: u, semilla: 24 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
