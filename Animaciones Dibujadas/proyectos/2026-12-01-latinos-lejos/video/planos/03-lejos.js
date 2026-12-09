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
// «Hoy quiero hacer una oración por todos aquellos que están lejos de su tierra» Destello: de noche, a un lado su casita y al
// otro la ciudad donde trabaja; un hilo de luz los une.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "destello";
const T0 = f(2).inicio, Tlej = f(2).t("lejos"), Tfin = f(2).t("y");
export function dibuja(g, t) {
  zoomEn(g, 540, 1200, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.dosLugares(g, t, tr(t, Tlej - 0.4, Tfin), 0));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.3 });
}
