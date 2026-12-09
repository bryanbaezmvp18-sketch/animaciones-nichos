import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «también necesitan que alguien las cuide.» Zoom al hoy: su mamá ya anciana, sentada, con las manos temblando; él se
// arrodilla y le toma las manos. Ella sonríe.
export const desde = (vv) => vv.frase(1).t("tambien");
export const entrada = "zoom";
const T0 = f(1).t("tambien"), Tal = f(1).t("alguien"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.fondo(g, "casa-humilde", t, T0, Tfin, { z0: 1.08, z1: 1.16, oscuro: 0.1 });
  const u = su(tr(t, Tal - 0.4, Tal + 0.4));
  const tiembla = (1 - u) * 6 * Math.sin(t * 40);
  const ma = Q(g, t, p.MAMI, 700 + tiembla * 0.3, 1830, 1.05, { postura: "sentada", cara: k.expresion("cansada", "sonrie", u), pose: "sostiene", giro: -0.35, semilla: 5 });
  const s = p.el(g, t, mz(220, 330, u), 1850, 1.05, { postura: "arrodillada", cara: k.expresion("preocupada", "sonrie", u), pose: k.poseFrente("abajo", "mano extendida", u), giro: 0.45, semilla: 2 });
  if (u > 0.5) k.brillo(g, (ma.manoIzq[0] + s.manoDer[0]) / 2, ma.manoIzq[1], 220, "255,214,150", (u - 0.5) * 1.2);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.5 });
}
