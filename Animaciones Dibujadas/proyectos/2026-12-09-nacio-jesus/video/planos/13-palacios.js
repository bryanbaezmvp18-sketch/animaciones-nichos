import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «No hubo palacios,» Barrido vertical: un palacio dorado y brillante… se deshace en arena y se lo lleva el viento.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido-v";
const T0 = f(6).inicio, Tfin = f(6).t("ni");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#3a2a4a" });
  g.fillStyle = "#2a1e2a"; g.fillRect(0, 1500, 1080, 420);
  p.palacio(g, t, 540, 1520, 1.3, tr(t, f(6).t("palacios") + 0.1, Tfin - 0.3));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
