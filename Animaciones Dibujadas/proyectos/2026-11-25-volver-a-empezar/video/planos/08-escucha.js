import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «Pero escucha esto…» Destello al primer plano: baja la luz y ella levanta la vista, con esperanza.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "destello";
const T0 = f(4).inicio, Tesc = f(4).t("escucha"), Tfin = f(5).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c18", "#08060a");
  const luz = su(tr(t, T0, Tesc + 0.4));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * luz); k.luzCalida(g, 540, 700, 900, 0.8 * luz);
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.ella(g, t, 540, 960, 2.5, { cara: k.expresion("sorpresa", "esperanza", su(tr(t, Tesc, Tfin))), pose: "manos al pecho", luz, semilla: 11 }));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
