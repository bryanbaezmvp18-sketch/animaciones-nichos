import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «…y alcanzando metas…» La siguiente: alguien en la cima de la montaña, con la bandera ondeando.
export const desde = (vv) => vv.frase(2).t("y");
export const entrada = "barrido-v";
const T0 = f(2).t("y"), Tfin = f(3).inicio;
export function dibuja(g, t) {
  p.oscuro(g, "#1a1a26", "#06060a");
  const s = mz(0.96, 1.02, su(tr(t, T0, Tfin))) * k.golpeZoom(t, T0 + 0.35, 0.03);
  p.publicacion(g, t, 540, 1180, s, "metas", mz(5260, 5260 * 3.4, su(tr(t, T0, Tfin + 0.4))), 0);
  p.corazonesSuben(g, t, 540, 1500, tr(t, T0 + 0.1, Tfin + 0.3));
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.4 });
}
