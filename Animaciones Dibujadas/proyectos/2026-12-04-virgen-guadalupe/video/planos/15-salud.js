import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «por nuestra salud y» Barrido al hospital: el médico sonríe a su madre, que se lleva las manos al pecho aliviada.
export const desde = (vv) => vv.frase(5).t("nuestra") - 0.16;
export const entrada = "barrido";
const T0 = f(5).t("nuestra") - 0.16, Tfin = f(5).t("la") - 0.12;
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0 + 0.2, Tfin));
  k.figura(g, 300, 1840, { tipo: "medico", cara: "sonrie", pose: "mano extendida", giro: 0.45, t, esc: 1.0, semilla: 10 });
  Q(g, t, p.MAMI, 740, 1850, 1.0, { cara: k.expresion("preocupada", "feliz", u), pose: "manos al pecho", giro: -0.4, semilla: 5 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
