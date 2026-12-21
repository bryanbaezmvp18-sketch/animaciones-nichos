import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as al from "../alegria.js";
import * as vo from "../volver.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
const piedras = (g, x, y, s, a = 1) => { if (a <= 0.003) return; g.save(); g.globalAlpha *= a; p.piedra(g, x - 70 * s, y, 70 * s, 0.2); p.piedra(g, x + 70 * s, y + 10 * s, 64 * s, -0.3); p.piedra(g, x, y - 90 * s, 72 * s, 0.5); g.restore(); };
// «que sonríe por fuera,» Barrido al parque de día: ella camina sonriendo y saluda a una vecina, como si nada.
export const desde = (vv) => vv.frase(4).t("que");
export const entrada = "barrido";
const T0 = f(4).t("que"), Tfin = f(4).t("llora");
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.figura(g, 830, 1840, { tipo: "mujer", pelo: "corto", ropa: { chaqueta: "#d08a3a", chaqueta2: "#9a5f22", claro: "#efb06a" }, cara: "sonrie", pose: "saluda", giro: -0.5, t, esc: 0.95, semilla: 31 });
  ella(g, t, mz(220, 400, su(tr(t, T0, Tfin))), 1860, 1.05, { cara: "feliz", pose: "saluda", giro: 0.5, paso: (t - T0) * 4 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
