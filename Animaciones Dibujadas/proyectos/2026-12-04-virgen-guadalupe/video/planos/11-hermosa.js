import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Virgencita hermosa,» Destello: la Virgen en un jardín de rosas que se abren a sus pies.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tfin = f(4).t("hoy");
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  p.virgen(g, t, 540, 1760, 1.05, { cara: "sonrie" });
  const az = k.azar(8);
  for (let i = 0; i < 14; i++) { const d = az() * 0.8; p.rosa(g, 80 + i * 70 + az() * 30, 1780 + az() * 120, 1.3, k.entra(tr(t, T0 + d, T0 + d + 0.5)), az()); }
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
