import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Dios mío, aunque hoy haya lágrimas y preocupación,» Barrido a la capilla del hospital: la madre llora; le caen
// lágrimas.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tfin = f(10).t("ayúdanos");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-interior", t, T0, Tfin, { z0: 1.12, z1: 1.2 });
  const s = Q(g, t, M.MADRE, 540, 1950, 1.35, { cara: "llora", pose: "orando", semilla: 21 });
  if (s) { const [cx, cy] = s.cabeza; const fz = ((t - T0) % 1.3) / 1.3; p.lagrima(g, cx + 34, cy + 22, cx + 44, cy + 360, fz); p.lagrima(g, cx - 34, cy + 22, cx - 44, cy + 360, ((t - T0 + 0.6) % 1.3) / 1.3); }
  k.objeto(g, "velas", 860, 1920, 0.7, { t });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
