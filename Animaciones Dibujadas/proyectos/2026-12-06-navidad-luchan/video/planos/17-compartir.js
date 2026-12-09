import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Enséñanos a compartir,» Barrido al parque: la niña le regala su regalo a un niño; los dos ríen.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tfin = f(8).t("perdonar") - 0.06;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const u = su(tr(t, T0 + 0.2, f(8).t("compartir") + 0.3));
  Q(g, t, p.HIJA, 360, 1880, 1.0, { cara: "sonrie", pose: "mano extendida", giro: 0.5, semilla: 19 });
  p.nino(g, t, 720, 1880, 1.0, { cara: k.expresion("sorpresa", "ríe", u), pose: "mano extendida", giro: -0.5, semilla: 8 });
  p.regalo(g, mz(470, 610, u), 1450, 1.0, 0);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
