import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «Dios puede ayudarte a reconstruir lo que el dolor dejó en ruinas.» Barrido a la casa en ruinas: en «reconstruir» los
// ladrillos vuelan a su sitio y la casa se levanta, con su ventana encendida.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Trec = f(5).t("reconstruir"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const u = tr(t, Trec - 0.2, Tfin - 0.6);
  zoomEn(g, 540, 1300, mz(1.05, 0.95, su(tr(t, T0, Tfin))), () => {
    p.ruinas(g, t, u, { cielo: su(u) * 0.6 });
    k.figura(g, 990, 1800, { ...p.ELLA, cara: k.expresion("sorpresa", "esperanza", su(u)), pose: "manos al pecho", giro: -0.5, t, esc: 0.6, luz: su(u), semilla: 12 });
  });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.3 });
}
