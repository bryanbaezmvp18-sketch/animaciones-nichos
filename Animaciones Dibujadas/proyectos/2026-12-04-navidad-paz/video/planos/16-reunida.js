import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «sino una familia reunida con el corazón tranquilo.» Destello: la cena sencilla de Navidad, toda la familia reunida
// a la mesa, con velas y luces; ríen tranquilos.
export const desde = (vv) => vv.frase(7).t("sino");
export const entrada = "destello";
const T0 = f(7).t("sino"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12, tinte: "255,190,120", tinteAl: 0.2 });
  p.luces(g, t, 560, 1);
  familia(g, t, [130, 320, 540, 760, 950], 1790, 0.8, { postura: "sentada", silla: false, cara: "ríe" });
  p.mesa(g, 1600); p.platos(g, t, 1610);
  m.vela(g, t, 420, 1600, 0.8, 0.7, 1); m.vela(g, t, 660, 1600, 0.8, 0.7, 1);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
