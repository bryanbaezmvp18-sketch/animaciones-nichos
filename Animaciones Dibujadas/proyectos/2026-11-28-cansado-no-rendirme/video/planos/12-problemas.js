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
const noche = (g) => { p.oscuro(g, "#1c1a2a", "#05050a"); };
const luzArriba = (g, t, a) => { k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.8 * a); k.luzCalida(g, 540, 600, 900, 0.8 * a); };
// «Hoy no te pido que desaparezcan todos mis problemas,» Barrido: el muro enorme de sus problemas sigue ahí, frente a él.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido";
const T0 = f(7).inicio, Tfin = f(7).t("solo");
export function dibuja(g, t) {
  zoomEn(g, 540, 1400, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.muro(g, t, 0, 0.2);
    p.el(g, t, 540, 1800, 0.95, { cara: "preocupada", pose: "abajo", semilla: 15 });
  });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
