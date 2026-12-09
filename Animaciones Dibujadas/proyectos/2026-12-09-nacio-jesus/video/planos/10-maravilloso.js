import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…donde ocurrió algo maravilloso.» Destello: la estrella se detiene sobre el establo y lanza un rayo de luz que lo llena todo.
export const desde = (vv) => vv.frase(4).t("donde");
export const entrada = "destello";
const T0 = f(4).t("donde"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.cieloNoche(g, t);
  const r = ap(t, f(4).t("algo"), f(4).t("maravilloso") + 0.3);
  g.fillStyle = "#120c18"; g.fillRect(0, 1600, 1080, 320);
  p.establo(g, t, 540, 1620, 1.4, 0.4 + 0.6 * r);
  p.estrellaBelen(g, t, 540, 520, 70, 1);
  k.haz(g, 540, 560, 1450, "255,236,180", r, 160 * r + 20);
  k.brillo(g, 540, 1300, 900, "255,226,150", 0.8 * r);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.5 });
}
