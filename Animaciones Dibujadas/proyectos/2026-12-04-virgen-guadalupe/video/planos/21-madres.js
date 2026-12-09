import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Consuela a las madres preocupadas,» Barrido al cuarto de una niña enferma: su madre, preocupada a su lado; una luz
// dorada baja sobre ella y la calma.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tpr = f(8).t("preocupadas"), Tfin = f(8).t("acompana");
export function dibuja(g, t) {
  p.fondo(g, "cuarto-nina", t, T0, Tfin, { oscuro: 0.35, z0: 1.05, z1: 1.12 });
  const u = su(tr(t, Tpr, Tfin));
  k.rayosLuz(g, t, 540, -200, 0, 500, 1800, 0.5 * u);
  Q(g, t, p.HIJA, 740, 1860, 0.9, { postura: "sentada", silla: false, cara: "cansada", pose: "se abraza", giro: -0.3, semilla: 19 });
  Q(g, t, p.MADRE, 360, 1860, 1.05, { cara: k.expresion("preocupada", "paz", u), pose: k.poseFrente("manos al pecho", "orando", u), giro: 0.4, luz: u, semilla: 21 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.5 });
}
