import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…comprando casas,» La siguiente publicación (barrido vertical, como al deslizar): una pareja con la llave de su casa nueva.
export const desde = (vv) => vv.frase(2).t("comprando");
export const entrada = "barrido-v";
const T0 = f(2).t("comprando"), Tfin = f(2).t("formando");
export function dibuja(g, t) {
  p.oscuro(g, "#1a1a26", "#06060a");
  const s = mz(0.96, 1.02, su(tr(t, T0, Tfin))) * k.golpeZoom(t, T0 + 0.35, 0.03);
  p.publicacion(g, t, 540, 1180, s, "casa", mz(2410, 2410 * 3.4, su(tr(t, T0, Tfin + 0.4))), 2);
  p.corazonesSuben(g, t, 540, 1500, tr(t, T0 + 0.1, Tfin + 0.3));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
