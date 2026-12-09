import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «porque mi corazón necesita consuelo.» Zoom a su pecho: un corazón agrietado bajo su mano; en «consuelo» la luz dorada
// lo envuelve y se cierra la grieta.
export const desde = (vv) => vv.frase(2).t("porque");
export const entrada = "zoom";
const T0 = f(2).t("porque"), Tco = f(2).t("consuelo"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.3, z1: 1.36, oscuro: 0.5 });
  const u = su(tr(t, Tco - 0.2, Tco + 0.6));
  const s = p.elCara(g, t, 540, 820, 2.3, { cara: k.expresion("triste", "paz", u), pose: "mano al pecho", luz: u, semilla: 2 });
  k.brillo(g, s.pecho[0] - 40, s.pecho[1] + 40, 500, "255,214,150", 0.6 * u);
  p.corazonLuz(g, s.pecho[0] - 40, s.pecho[1] + 40, 140 * (1 + 0.06 * Math.sin(t * 8)), { grieta: 1 - u, oscuro: 0.5 * (1 - u) });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
