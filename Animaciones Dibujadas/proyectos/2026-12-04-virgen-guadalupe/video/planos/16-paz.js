import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «por la paz que tanto necesitamos.» Destello al campo de flores: su familia, de la mano al atardecer; una paloma blanca
// cruza el cielo.
export const desde = (vv) => vv.frase(5).t("la") - 0.12;
export const entrada = "destello";
const T0 = f(5).t("la") - 0.12, Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "campo-flores", t, T0, Tfin, { z0: 1.05, z1: 1.12 });
  const u = tr(t, T0, Tfin);
  p.paloma(g, t, mz(-100, 1180, u), mz(900, 640, u) + Math.sin(t * 3) * 20, 1.4);
  k.deLaMano(g, t, { ...p.EL, cara: "paz", esc: 1.0 }, { ...p.ESPOSA, cara: "paz", esc: 0.95 }, 400, 1850, 1.0, { sep: 300 });
  Q(g, t, p.HIJA, 820, 1860, 0.85, { cara: "sonrie", pose: "saluda", giro: -0.3, semilla: 19 });
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
