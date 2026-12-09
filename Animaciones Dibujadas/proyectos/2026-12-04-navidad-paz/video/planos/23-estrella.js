import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Señor, que esta Navidad el» Destello al cielo de Navidad: la estrella de Belén brilla sobre él, que mira arriba.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tfin = f(11).t("regalo");
export function dibuja(g, t) {
  p.fondo(g, "cielo-estrellado", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.estrellaBelen(g, t, 540, 640, 1.5, su(tr(t, T0, T0 + 0.6)));
  p.elCara(g, t, 540, 1250, 1.7, { cara: "ora arriba", pose: "manos al pecho", luz: 0.8, semilla: 2 });
  p.nieve(g, t, 0.7);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
