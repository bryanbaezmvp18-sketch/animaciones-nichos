import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
const ella = (g, t, x, suelo, esc, o = {}) => Q(g, t, p.ELLA, x, suelo, esc, { semilla: 17, ...o });
// «corazones que extrañan a alguien que ya no está.» Barrido: junto a una silla vacía con una vela, la abuela mira una
// foto y se le escapa una lágrima.
export const desde = (vv) => vv.frase(2).t("corazones");
export const entrada = "barrido";
const T0 = f(2).t("corazones"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.fondo(g, "sala-atardecer", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  p.silla(g, 780, 1720, 1.0);
  m.vela(g, t, 780, 1560, 0.8, 0.6, 1);
  const s = Q(g, t, p.ABUELA2, 360, 1850, 1.05, { cara: "llora", pose: "sostiene", giro: 0.4, semilla: 44 });
  const [mx, my] = p.medio(s); p.polaroid(g, t, mx, my - 40, 0.7, 0, 0.05, 1);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
