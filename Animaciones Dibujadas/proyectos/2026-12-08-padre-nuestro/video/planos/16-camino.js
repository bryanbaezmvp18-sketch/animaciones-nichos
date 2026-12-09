import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…y sabiduría cuando no sepa qué camino tomar.» Barrido: en un camino con niebla que se parte en dos, ella duda; una luz ilumina uno de los caminos.
export const desde = (vv) => vv.frase(9).t("y");
export const entrada = "barrido";
const T0 = f(9).t("y"), Tfin = f(10).inicio;
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.08, z1: 1.02 });
  const l = su(tr(t, f(9).t("camino") - 0.3, f(9).t("tomar") + 0.2));
  k.rayosLuz(g, t, 760, -100, -0.15, 400, 1700, 0.7 * l);
  k.brillo(g, 700, 1200, 400, "255,236,200", 0.5 * l);
  p.ella(g, t, 420, 1840, 1.0, { cara: k.expresion("preocupada", "esperanza", l), pose: k.poseFrente("abajo", "señala", l), giro: 0.4, semilla: 16 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
