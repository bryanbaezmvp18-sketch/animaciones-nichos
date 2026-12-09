import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «No permitas que los problemas de hoy te hagan perder la esperanza del mañana.» Barrido hacia abajo: nubes de tormenta tapan el cielo… en «esperanza» se abren y sale el sol.
export const desde = (vv) => vv.frase(13).inicio;
export const entrada = "barrido-abajo";
const T0 = f(13).inicio, Tfin = f(14).inicio;
export function dibuja(g, t) {
  const abre = su(tr(t, f(13).t("esperanza") - 0.3, f(13).t("manana") + 0.3));
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.0, z1: 1.06, oscuro: 0.5 * (1 - abre) });
  k.brillo(g, 540, 900, 800, "255,214,150", 0.7 * abre); k.rayosLuz(g, t, 540, 900, Math.PI, 900, 1200, 0.5 * abre);
  [[200, 600], [540, 500], [880, 620], [340, 850], [760, 880]].forEach(([x, y], i) => p.nubeOscura(g, t, x + (x < 540 ? -1 : 1) * abre * 800 + Math.sin(t + i) * 15, y, 170, 0.95, abre < 0.1 && i === 1 ? 0.6 : 0));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
