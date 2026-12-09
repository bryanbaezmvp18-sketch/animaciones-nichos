import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Y si alguien escucha esta oración con tristeza,» Destello a la sala de día: ella escucha la oración en su celular,
// triste.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "destello";
const T0 = f(11).inicio, Tfin = f(11).t("regalale");
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.08, z1: 1.14 });
  const s = ella(g, t, 540, 1880, 1.15, { cara: "triste", pose: "sostiene" });
  const [mx, my] = p.medio(s); p.celularGrande(g, t, mx, my - 30, 0.14, "escribe", 0.3);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
