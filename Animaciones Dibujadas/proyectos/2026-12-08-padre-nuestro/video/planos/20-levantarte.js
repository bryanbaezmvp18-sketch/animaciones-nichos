import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Mientras tengas vida, todavía tienes oportunidades para levantarte,» Fundido: de rodillas, la lluvia para, el sol rompe las nubes y en «levantarte» se pone de pie.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "fundido";
const T0 = f(12).inicio, Tfin = f(12).t("comenzar");
export function dibuja(g, t) {
  const sol = su(tr(t, f(12).t("todavia"), f(12).t("levantarte")));
  p.fondo(g, "camino-niebla", t, T0, Tfin, { z0: 1.12, z1: 1.04, oscuro: 0.35 * (1 - sol) });
  k.rayosLuz(g, t, 700, -100, -0.1, 700, 1700, 0.8 * sol);
  const lev = su(tr(t, f(12).t("levantarte") - 0.1, f(12).t("levantarte") + 0.5));
  if (lev < 0.999) { g.save(); g.globalAlpha *= 1 - lev; p.el(g, t, 540, 1800, 1.15, { postura: "arrodillada", cara: k.expresion("triste", "esperanza", sol), pose: "manos al pecho", semilla: 20 }); g.restore(); }
  if (lev > 0.001) { g.save(); g.globalAlpha *= lev; p.el(g, t, 540, 1800, 1.15, { cara: "esperanza", pose: "manos al cielo", semilla: 20 }); g.restore(); }
  p.lluvia(g, t, 1.2 * (1 - sol));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.5 });
}
