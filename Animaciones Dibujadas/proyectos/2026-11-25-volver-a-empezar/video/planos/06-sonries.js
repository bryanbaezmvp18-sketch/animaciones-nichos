import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as pu from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const medio = (s) => [(s.manoIzq[0] + s.manoDer[0]) / 2, (s.manoIzq[1] + s.manoDer[1]) / 2];
// «Y aunque sonríes delante de los demás,» Zoom: entre la gente sonríe… pero le caen lágrimas.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tson = f(3).t("sonries"), Tfin = f(3).t("solo");
export function dibuja(g, t) {
  p.oscuro(g, "#4a3424", "#140c08");
  k.luzCalida(g, 540, 1000, 900, 0.7);
  zoomEn(g, 540, 1150, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    k.figura(g, 170, 1900, { tipo: "hombre", cara: "ríe", habla: 0.8, giro: 0.6, t, esc: 1.0, semilla: 7 });
    k.figura(g, 910, 1900, { ...p.AMIGA, cara: "ríe", habla: 0.6, giro: -0.6, t, esc: 0.98, semilla: 8 });
    p.ella(g, t, 540, 1020, 1.9, { cara: k.expresion("triste", { sonrisa: 0.6, triste: 0.7, llora: 0.6, rubor: 0.3 }, su(tr(t, Tson - 0.2, Tson + 0.3))), semilla: 9 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
