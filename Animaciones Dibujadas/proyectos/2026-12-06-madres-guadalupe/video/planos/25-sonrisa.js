import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «en una sonrisa de esperanza.» Destello al campo de flores: la madre sonríe con los brazos abiertos; vuelan pétalos.
export const desde = (vv) => vv.frase(11).t("sonrisa") - 0.4;
export const entrada = "destello";
const T0 = f(11).t("sonrisa") - 0.4, Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.1, z1: 1.04 });
  Q(g, t, M.MADRE, 540, 1880, 1.2, { cara: k.secuencia(t, [[T0, "sonrie"], [T0 + 0.8, "ríe"]], k.expresion), pose: "brazos abiertos", luz: 0.5, semilla: 21 });
  k.particulas(g, t, { tipo: "petalos", n: 40, viento: 0.8 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
