import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Hubo preocupaciones,» Barrido: nubes oscuras con sus preocupaciones giran alrededor de su cabeza.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "barrido";
const T0 = f(4).inicio, Tfin = f(4).t("cansancio");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.5, z0: 1.1, z1: 1.16 });
  p.elCara(g, t, 540, 1150, 1.7, { cara: "preocupada", pose: "cara en las manos", semilla: 2 });
  p.nubesPreocupacion(g, t, 540, 1050, su(tr(t, T0, T0 + 0.4)), ["Cuentas", "Trabajo", "Salud", "Miedo"]);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
