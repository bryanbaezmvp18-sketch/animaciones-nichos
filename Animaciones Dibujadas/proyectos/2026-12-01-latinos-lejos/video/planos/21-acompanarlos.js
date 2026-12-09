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
// «Porque aunque estén lejos de su tierra, tu amor puede acompañarlos dondequiera que estén.» Zoom: la casita y la ciudad, de
// noche; el hilo de luz las une y un corazón viaja de un lado a otro.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "zoom";
const T0 = f(10).inicio, Tamo = f(10).t("amor"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  zoomEn(g, 540, 1200, mz(1.06, 1.0, su(tr(t, T0, Tfin))), () => p.dosLugares(g, t, 1, su(tr(t, Tamo - 0.3, Tamo + 0.3))));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.5 * su(tr(t, Tamo - 0.3, Tamo + 0.3)));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.3 });
}
