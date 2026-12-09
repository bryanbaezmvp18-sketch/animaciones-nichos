import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Cuando mis fuerzas se terminen,» Barrido: de rodillas, encogido; sobre él, una batería que se vacía.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tte = f(6).t("terminen"), Tfin = f(6).t("ayudame");
export function dibuja(g, t) {
  p.fondo(g, "camino-niebla", t, T0, Tfin, { oscuro: 0.4, z0: 1.1, z1: 1.16 });
  const u = su(tr(t, T0, Tte + 0.3));
  p.el(g, t, 540, 1880, 1.2, { postura: "arrodillada", cara: k.expresion("triste", "cansada", u), pose: k.poseFrente("abajo", "cara en las manos", u), semilla: 2 });
  p.bateria(g, 540, 820, 1.3, mz(0.6, 0.05, u), su(tr(t, T0 + 0.1, T0 + 0.4)));
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5, velo: 0.6 });
}
