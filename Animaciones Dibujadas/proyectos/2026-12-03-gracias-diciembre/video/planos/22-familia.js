import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…y bendice a mi familia.» Barrido a la casa: él, su esposa y su hija juntos; una cúpula de luz los cubre.
export const desde = (vv) => vv.frase(9).t("bendice");
export const entrada = "barrido";
const T0 = f(9).t("bendice"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, p.ESPOSA, 700, 1830, 0.95, { cara: "sonrie", pose: "manos al pecho", giro: -0.3, semilla: 21 });
  Q(g, t, p.HIJA, 540, 1840, 0.95, { cara: "feliz", pose: "de la mano der", semilla: 22 });
  p.el(g, t, 370, 1830, 1.0, { cara: "sonrie", pose: "de la mano izq", giro: 0.3, semilla: 23 });
  p.cupula(g, t, 540, 1830, 450, su(tr(t, T0 + 0.1, T0 + 0.8)));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
