import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «Señor, hoy quiero pedirte» Destello a la iglesia al amanecer: ella, de rodillas, ora; bajan rayos de luz.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "destello";
const T0 = f(3).inicio, Tfin = f(3).t("algo");
export function dibuja(g, t) {
  p.fondo(g, "iglesia-amanecer", t, T0, Tfin, { z0: 1.12, z1: 1.05 });
  const u = su(tr(t, T0, T0 + 0.8));
  k.rayosLuz(g, t, 540, -200, 0, 800, 1900, 0.6 * u);
  ella(g, t, 540, 1880, 1.15, { postura: "arrodillada", cara: "ora arriba", pose: "orando", luz: u * 0.6 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
