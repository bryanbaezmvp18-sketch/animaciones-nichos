import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «el respeto y las ganas de permanecer unidos.» Barrido: toda la familia, de la mano frente al árbol; en «unidos» suben
// corazones.
export const desde = (vv) => vv.frase(8).t("el");
export const entrada = "barrido";
const T0 = f(8).t("el"), Tun = f(8).t("unidos"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 540, 1500, 0.7, 1);
  k.deLaMano(g, t, { ...p.PAPA, cara: "feliz", esc: 0.8 }, { ...p.MAMI, cara: "feliz", esc: 0.78 }, 250, 1860, 0.8, { sep: 260 });
  k.deLaMano(g, t, { ...p.EL, cara: "sonrie", esc: 0.82 }, { ...p.ESPOSA, cara: "feliz", esc: 0.8 }, 760, 1860, 0.8, { sep: 260 });
  Q(g, t, p.HIJA, 520, 1880, 0.7, { cara: "ríe", pose: "brazos abiertos", semilla: 19 });
  p.corazonesSuben(g, t, 540, 1300, tr(t, Tun - 0.3, Tfin + 0.6));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
