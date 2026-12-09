import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Dales fortaleza cuando sientan que ya no pueden más» Barrido: la madre, de rodillas y encogida, cansada; baja la luz y
// se endereza para orar mirando arriba.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tf = f(6).t("fortaleza"), Tfin = f(6).t("tranquilidad") - 0.4;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tf, Tf + 0.6));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.6 * u);
  Q(g, t, M.MADRE, 540, 1880, 1.15, t < Tf + 0.3 ? { postura: "arrodillada encogida", cara: "cansada", pose: "abajo", semilla: 21 } : { postura: "orando arriba", cara: "ora arriba", pose: "orando", luz: 0.6 * u, semilla: 21 });
  k.brillo(g, 540, 1300, 500, "255,236,190", 0.6 * Math.max(0, 1 - Math.abs(t - Tf - 0.3) / 0.3));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
