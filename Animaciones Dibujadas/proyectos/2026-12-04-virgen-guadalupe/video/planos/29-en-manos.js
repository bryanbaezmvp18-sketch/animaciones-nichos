import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «Hoy dejo mis preocupaciones en manos del Señor,» Barrido: de rodillas, levanta una caja oscura con sus preocupaciones
// hacia unas manos de luz que bajan del cielo; la caja se deshace en luz.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "barrido";
const T0 = f(11).inicio, Tma = f(11).t("manos"), Tfin = f(11).t("confiando");
export function dibuja(g, t) {
  p.fondo(g, "montana-amanecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = su(tr(t, T0, Tma + 0.2));
  k.rayosLuz(g, t, 540, -200, 0, 700, 1700, 0.6 * u);
  const s = p.el(g, t, 540, 1880, 1.15, { postura: "arrodillada", cara: "ora arriba", pose: k.poseFrente("orando", "manos al cielo", u), semilla: 2 });
  const [mx, my] = p.medio(s);
  p.cajaTriste(g, t, mx, my - 30, 0.9, tr(t, Tma + 0.1, Tfin));
  m.manoLuz(g, mx - 130, my - 260, 0.9, -2.6, u); m.manoLuz(g, mx + 130, my - 260, 0.9, 2.6, u);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
