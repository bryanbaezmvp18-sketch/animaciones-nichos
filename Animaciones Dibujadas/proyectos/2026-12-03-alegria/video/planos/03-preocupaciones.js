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
// «…y tu corazón no cargaba tantas preocupaciones?» Barrido: camina encorvado por la calle; nubes oscuras de preocupaciones
// giran sobre él (Deudas, Trabajo, Miedo, Problemas).
export const desde = (vv) => vv.frase(1).t("y");
export const entrada = "barrido";
const T0 = f(1).t("y"), Tpre = f(1).t("preocupaciones"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tpre));
  p.el(g, t, 540, 1830, 1.05, { cara: "cansada", pose: "se abraza", inclina: mz(0.05, 0.22, u), paso: (t - T0) * 2.2, semilla: 3 });
  p.nubesPreocupacion(g, t, 540, 780, u);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
