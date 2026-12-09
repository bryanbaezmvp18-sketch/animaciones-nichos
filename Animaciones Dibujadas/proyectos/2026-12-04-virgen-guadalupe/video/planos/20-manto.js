import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «cubre con tu manto a quienes hoy están sufriendo.» Barrido a la calle con lluvia: gente triste bajo la lluvia; en
// «manto», el manto verde con estrellas se abre sobre ellos como un techo y la lluvia ya no los moja.
export const desde = (vv) => vv.frase(7).t("cubre");
export const entrada = "barrido";
const T0 = f(7).t("cubre"), Tma = f(7).t("manto"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { oscuro: 0.25, z0: 1.05, z1: 1.1 });
  const u = su(tr(t, Tma - 0.4, Tma + 0.5));
  p.lluvia(g, t, 1);
  p.mantoArco(g, t, 540, 1500, 620, u);
  k.brillo(g, 540, 1500, 600, "255,214,150", 0.35 * u);
  Q(g, t, p.MADRE, 260, 1860, 0.9, { cara: k.expresion("llora", "paz", u), pose: "se abraza", giro: 0.3, semilla: 21 });
  Q(g, t, p.PAPA, 540, 1860, 0.9, { cara: k.expresion("triste", "paz", u), pose: "con bastón", baston: true, semilla: 22 });
  Q(g, t, { tipo: "joven-chica" }, 820, 1860, 0.9, { cara: k.expresion("triste", "esperanza", u), pose: "cara en las manos", giro: -0.3, semilla: 23 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.6 });
}
