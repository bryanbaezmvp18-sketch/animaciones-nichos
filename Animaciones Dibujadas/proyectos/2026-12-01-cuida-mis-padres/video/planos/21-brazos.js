import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const PA = p.PAPA, MA = p.MAMI;
// «Porque aunque mis brazos no puedan alcanzarlos hoy,» Destello: de noche, su casita lejos y la ciudad; él extiende la mano
// hacia ellos, pero no los alcanza.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "destello";
const T0 = f(12).inicio, Talc = f(12).t("alcanzarlos"), Tfin = f(12).t("confio");
export function dibuja(g, t) {
  zoomEn(g, 540, 1200, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.dosLugares(g, t, 0, 0));
  p.el(g, t, 760, 1900, 0.9, { cara: "triste", pose: k.poseFrente("abajo", "mano extendida", su(tr(t, T0, Talc))), giro: -0.4, ropa: {}, semilla: 15 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.3 });
}
