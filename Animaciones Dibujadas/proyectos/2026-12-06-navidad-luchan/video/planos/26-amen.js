import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «En el nombre de Jesús, amén.» Zoom a la sala de Navidad: toda la familia ora junto al árbol; «AMÉN» en letras de luz.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "zoom";
const T0 = f(12).inicio, Tam = f(12).t("amen"), Tfin = T0 + 3;
export function dibuja(g, t) {
  p.zoomEn(g, 540, 1300, mz(1.12, 1.0, su(tr(t, T0, Tfin))), () => {
    p.fondo(g, "sala-atardecer", t, T0, Tfin, {});
    p.luces(g, t, 560, 1);
    p.arbol(g, t, 540, 1520, 0.7, 1);
    [[p.PAPA, 130, 4], [p.MAMI, 320, 5], [p.EL, 540, 2], [p.ELLA, 750, 17], [p.HIJA, 940, 19]].forEach(([P, x, s]) => Q(g, t, P, x, 1880, P === p.HIJA ? 0.7 : 0.82, { cara: "ora", pose: "orando", luz: 0.6, giro: (540 - x) / 1100, semilla: s }));
  });
  k.palabraAnimada(g, "AMÉN", 540, 800, t, Tam - 0.05, { tam: 190 });
  p.nieve(g, t, 0.5, 40);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
