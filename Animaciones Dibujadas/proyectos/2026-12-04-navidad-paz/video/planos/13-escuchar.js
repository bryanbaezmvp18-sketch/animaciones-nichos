import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const familia = (g, t, xs, suelo, esc, o = {}) => { const quien = [p.PAPA, p.MAMI, p.EL, p.ESPOSA, p.HIJA]; quien.forEach((P, i) => Q(g, t, P, xs[i], suelo + (P === p.HIJA ? 20 : 0), esc * (P === p.HIJA ? 0.85 : 1), { cara: "feliz", pose: "manos al pecho", giro: (540 - xs[i]) / 1100, semilla: 40 + i, ...o })); };
// «a escuchar con amor y» Barrido al comedor: su mamá le cuenta algo y él la escucha atento, sonriendo.
export const desde = (vv) => vv.frase(6).t("escuchar") - 0.06;
export const entrada = "barrido";
const T0 = f(6).t("escuchar") - 0.06, Tfin = f(6).t("valorar") - 0.06;
export function dibuja(g, t) {
  p.fondo(g, "comedor-noche", t, T0, Tfin, { z0: 1.05, z1: 1.12, tinte: "255,190,120", tinteAl: 0.15 });
  p.luces(g, t, 560, 1);
  Q(g, t, p.MAMI, 340, 1800, 1.0, { postura: "sentada", silla: false, cara: "feliz", habla: 1, pose: k.poseFrente("manos al pecho", "brazos abiertos", 0.5 + 0.5 * Math.sin(t * 3)), giro: 0.4, semilla: 5 });
  p.el(g, t, 740, 1810, 1.0, { postura: "sentada", silla: false, cara: "sonrie", pose: "manos al pecho", giro: -0.4, semilla: 2 });
  p.mesa(g, 1600); p.platos(g, t, 1610);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
