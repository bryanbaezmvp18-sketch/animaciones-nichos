import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Y que mañana sus lágrimas puedan convertirse» Zoom a la cara de la madre al amanecer: le caen lágrimas que, al caer,
// se vuelven chispas de luz.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "zoom";
const T0 = f(11).inicio, Tfin = f(11).t("sonrisa") - 0.4;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.2, z1: 1.3 });
  const E = 2.3, s = Q(g, t, M.MADRE, 540, 900 + k.altoCabeza("mujer") * E, E, { cara: "llora", pose: "abajo", luz: 0.5, semilla: 21 });
  const fase = ((t - T0) % 1.2) / 1.2;
  if (s) { const [cx, cy] = s.cabeza; p.lagrima(g, cx + 70, cy + 40, cx + 90, cy + 520, fase); k.brillo(g, cx + 90, cy + 560, 120, "255,226,160", 0.6 * su(tr(t, T0 + 1, Tfin))); }
  k.particulas(g, t, { tipo: "chispas", n: 24, al: su(tr(t, T0 + 1, Tfin)) });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
