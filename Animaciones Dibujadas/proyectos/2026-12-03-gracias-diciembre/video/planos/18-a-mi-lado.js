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
// «…por las personas que permanecieron a mi lado» Barrido al parque: su esposa y su hija lo abrazan; ríen juntos.
export const desde = (vv) => vv.frase(8).t("personas");
export const entrada = "barrido";
const T0 = f(8).t("personas"), Tfin = f(8).t("y");
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12, y0: 1050, y1: 1050 });
  k.abrazoLado(g, t, p.EL, p.ESPOSA, 470, 1830, 1.0, { juntos: su(tr(t, T0, T0 + 0.7)), caraA: "ríe", caraB: "feliz", luz: 0.4 });
  Q(g, t, p.HIJA, 790, 1840, 0.95, { cara: "ríe", pose: "brazos abiertos", giro: -0.4, semilla: 18 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
