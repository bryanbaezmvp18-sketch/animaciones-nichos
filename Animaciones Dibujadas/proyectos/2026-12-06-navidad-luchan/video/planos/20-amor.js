import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «sino por el amor que somos capaces de entregar.» Destello a la calle: la familia le entrega comida y una manta a un
// señor solo; él sonríe y brilla un corazón.
export const desde = (vv) => vv.frase(9).t("sino");
export const entrada = "destello";
const T0 = f(9).t("sino"), Tam = f(9).t("amor"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tam - 0.3, Tam + 0.6));
  k.figura(g, 790, 1840, { tipo: "abuelo", cara: k.expresion("triste", "feliz", u), pose: "mano extendida", giro: -0.5, t, esc: 1.0, semilla: 47 });
  Q(g, t, p.HIJA, 520, 1870, 0.8, { cara: "sonrie", pose: "mano extendida", giro: 0.5, semilla: 19 });
  ella(g, t, 250, 1860, 1.0, { cara: "sonrie", pose: "mano al pecho", giro: 0.5 });
  p.regalo(g, mz(600, 680, u), 1450, 0.9, 0);
  p.corazonLuz(g, 680, 1000, 90, { al: u });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
