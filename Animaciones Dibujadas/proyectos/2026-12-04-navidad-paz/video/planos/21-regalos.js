import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Porque la Navidad más hermosa no es la que tiene más regalos,» Barrido: una montaña de regalos que crece bajo el
// árbol; en «regalos» se apagan.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tre = f(10).t("regalos"), Tfin = f(10).t("sino");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 540, 1600, 0.95, 1);
  const az = k.azar(3);
  for (let i = 0; i < 9; i++) { const c = k.entra(tr(t, T0 + i * 0.22, T0 + i * 0.22 + 0.3)); if (c > 0) p.regalo(g, 160 + az() * 760, mz(1300, 1700 + az() * 160, c), 1.2 + az() * 0.9, (az() - 0.5) * 0.4); }
  p.gris(g, 0.8 * su(tr(t, Tre, Tre + 0.5)));
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
