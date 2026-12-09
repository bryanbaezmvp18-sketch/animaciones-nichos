import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «hoy, mañana y siempre.» Barrido al campo de flores: la madre camina con sus hijos y sus nietos; el sol sube.
export const desde = (vv) => vv.frase(11).t("hoy");
export const entrada = "barrido";
const T0 = f(11).t("hoy"), Tfin = f(11).t("siempre") - 0.1;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  k.objeto(g, "sol", 820, mz(760, 480, su(tr(t, T0, Tfin))), 0.6, { t });
  const c = k.camina(t, T0, Tfin + 0.5, 0, 140);
  Q(g, t, M.HIJO, 260 + c.x, 1880, 0.95, { cara: "feliz", pose: "abajo", paso: c.paso, giro: c.giro, semilla: 9 });
  Q(g, t, M.MADRE, 480 + c.x, 1880, 0.95, { cara: "ríe", pose: "abajo", paso: c.paso && c.paso + 1, giro: c.giro, semilla: 21 });
  Q(g, t, M.NINA, 680 + c.x, 1880, 0.65, { cara: "feliz", pose: "saluda", paso: c.paso && c.paso + 2, giro: c.giro, semilla: 12 });
  k.particulas(g, t, { tipo: "petalos", n: 30, viento: 0.8 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
