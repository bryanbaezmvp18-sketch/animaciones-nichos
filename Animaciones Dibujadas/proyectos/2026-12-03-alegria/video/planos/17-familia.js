import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const velo = (g, al = 0.7) => { const vg = g.createLinearGradient(0, 0, 0, 640); vg.addColorStop(0, `rgba(16,12,24,${al})`); vg.addColorStop(1, "rgba(16,12,24,0)"); g.fillStyle = vg; g.fillRect(0, 0, 1080, 640); };
// «…a disfrutar de mi familia» Barrido a la sala: su hija corre a sus brazos, su esposa ríe a su lado.
export const desde = (vv) => vv.frase(7).t("disfrutar") - 0.06;
export const entrada = "barrido";
const T0 = f(7).t("disfrutar") - 0.06, Tfin = f(7).t("y");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tfin - 0.1));
  Q(g, t, p.ESPOSA, 800, 1830, 0.95, { cara: "ríe", pose: "manos al pecho", giro: -0.4, semilla: 17 });
  p.el(g, t, 430, 1830, 1.05, { cara: "ríe", pose: "brazos abiertos", giro: 0.3, semilla: 18 });
  Q(g, t, p.HIJA, mz(760, 540, u), 1850, 0.85, { cara: "ríe", pose: "brazos abiertos", giro: 0.4, corre: u < 0.95, paso: (t - T0) * 6, semilla: 19 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
