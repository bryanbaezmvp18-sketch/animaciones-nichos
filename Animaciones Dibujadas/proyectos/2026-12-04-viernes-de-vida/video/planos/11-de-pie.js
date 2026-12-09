import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const Q = (g, t, P, x, suelo, esc, o) => p.quien(g, t, P, x, suelo, esc, o);
// «de pie, gracias a tu fortaleza.» Sigue: en «pie» se levanta (se funde de rodillas a de pie); una mano de luz en su
// hombro y él abre los brazos, firme.
export const desde = (vv) => vv.frase(5).t("de");
export const entrada = "destello";
const T0 = f(5).t("de"), Tpi = f(5).t("pie"), Tfo = f(5).t("fortaleza"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  p.fondo(g, "parque-atardecer", t, T0, Tfin, { z0: 1.06, z1: 1.0 });
  k.rayosLuz(g, t, 540, -200, 0, 700, 1900, 0.6);
  const w = su(tr(t, Tpi - 0.1, Tpi + 0.4)), b = su(tr(t, Tfo - 0.3, Tfo + 0.3));
  if (w < 1) { g.save(); g.globalAlpha = 1 - w; p.el(g, t, 540, 1880, 1.25, { postura: "arrodillada", cara: "esperanza", pose: "mano al pecho", luz: 1, semilla: 2 }); g.restore(); }
  if (w > 0) { g.save(); g.globalAlpha = w; const s = p.el(g, t, 540, 1880, 1.15, { cara: k.expresion("esperanza", "sonrie", b), pose: k.poseFrente("mano al pecho", "brazos abiertos", b), luz: 1, semilla: 2 }); m.manoLuz(g, s.hombros[1][0] + 40, s.hombros[1][1] - 70, 0.7, 2.6, w * (1 - b)); g.restore(); }
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.5 });
}
