import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «regalo más grande sea la paz de nuestra familia.» Barrido: un regalo grande se abre en «paz»; de él sale la luz y
// aparece toda la familia abrazada junto al árbol.
export const desde = (vv) => vv.frase(11).t("regalo");
export const entrada = "barrido";
const T0 = f(11).t("regalo"), Tpa = f(11).t("paz"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: mz(0.45, 0.05, su(tr(t, Tpa, Tfin))), z0: 1.1, z1: 1.04 });
  const u = su(tr(t, Tpa - 0.3, Tpa + 0.4)), fa = su(tr(t, Tpa, Tfin - 0.2));
  p.arbol(g, t, 540, 1500, 0.65, 1);
  k.rayosLuz(g, t, 540, 1500, -Math.PI / 2, 500 * u, 1300, 0.7 * u);
  k.brillo(g, 540, 1450, 700, "255,214,150", 0.7 * u);
  g.save(); g.globalAlpha = fa; familia(g, t, [140, 330, 540, 750, 940], 1870, 0.82, { cara: "feliz", luz: 0.6 }); g.restore();
  g.save(); g.globalAlpha = 1 - fa; p.regalo(g, 540, 1600 + 60 * u, 3.2, Math.sin(t * 12) * 0.03 * (1 - u)); g.restore();
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
