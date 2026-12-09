import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…por comparar tu vida con la de los demás?» Zoom a la pantalla partida: arriba la familia feliz de otros, con
// confeti; abajo ella sola, en gris, mirando el celular.
export const desde = (vv) => vv.frase(1).t("comparar");
export const entrada = "zoom";
const T0 = f(1).t("comparar"), Tdem = f(1).t("demas"), Tfin = f(2).inicio;
export function dibuja(g, t) {
  p.comparacion(g, t, su(tr(t, Tdem - 0.3, Tfin)), su(tr(t, T0, T0 + 0.5)));
  m.acabado(g, t, { bloom: 0.35, bokeh: 0.3 });
}
