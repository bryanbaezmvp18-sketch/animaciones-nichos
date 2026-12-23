import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Levántate, toma al niño y a su madre…» Destello: el ángel, grande y luminoso, habla con la mano extendida; aparece «¡LEVÁNTATE!» en letras de luz.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "destello";
const T0 = f(5).inicio, Tfin = f(5).t("huye");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#2a2860", b: "#0a0818" });
  k.rayosLuz(g, t, 540, 900, 0, 1200, 1500, 0.5, "255,240,200", 12);
  k.brillo(g, 540, 1000, 900, "255,240,200", 0.6);
  p.fig(g, t, p.ANGEL, 540, 1900, mz(1.25, 1.4, u(t)), { cara: "preocupada", pose: "mano extendida", alas: 1.0, habla: 0.8 });
  k.palabraAnimada(g, "¡LEVÁNTATE!", 540, 620, t, T0 + 0.05, { tam: 120 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.7, bokeh: 0.5 });
}
