import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y a no vivir dominada por el miedo.» Barrido a la sala: la sombra del miedo detrás de ella se deshace y ella sonríe en
// paz.
export const desde = (vv) => vv.frase(9).t("y");
export const entrada = "barrido";
const T0 = f(9).t("y"), Tm = f(9).t("miedo"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const d = su(tr(t, Tm - 0.2, Tfin));
  p.sombraMiedo(g, t, 720, 860, 1.3, d, 0.6);
  Q(g, t, M.MADRE, 480, 1880, 1.15, { cara: k.expresion("preocupada", "paz", d), pose: "manos al pecho", semilla: 21 });
  k.particulas(g, t, { tipo: "polvo", n: 30, al: d });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
