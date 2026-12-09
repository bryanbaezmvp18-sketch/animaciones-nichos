import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «cansancio y» Barrido a la oficina: se le cierran los ojos sobre el escritorio; su batería, casi vacía.
export const desde = (vv) => vv.frase(4).t("cansancio");
export const entrada = "barrido";
const T0 = f(4).t("cansancio"), Tfin = f(4).t("en");
export function dibuja(g, t) {
  p.fondo(g, "oficina-noche", t, T0, Tfin, { oscuro: 0.3, z0: 1.1, z1: 1.16 });
  const u = su(tr(t, T0, Tfin));
  p.el(g, t, 540, 1900, 1.15, { postura: "sentada", silla: false, cara: "cansada", pose: "cara en las manos", inclina: 0.1 * u, semilla: 2 });
  p.escritorio(g, 1600);
  p.bateria(g, 540, 800, 1.2, mz(0.3, 0.08, u), 1);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
