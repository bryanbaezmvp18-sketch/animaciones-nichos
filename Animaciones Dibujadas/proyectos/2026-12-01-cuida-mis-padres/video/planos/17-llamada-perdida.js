import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «…olvidar llamarlos.» Barrido al celular: «Llamada perdida — Mamá»; él se tapa la cara, arrepentido.
export const desde = (vv) => vv.frase(9).t("olvidar");
export const entrada = "barrido";
const T0 = f(9).t("olvidar"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a1626", "#06060a");
  zoomEn(g, 540, 1100, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => {
    p.celularGrande(g, t, 540, 1050, 1.15, "perdida", 0, "Mamá");
    p.el(g, t, 540, 2500, 1.4, { cara: "llora", pose: "cara en las manos", semilla: 12 });
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
