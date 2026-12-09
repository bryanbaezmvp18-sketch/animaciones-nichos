import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Y a esas madres que hoy lloran por un hijo que se ha alejado,» Barrido: el hijo se aleja por la calle sin mirar
// atrás; la madre extiende la mano y llora.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tfin = f(8).t("devuélveles");
export function dibuja(g, t) {
  p.fondo(g, "calle-dia", t, T0, Tfin, { z0: 1.05, z1: 1.12, x: 600 });
  const c = k.camina(t, T0, Tfin + 0.5, 620, 980);
  Q(g, t, M.HIJO, c.x, 1720, 0.62, { cara: "enojada", pose: "abajo", paso: c.paso, giro: c.giro, semilla: 9 });
  Q(g, t, M.MADRE, 300, 1900, 1.15, { cara: "llora", pose: "mano extendida", giro: 0.45, semilla: 21 });
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
