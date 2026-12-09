import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as M from "../madres.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Señor, guía las manos de los médicos» Destello: el médico, con las manos encendidas de luz dorada, revisa al enfermo.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "destello";
const T0 = f(7).inicio, Tm = f(7).t("manos"), Tfin = f(7).t("y");
export function dibuja(g, t) {
  p.fondo(g, "cuarto-hospital", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  k.rayosLuz(g, t, 380, -200, 0.1, 700, 1900, 0.5);
  Q(g, t, M.BATA, 720, 1880, 1.0, { ...M.SILLA_RUEDAS, cara: "paz", pose: "abajo", semilla: 9 });
  const s = Q(g, t, { tipo: "medico" }, 330, 1880, 1.1, { cara: "sonrie", pose: "mano extendida", giro: 0.4, semilla: 51 });
  const u = su(tr(t, Tm - 0.3, Tm + 0.4));
  if (s) k.brillo(g, s.manoDer[0], s.manoDer[1], 180, "255,214,130", 0.9 * u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
