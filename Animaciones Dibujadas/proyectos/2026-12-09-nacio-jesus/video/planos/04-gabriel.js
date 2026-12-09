import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../navidad.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «Todo comenzó cuando un ángel llamado Gabriel» Destello: el ángel Gabriel baja del cielo agitando las alas en un estallido de luz; caen plumas.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tfin = f(2).t("anuncio");
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#3a3a7a", b: "#0a0a24" });
  const baja = ap(t, T0, f(2).t("gabriel"));
  k.rayosLuz(g, t, 540, -100, 0, 700, 1600, 0.7);
  k.brillo(g, 540, mz(400, 1000, baja), 900, "255,240,200", 0.6);
  p.fig(g, t, p.ANGEL, 540, mz(900, 1800, baja), 1.15, { cara: k.expresion("paz", "sonrie", baja), pose: k.poseFrente("brazos abiertos", "mano extendida", ap(t, f(2).t("llamado"), f(2).t("gabriel"))), alas: 1.0 });
  p.plumas(g, t, 540, 900, 0.9);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
