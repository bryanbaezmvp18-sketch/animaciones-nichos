import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Y ese es el verdadero corazón de la Navidad.» Destello: el establo de noche bajo la nieve; la estrella de Belén se transforma en un corazón de luz; NAVIDAD.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "destello";
const T0 = f(12).inicio, Tfin = v.duracion;
export function dibuja(g, t) {
  p.cieloNoche(g, t);
  g.fillStyle = "#1a1620"; g.fillRect(0, 1560, 1080, 360);
  p.establo(g, t, 540, 1580, 1.2, 1);
  p.estrellaCorazon(g, t, 540, 620, 80, tr(t, f(12).t("verdadero"), f(12).t("corazon") + 0.3));
  k.particulas(g, t, { tipo: "nieve", n: 50, al: 0.7 });
  k.palabraAnimada(g, "NAVIDAD", 540, 1120, t, f(12).t("navidad") - 0.05, { tam: 130 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
