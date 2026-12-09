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
const dos = (g, w, a, b) => { if (w < 0.999) { g.save(); g.globalAlpha *= 1 - w; a(); g.restore(); } if (w > 0.001) { g.save(); g.globalAlpha *= w; b(); g.restore(); } };
// «…sonreír cuando querías llorar» Barrido: sonríe delante de los demás… pero le caen lágrimas.
export const desde = (vv) => vv.frase(3).t("sonreir");
export const entrada = "barrido";
const T0 = f(3).t("sonreir"), Tllo = f(3).t("llorar"), Tfin = f(3).t("y");
export function dibuja(g, t) {
  calido(g);
  zoomEn(g, 540, 1150, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    k.figura(g, 170, 1900, { tipo: "hombre", cara: "ríe", habla: 0.8, giro: 0.6, t, esc: 1.0, semilla: 7 });
    k.figura(g, 910, 1900, { tipo: "mujer", pelo: "corto", ropa: { chaqueta: "#2F6F6A", chaqueta2: "#1f4a47", claro: "#4f9690" }, cara: "ríe", habla: 0.6, giro: -0.6, t, esc: 0.98, semilla: 8 });
    p.ella(g, t, 540, 1020, 1.9, { cara: k.expresion("sonrie", { sonrisa: 0.6, triste: 0.7, llora: 0.7, rubor: 0.3 }, su(tr(t, Tllo - 0.3, Tllo + 0.2))), semilla: 9 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
