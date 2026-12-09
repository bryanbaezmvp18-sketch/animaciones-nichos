import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «Tu historia no termina en el capítulo donde más sufriste.» Destello: un libro abierto en una página oscura; en
// «sufriste» la página pasa y la siguiente está llena de luz.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tcap = f(7).t("capitulo"), Tsuf = f(7).t("sufriste"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c14", "#060404");
  p.capitulo(g, t, 540, 1250, mz(0.95, 1.05, su(tr(t, T0, Tfin))), tr(t, Tsuf - 0.4, Tsuf + 0.5));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.6 });
}
