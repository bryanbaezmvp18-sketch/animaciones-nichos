import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «Y si este año alguien ya no puede sentarse con nosotros,» Barrido a la mesa: una silla vacía con una vela encendida;
// la familia la mira en silencio.
export const desde = (vv) => vv.frase(9).inicio;
export const entrada = "barrido";
const T0 = f(9).inicio, Tfin = f(9).t("consuela");
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1500, mz(1.0, 1.15, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "comedor-noche", t, T0, Tfin, { oscuro: 0.4 });
    Q(g, t, p.MAMI, 200, 1790, 0.8, { postura: "sentada", silla: false, cara: "triste", pose: "manos al pecho", giro: 0.4, semilla: 5 });
    p.el(g, t, 880, 1800, 0.85, { postura: "sentada", silla: false, cara: "triste", pose: "abajo", giro: -0.4, semilla: 2 });
    p.silla(g, 540, 1700, 1.0);
    p.mesa(g, 1600);
    m.vela(g, t, 540, 1600, 1.0, 0.6, 1);
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
