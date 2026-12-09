import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «y te diga que todo estará bien?» Destello: detrás de él se abre una luz cálida y aparece, suave, la Virgen; la lluvia
// se apaga y él levanta la vista.
export const desde = (vv) => vv.frase(1).t("y");
export const entrada = "destello";
const T0 = f(1).t("y"), Tbi = f(1).t("bien"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  const u = su(tr(t, T0, Tbi));
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.16, z1: 1.2, oscuro: mz(0.2, 0.05, u) });
  p.virgen(g, t, 540, 1500, 0.75, { al: u * 0.85, rayos: u });
  p.el(g, t, 540, 1880, 1.25, { cara: k.expresion("triste", "esperanza", u), pose: k.poseFrente("se abraza", "abajo", u), giro: -0.1, luz: u, semilla: 2 });
  p.lluvia(g, t, 1 - u);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
