import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «No importa cuántas veces hayas caído,» Fundido: un hombre cae de rodillas bajo la lluvia, derrotado.
export const desde = (vv) => vv.frase(11).inicio;
export const entrada = "fundido";
const T0 = f(11).inicio, Tfin = f(11).t("ni");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.04, z1: 1.12, oscuro: 0.3 });
  const cae = su(tr(t, T0, f(11).t("caido")));
  if (cae < 0.999) { g.save(); g.globalAlpha *= 1 - cae; p.el(g, t, 540, 1800, 1.15, { cara: "cansada", pose: "abajo", semilla: 18 }); g.restore(); }
  if (cae > 0.001) { g.save(); g.globalAlpha *= cae; p.el(g, t, 540, 1800, 1.15, { postura: "arrodillada", cara: "llora", pose: "cara en las manos", semilla: 18 }); g.restore(); }
  p.lluvia(g, t, 1.2); p.frio(g, 0.25);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
