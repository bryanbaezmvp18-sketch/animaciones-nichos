import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «mis preocupaciones,» Barrido: nubes oscuras con sus preocupaciones giran alrededor de su cabeza.
export const desde = (vv) => vv.frase(3).t("preocupaciones");
export const entrada = "barrido";
const T0 = f(3).t("preocupaciones"), Tfin = f(3).t("noches");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { oscuro: 0.5, z0: 1.1, z1: 1.16 });
  const s = p.elCara(g, t, 540, 1150, 1.7, { cara: "preocupada", pose: "cara en las manos", semilla: 2 });
  p.nubesPreocupacion(g, t, 540, 1050, su(tr(t, T0, T0 + 0.4)), ["Deudas", "Salud", "Familia", "Miedo"]);
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.5 });
}
