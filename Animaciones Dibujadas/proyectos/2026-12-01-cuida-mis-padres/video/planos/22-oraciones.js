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
// «…confío en que mis oraciones pueden acompañarlos.» Zoom: su oración sube como un hilo de luz que cruza el cielo y llega a la
// casa de sus padres; un corazón viaja por él.
export const desde = (vv) => vv.frase(12).t("confio");
export const entrada = "zoom";
const T0 = f(12).t("confio"), Tora = f(12).t("oraciones"), Tfin = f(13).inicio;
export function dibuja(g, t) {
  zoomEn(g, 540, 1200, mz(1.06, 1.0, su(tr(t, T0, Tfin))), () => p.dosLugares(g, t, tr(t, T0, Tora + 0.6), su(tr(t, Tora, Tora + 0.5))));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1700, 0.4 * su(tr(t, Tora - 0.3, Tora + 0.3)));
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.3 });
}
