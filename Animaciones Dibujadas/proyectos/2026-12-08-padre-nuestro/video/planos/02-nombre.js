import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «…santificado sea tu nombre.» Destello: en la capilla, el vitral se enciende de colores y ella se arrodilla con las manos juntas.
export const desde = (vv) => vv.frase(1).t("santificado");
export const entrada = "destello";
const T0 = f(1).t("santificado"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "capilla-vitral", t, T0, Tfin, { z0: 1.04, z1: 1.12 });
  k.rayosLuz(g, t, 540, 200, 0, 500, 1500, 0.5 * su(tr(t, T0, f(1).t("nombre"))), "255,226,190");
  p.ella(g, t, 540, 1820, 1.1, { postura: "arrodillada", cara: "ora", pose: "orando", semilla: 2 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.4 });
}
