import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Bendice a quienes trabajan sin descanso» Barrido al hospital: una enfermera trabaja en Nochebuena; baja sobre ella una
// luz de bendición.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido";
const T0 = f(5).inicio, Tfin = f(5).t("para");
export function dibuja(g, t) {
  p.fondo(g, "hospital-pasillo", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, T0 + 0.8));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1900, 0.5 * u);
  k.figura(g, 540, 1880, { tipo: "medico", cara: k.expresion("cansada", "sonrie", u), pose: "sostiene", t, esc: 1.15, luz: u * 0.5, semilla: 10 });
  m.acabado(g, t, { bloom: 0.5, bokeh: 0.4 });
}
