import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y bendice a quienes dedican sus días a cuidar de los enfermos.» Barrido al pasillo: la enfermera lleva al enfermo en
// su silla de ruedas y le sonríe.
export const desde = (vv) => vv.frase(7).t("y");
export const entrada = "barrido";
const T0 = f(7).t("y"), Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const c = k.camina(t, T0, Tfin + 0.4, 280, 520);
  Q(g, t, M.BATA, c.x + 320, 1880, 1.0, { ...M.SILLA_RUEDAS, rueda: c.x / 60, cara: "sonrie", pose: "abajo", semilla: 9 });
  Q(g, t, { tipo: "enfermera" }, c.x, 1880, 1.05, { cara: "feliz", pose: "sostiene algo" in k.POSES_FRENTE ? "sostiene algo" : "sostiene", paso: c.paso, giro: 0.35, semilla: 52 });
  k.brillo(g, c.x, 1200, 400, "255,226,160", 0.3);
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
