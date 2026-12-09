import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Dios mío, bendice sus vidas,» Destello: sus padres, de la mano frente a la iglesia al amanecer; rayos de luz bajan sobre
// ellos.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "destello";
const T0 = f(6).inicio, Tbe = f(6).t("bendice"), Tfin = f(6).t("cuida");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.04, y0: 1000, y1: 960 });
  const u = su(tr(t, Tbe - 0.3, Tbe + 0.6));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1900, 0.7 * u);
  k.brillo(g, 540, 1300, 700, "255,226,170", 0.5 * u);
  k.deLaMano(g, t, { ...p.PAPA, cara: k.expresion("ora", "ora arriba", u), esc: 1.05, baston: false }, { ...p.MAMI, cara: k.expresion("ora", "ora arriba", u), esc: 1.0 }, 540, 1860, 1.05, { sep: 330, A: { luz: u }, B: { luz: u } });
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
