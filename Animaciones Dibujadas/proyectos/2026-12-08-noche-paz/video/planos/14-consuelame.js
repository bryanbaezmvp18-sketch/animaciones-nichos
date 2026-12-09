import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Si tuve motivos para llorar, consuélame.» Barrido hacia abajo: sentado en la cama llora; en «consuélame» llega una figura de luz a su lado y le pone la mano en el hombro.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "barrido-abajo";
const T0 = f(7).inicio, Tfin = f(8).inicio;
export function dibuja(g, t) {
  p.cuartoNoche(g, t, { lampara: 0.7 });
  const c = su(tr(t, f(7).t("consuelame") - 0.3, f(7).t("consuelame") + 0.4));
  if (c > 0.003) { g.save(); g.globalAlpha *= c; k.brillo(g, 720, 1100, 700, "255,226,170", 0.6); k.figura(g, 730, 1700, { tipo: "jesus", cara: "paz", pose: { izq: [-200, 40], der: [122, 272] }, giro: -0.3, t, esc: 1.15, luz: 0.8 }); g.restore(); }
  p.el(g, t, 400, 1700, 1.1, { postura: "sentada", silla: false, cara: k.expresion("llora", "paz", c), pose: k.poseFrente("seca lágrima", "manos al pecho", c), giro: 0.2, semilla: 14 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
