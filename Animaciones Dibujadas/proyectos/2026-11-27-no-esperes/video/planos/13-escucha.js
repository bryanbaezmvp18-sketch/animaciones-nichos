import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
const calido = (g) => { p.oscuro(g, "#5a3a24", "#1a0e08"); k.luzCalida(g, 540, 1000, 1000, 0.8); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «Pero escucha esto…» Destello al primer plano: baja una luz cálida y levanta la vista.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#2a1c18", "#08060a");
  const luz = su(tr(t, T0, T0 + 0.5));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * luz); k.luzCalida(g, 540, 700, 900, 0.8 * luz);
  zoomEn(g, 540, 1000, mz(1.0, 1.06, su(tr(t, T0, Tfin))), () => p.ella(g, t, 540, 960, 2.5, { cara: k.expresion("llora", "esperanza", luz), pose: "manos al pecho", luz, semilla: 11 }));
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
