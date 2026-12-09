import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Que mañana llegue con buenas noticias,» Destello al cuarto con la mañana: la doctora da la buena noticia y la madre se
// lleva las manos al pecho, feliz.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tn = f(11).t("noticias"), Tfin = f(11).t("nuevas");
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tn - 0.4, Tn + 0.3));
  k.brillo(g, 700, 700, 700, "255,226,160", 0.5);
  Q(g, t, { tipo: "doctora" }, 760, 1880, 1.05, { cara: "feliz", pose: "mano extendida", giro: -0.4, semilla: 50 });
  Q(g, t, M.MADRE, 320, 1880, 1.1, { cara: k.expresion("sorpresa", "ríe", u), pose: "manos al pecho", giro: 0.4, semilla: 21 });
  M.globoTexto(g, "¡Ya está mejor!", 700, 780, u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
