import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «ayúdanos a confiar y a seguir adelante.» Barrido a la calle de día: la familia camina junta, de la mano, hacia
// adelante.
export const desde = (vv) => vv.frase(10).t("ayúdanos");
export const entrada = "barrido";
const T0 = f(10).t("ayúdanos"), Tfin = f(11).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const c = k.camina(t, T0, Tfin + 0.4, 280, 520);
  k.deLaMano(g, t, M.PADRE, M.MADRE, c.x, 1880, 1.0, { sep: 300, paso: c.paso, A: { cara: "paz" }, B: { cara: "esperanza" } });
  Q(g, t, M.NINA, c.x + 300, 1880, 0.7, { cara: "feliz", pose: "saluda", paso: c.paso && c.paso + 1, giro: c.giro, semilla: 12 });
  k.objeto(g, "mariposa", c.x + 420 + Math.sin(t * 2) * 30, 1250, 0.6, { t });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
