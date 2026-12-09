import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «que lloran en silencio por sus hijos.» Barrido a la cocina: la madre, sola en la mesa con la foto de su hijo, llora
// callada; le cae una lágrima.
export const desde = (vv) => vv.frase(2).t("lloran") - 0.2;
export const entrada = "barrido";
const T0 = f(2).t("lloran") - 0.2, Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "cocina-dia", t, T0, Tfin, { z0: 1.1, z1: 1.2 });
  const s = Q(g, t, M.MADRE, 540, 1920, 1.35, { cara: "llora", pose: "seca lágrima", semilla: 21 });
  k.objeto(g, "mesa", 540, 1980, 1.3, { mantel: "#f2e6d0" });
  k.objeto(g, "foto-marco", 760, 1660, 0.8);
  k.objeto(g, "taza", 330, 1660, 0.7, { t });
  if (s) { const [cx, cy] = s.cabeza; p.lagrima(g, cx + 30, cy + 20, cx + 40, cy + 330, tr(t, T0 + 0.6, T0 + 1.8)); }
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
