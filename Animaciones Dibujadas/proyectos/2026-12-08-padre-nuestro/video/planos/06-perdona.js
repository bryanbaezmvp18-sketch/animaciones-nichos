import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «Perdona nuestras ofensas, como también» Fundido: de rodillas en la penumbra, baja la cabeza arrepentida; una luz suave cae sobre ella.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "fundido";
const T0 = f(4).inicio, Tfin = f(4).t("nosotros");
export function dibuja(g, t) {
  p.oscuro(g, "#3a2a3a", "#0c0810");
  const l = su(tr(t, f(4).t("ofensas"), f(4).t("nosotros")));
  k.rayosLuz(g, t, 540, -100, 0, 360, 1700, 0.3 + 0.5 * l);
  p.zoomEn(g, 540, 1500, mz(1.06, 1.0, u(t)), () => p.ella(g, t, 540, 1780, 1.2, { postura: "arrodillada", cara: k.expresion("triste", "paz", l), pose: "manos al pecho", semilla: 5 }));
  p.velo(g);
  m.acabado(g, t, { bloom: 0.55, bokeh: 0.4 });
}
