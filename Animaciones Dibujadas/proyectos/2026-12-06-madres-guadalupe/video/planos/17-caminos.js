import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «acompaña sus caminos» Barrido al campo: el hijo camina con su mochila; una luz dorada y una mariposa lo acompañan.
export const desde = (vv) => vv.frase(7).t("acompaña");
export const entrada = "barrido";
const T0 = f(7).t("acompaña"), Tfin = f(7).t("ayúdalos") - 0.2;
export function dibuja(g, t) {
  p.fondo(g, "campo-trigo", t, T0, Tfin, { z0: 1.05, z1: 1.1 });
  const c = k.camina(t, T0, Tfin + 0.2, 200, 700);
  Q(g, t, { ...M.HIJO, mochila: true }, c.x, 1860, 1.0, { cara: "paz", pose: "abajo", paso: c.paso, giro: c.giro, semilla: 9 });
  k.brillo(g, c.x + 60, 1100, 420, "255,220,140", 0.45);
  k.objeto(g, "mariposa", c.x + 160 + Math.sin(t * 2) * 30, 1050 + Math.sin(t * 3) * 40, 0.6, { t });
  k.particulas(g, t, { tipo: "polvo", n: 30 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
