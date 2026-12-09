import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as mi from "../miedo.js";
import * as pu from "../puerta.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
// «Esta noche, antes de dormir,» Zoom a su cuarto: sentada en la cama con la lámpara encendida, cansada.
export const desde = (vv) => vv.frase(7).inicio;
export const entrada = "zoom";
const T0 = f(7).inicio, Tfin = f(7).t("deja");
export function dibuja(g, t) {
  zoomEn(g, 540, 1250, mz(1.0, 1.1, su(tr(t, T0, Tfin))), () => {
    p.camaNoche(g, t, 1);
    p.ella(g, t, 460, 1170, 1.15, { postura: "sentada", silla: false, cara: "cansada", pose: { izq: [-70, 230], der: [70, 230] }, giro: 0.15, semilla: 13 });
  });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
