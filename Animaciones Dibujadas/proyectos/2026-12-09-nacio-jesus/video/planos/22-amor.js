import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…que la grandeza no siempre llega rodeada de riquezas, sino de amor y humildad.» Fundido: alrededor del pesebre giran monedas y joyas que se apagan; en «amor» un corazón de luz nace sobre el Niño.
export const desde = (vv) => vv.frase(11).t("que");
export const entrada = "fundido";
const T0 = f(11).t("que"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3424", "#120a06");
  k.luzCalida(g, 540, 1350, 700, 0.8);
  k.objeto(g, "pesebre", 540, 1550, 2.6);
  const ri = ap(t, f(11).t("riquezas") - 0.3, f(11).t("riquezas") + 0.3), va = ap(t, f(11).t("sino"), f(11).t("amor"));
  for (let i = 0; i < 8; i++) { const a = t * 0.8 + i * Math.PI / 4; k.objeto(g, i % 2 ? "monedas" : "billetes", 540 + Math.cos(a) * 380, 1150 + Math.sin(a) * 260, 0.9, { al: ri * (1 - va) }); }
  p.corona(g, 540, 800, 0.8, 0, ri * (1 - va));
  const c = ap(t, f(11).t("amor") - 0.1, f(11).t("humildad"));
  p.corazonLuz(g, 540, 900, 180 * c, { al: c });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.4 });
}
