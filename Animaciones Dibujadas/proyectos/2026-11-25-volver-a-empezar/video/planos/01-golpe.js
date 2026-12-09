import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «¿Alguna vez has sentido que la vida te golpeó…» Fotograma 0: ella de pie, cansada, en la penumbra; en «golpeó» la
// cámara golpea.
export const desde = 0;
const Tgol = f(1).t("golpeo");
export function dibuja(g, t) {
  p.oscuro(g, "#2a2028", "#08060a");
  k.luzCalida(g, 540, 900, 800, 0.4);
  zoomEn(g, 540, 1000, mz(1.0, 1.12, su(tr(t, 0, Tgol))) * k.golpeZoom(t, Tgol - 0.05, 0.06), () => p.ella(g, t, 540, 940, 2.3, { cara: k.expresion("cansada", "sorpresa", su(tr(t, Tgol - 0.25, Tgol))), semilla: 2 }));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
