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
// «…cuida a mis padres mientras estoy lejos.» Barrido a la casa de su tierra: sus padres, juntos en el sofá; una cúpula de
// luz los cubre.
export const desde = (vv) => vv.frase(3).t("cuida");
export const entrada = "barrido";
const T0 = f(3).t("cuida"), Tfin = f(4).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  Q(g, t, PA, 400, 1800, 0.95, { postura: "sentada", silla: false, cara: "sonrie", pose: { izq: [-80, 220], der: [160, 150] }, giro: 0.3, semilla: 4 });
  Q(g, t, MA, 640, 1800, 0.92, { postura: "sentada", silla: false, cara: "sonrie", pose: { izq: [-150, 150], der: [80, 220] }, giro: -0.3, semilla: 5 });
  p.cupula(g, t, 520, 1800, 470, su(tr(t, T0 + 0.2, T0 + 0.9)));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
