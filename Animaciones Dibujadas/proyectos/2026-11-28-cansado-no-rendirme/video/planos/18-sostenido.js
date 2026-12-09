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
// «Dios mío, no permitas que las dificultades me hagan olvidar todas las veces que me has sostenido.» Barrido: arrodillado,
// una mano de luz enorme lo sostiene; a su alrededor se encienden en oro los recuerdos.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tolv = f(11).t("olvidar"), Tsos = f(11).t("sostenido"), Tfin = f(12).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3420", "#120c06");
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    const u = su(tr(t, T0, Tsos));
    m.manoLuz(g, 540, 1560, 3.0, 0, u);
    const s = p.el(g, t, 520, 1430, 0.6, { postura: "arrodillada", cara: "ora arriba", pose: "manos al pecho", luz: u, semilla: 19 });
    p.recuerdos(g, t, s.cabeza[0], s.cabeza[1] - 80, tr(t, Tolv - 0.3, Tfin));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
