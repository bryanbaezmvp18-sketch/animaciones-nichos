import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…comenzó una historia que transformaría millones de vidas.» Destello: la luz del pesebre sube y envuelve la Tierra, que se va llenando de luces por todo el mundo.
export const desde = (vv) => vv.frase(14).t("comenzo");
export const entrada = "destello";
const T0 = f(14).t("comenzo"), Tfin = v.duracion;
export function dibuja(g, t) {
  p.cieloNoche(g, t, { a: "#0a0c24", b: "#020208", n: 150 });
  const sube = ap(t, T0, f(14).t("historia"));
  k.haz(g, 540, 1900, mz(400, 1700, sube), "255,236,180", 0.5 * (1 - ap(t, f(14).t("historia"), f(14).t("transformaria"))), 120);
  p.zoomEn(g, 540, 1050, mz(0.85, 1.05, u(t)), () => p.tierraLuces(g, t, 540, 1050, 380, tr(t, f(14).t("historia"), f(14).t("vidas") + 0.3)));
  p.corazonesSuben(g, t, 540, 1050, tr(t, f(14).t("millones") - 0.3, Tfin + 0.5));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.5 });
}
