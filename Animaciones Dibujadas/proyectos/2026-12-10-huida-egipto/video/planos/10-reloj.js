import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../huida.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «¡Tenían que escapar antes de que fuera demasiado tarde!» Barrido hacia abajo: un reloj de arena gira y la arena cae a toda velocidad; el fondo late en rojo.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido-abajo";
const T0 = f(7).inicio, Tfin = f(8).inicio;
export function dibuja(g, t) {
  const l = 0.5 + 0.5 * Math.sin(t * 7);
  p.oscuro(g, "#3a1a24", "#0a0408");
  k.brillo(g, 540, 1000, 700, "255,90,90", 0.25 + 0.2 * l);
  const giro = ap(t, T0, T0 + 0.5), cae = tr(t, T0 + 0.4, f(7).t("tarde") + 0.2);
  p.relojArena(g, t, 540, 1050, 1.4, cae, giro);
  k.palabraAnimada(g, "¡YA!", 540, 1700, t, f(7).t("tarde"), { tam: 110 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
