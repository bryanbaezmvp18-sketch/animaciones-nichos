import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «a valorar a quienes todavía tenemos a nuestro lado.» Barrido: sus papás, sentados junto al árbol; él llega y los
// abraza a los dos.
export const desde = (vv) => vv.frase(6).t("valorar") - 0.06;
export const entrada = "barrido";
const T0 = f(6).t("valorar") - 0.06, Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.arbol(g, t, 880, 1600, 0.75, 1);
  const u = su(tr(t, T0, T0 + 0.8));
  Q(g, t, p.PAPA, 760, 1840, 0.95, { cara: "feliz", pose: "con bastón", baston: true, giro: -0.4, semilla: 4 });
  k.abrazoLado(g, t, { ...p.EL }, { ...p.MAMI }, 400, 1850, 1.0, { caraA: "sonrie", caraB: "feliz", juntos: u });
  p.corazonesSuben(g, t, 540, 1200, tr(t, Tfin - 1.2, Tfin + 0.4));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
