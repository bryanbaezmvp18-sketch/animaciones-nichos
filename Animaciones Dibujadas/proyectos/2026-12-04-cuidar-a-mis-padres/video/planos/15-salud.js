import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «cuida su salud y acompáñalos siempre.» Barrido al hospital: el médico le da buenas noticias a su mamá, su papá sonríe;
// en «acompáñalos», una figura de luz se pone detrás de ellos.
export const desde = (vv) => vv.frase(6).t("cuida");
export const entrada = "barrido";
const T0 = f(6).t("cuida"), Tsa = f(6).t("salud"), Tac = f(6).t("acompanalos"), Tfin = f(7).inicio;
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tac - 0.2, Tac + 0.6)), b = su(tr(t, Tsa, Tsa + 0.5));
  p.figuraLuz(g, t, 700, 1780, 1.15, u);
  k.figura(g, 230, 1840, { tipo: "medico", cara: "sonrie", habla: 0.5 * (1 - u), pose: "mano extendida", giro: 0.45, t, esc: 0.95, semilla: 10 });
  Q(g, t, p.PAPA, 900, 1840, 0.9, { cara: k.expresion("preocupada", "feliz", b), pose: "con bastón", baston: true, giro: -0.4, semilla: 4 });
  Q(g, t, p.MAMI, 620, 1850, 0.92, { cara: k.expresion("preocupada", "feliz", b), pose: "manos al pecho", giro: -0.3, semilla: 5 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
