import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Señor, no te pido una mesa llena de lujos,» Barrido: una mesa con oro y regalos caros; en «lujos» todo pierde el color.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tlu = f(7).t("lujos"), Tfin = f(7).t("sino");
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { oscuro: 0.4, z0: 1.12, z1: 1.18 });
  p.riquezas(g, t, T0, 540, 1560, 1);
  p.mesa(g, 1600);
  p.regalo(g, 280, 1560, 1.8, -0.1); p.regalo(g, 800, 1560, 2.1, 0.1);
  p.gris(g, 0.85 * su(tr(t, Tlu, Tlu + 0.5)));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
