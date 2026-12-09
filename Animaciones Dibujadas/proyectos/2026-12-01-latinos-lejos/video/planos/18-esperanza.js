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
// «…ni la esperanza de un mañana mejor.» Barrido al amanecer en la montaña: él mira el camino que sube hacia el sol, con
// esperanza.
export const desde = (vv) => vv.frase(7).t("ni");
export const entrada = "barrido";
const T0 = f(7).t("ni"), Tesp = f(7).t("esperanza"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.0, z1: 1.1 });
  const u = su(tr(t, Tesp - 0.3, Tesp + 0.4));
  p.el(g, t, 360, 1850, 1.0, { cara: k.expresion("neutra", "esperanza", u), pose: k.poseFrente("abajo", "manos al pecho", u), giro: 0.4, luz: 1, semilla: 16 });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.3 });
}
