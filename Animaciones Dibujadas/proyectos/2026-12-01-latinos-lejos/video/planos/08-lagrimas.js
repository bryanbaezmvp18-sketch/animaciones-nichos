import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «…sus lágrimas escondidas» Barrido al primer plano: a solas, se seca una lágrima rápido para que nadie lo vea.
export const desde = (vv) => vv.frase(4).t("lagrimas") - 0.08;
export const entrada = "barrido";
const T0 = f(4).t("lagrimas") - 0.08, Tfin = f(4).t("y");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a24", "#100a08");
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.elCara(g, t, 540, 960, 2.4, { cara: "llora", pose: k.poseFrente("abajo", "seca lágrima", su(tr(t, T0 + 0.2, T0 + 0.6))), giro: 0.25, semilla: 10 }));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
