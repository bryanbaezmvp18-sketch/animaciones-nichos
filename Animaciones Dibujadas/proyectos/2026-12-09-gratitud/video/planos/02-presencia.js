import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../gratitud.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
const ap = (t, a, b) => su(tr(t, a, b));
// «…solo quiero que nunca me falte tu presencia.» Destello: de rodillas, con la mano en el pecho; detrás de ella aparece una presencia de luz con los brazos abiertos que la envuelve.
export const desde = (vv) => vv.frase(1).t("solo");
export const entrada = "destello";
const T0 = f(1).t("solo"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#4a3448", "#140c14");
  const l = ap(t, f(1).t("nunca"), f(1).t("presencia") + 0.3);
  k.brillo(g, 540, 1000, 1000, "255,226,170", 0.6 * l);
  if (l > 0.003) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = 0.3 * l; k.figura(g, 540, 1880, { tipo: "jesus", cara: "paz", pose: "brazos abiertos", t, esc: 1.3, sombra: false }); g.restore(); }
  p.mami(g, t, 540, 1820, 1.05, { postura: "arrodillada", cara: k.expresion("ora", "paz", l), pose: "manos al pecho", semilla: 2 });
  p.velo(g);
  m.acabado(g, t, { bloom: 0.65, bokeh: 0.4 });
}
