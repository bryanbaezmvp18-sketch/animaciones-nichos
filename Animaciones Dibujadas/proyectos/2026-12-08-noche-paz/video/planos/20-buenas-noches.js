import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../noche.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Buenas noches, Señor.» Fundido: otra vez su cuarto de noche; acostado y en paz, sonríe y apaga la lámpara.
export const desde = (vv) => vv.frase(12).inicio;
export const entrada = "fundido";
const T0 = f(12).inicio, Tfin = f(12).t("gracias");
export function dibuja(g, t) {
  const apaga = su(tr(t, f(12).t("senor"), f(12).t("senor") + 0.3));
  p.zoomEn(g, 540, 1200, mz(1.0, 1.06, u(t)), () => {
    p.cuartoNoche(g, t, { lampara: 1 - apaga * 0.8 });
    p.el(g, t, 360, 1640, 1.15, { postura: "sentada", silla: false, cara: "sonrie", pose: k.poseFrente("manos al pecho", { izq: [-122, 272], der: [300, 60] }, su(tr(t, f(12).t("noches"), f(12).t("senor")))), semilla: 21 });
  });
  g.fillStyle = `rgba(6,6,14,${0.35 * apaga})`; g.fillRect(0, 0, 1080, 1920);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
