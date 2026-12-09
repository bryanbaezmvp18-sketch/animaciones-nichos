import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
const burbuja = (g, x, y, r, al, fn) => { if (al <= 0.003) return; g.save(); g.globalAlpha *= al; g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); fn(); g.restore(); };
// «sus caminos y llena sus hogares de paz.» Barrido: sus papás caminan de la mano por el parque nevado de luces; en «paz»
// todo se llena de luz cálida.
export const desde = (vv) => vv.frase(7).t("caminos");
export const entrada = "barrido";
const T0 = f(7).t("caminos"), Tpa = f(7).t("paz"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tpa - 0.6, Tpa + 0.3));
  k.brillo(g, 540, 1300, 700, "255,214,150", 0.5 * u);
  k.deLaMano(g, t, { ...p.PAPA, cara: "feliz", esc: 1.05, luz: u }, { ...p.MAMI, cara: "feliz", esc: 1.0, luz: u }, 540, 1870, 1.05, { paso: (t - T0) * 3.5, sep: 320 });
  p.nieve(g, t, 0.5, 40);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
