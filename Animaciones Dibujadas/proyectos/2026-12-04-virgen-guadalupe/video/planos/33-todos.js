import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y a todos los que necesitan consuelo.» Zoom hacia atrás: mucha gente distinta, bajo el manto de estrellas que se abre
// sobre todos.
export const desde = (vv) => vv.frase(12).t("todos") - 0.06;
export const entrada = "zoom";
const T0 = f(12).t("todos") - 0.06, Tfin = f(13).inicio;
const GENTE = [[p.MADRE, 140], [p.PAPA, 330], [{ tipo: "joven" }, 520], [p.MAMI, 700], [{ tipo: "joven-chica" }, 880]];
export function dibuja(g, t) {
  const u = su(tr(t, T0, Tfin));
  p.zoomEn(g, 540, 1500, mz(1.25, 1.0, u), () => {
    p.fondo(g, "parque-atardecer", t, T0, Tfin, { oscuro: 0.15 });
    p.mantoArco(g, t, 540, 1560, 650, su(tr(t, T0, T0 + 0.9)));
    k.brillo(g, 540, 1450, 650, "255,214,150", 0.3);
    GENTE.forEach(([P, x], i) => Q(g, t, P, x, 1860 - (i % 2) * 40, 0.75, { cara: "paz", pose: "manos al pecho", giro: (540 - x) / 900, semilla: 30 + i }));
  });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
