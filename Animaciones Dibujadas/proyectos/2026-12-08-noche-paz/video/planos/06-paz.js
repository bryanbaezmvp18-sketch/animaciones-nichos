import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…solamente te pido paz.» Fundido: la ventana de cerca con la luna; una paloma blanca entra volando y se posa; «PAZ» se escribe con luz.
export const desde = (vv) => vv.frase(3).t("solamente");
export const entrada = "fundido";
const T0 = f(3).t("solamente"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.zoomEn(g, 760, 620, mz(1.9, 2.05, u(t)), () => p.cuartoNoche(g, t, { lampara: 0.6 }));
  const w = su(tr(t, T0, f(3).t("paz") - 0.1));
  k.objeto(g, "paloma", mz(1200, 600, w), mz(500, 930, w) + Math.sin(t * 6) * 10 * (1 - w), 2.0, { rot: (1 - w) * -0.3 });
  k.brillo(g, 600, 930, 300, "255,236,200", 0.4 * w);
  k.palabraAnimada(g, "PAZ", 540, 1450, t, f(3).t("paz") - 0.02, { tam: 190 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
