import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «hay personas que están luchando en silencio para no derrumbarse.» Barrido al parque de día: él, solo en un banco,
// con la cara entre las manos; la gente pasa con sus regalos sin verlo.
export const desde = (vv) => vv.frase(1).t("hay");
export const entrada = "barrido";
const T0 = f(1).t("hay"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = (t - T0) / (Tfin - T0);
  const s = k.figura(g, mz(1150, 600, u), 1840, { tipo: "mujer", pelo: "corto", ropa: { chaqueta: "#d08a3a", chaqueta2: "#9a5f22", claro: "#efb06a" }, cara: "sonrie", pose: "sostiene", giro: -0.8, paso: (t - T0) * 5, t, esc: 0.9, semilla: 31 });
  const [mx, my] = p.medio(s); p.regalo(g, mx, my, 1.0, 0);
  p.el(g, t, 420, 1830, 1.1, { postura: "sentada", silla: false, cara: "triste", pose: "cara en las manos", semilla: 2 });
  p.nieve(g, t, 0.4, 30);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
