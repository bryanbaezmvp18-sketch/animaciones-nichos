import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y tengan fuerzas para superar sus dificultades.» Barrido a la obra: el hijo, cansado, se endereza y levanta los
// brazos.
export const desde = (vv) => vv.frase(8).t("y");
export const entrada = "barrido";
const T0 = f(8).t("y"), Ts = f(8).t("superar"), Tfin = f(9).inicio;
export function dibuja(g, t) {
  p.fondo(g, "obra-construccion", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Ts - 0.3, Ts + 0.4));
  k.brillo(g, 540, 1200, 600, "255,226,160", 0.4 * u);
  Q(g, t, { tipo: "obrero", tono: "moreno" }, 540, 1880, 1.15, { cara: k.expresion("cansada", "feliz", u), pose: k.poseFrente("abajo", "manos al cielo", u), semilla: 9 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
