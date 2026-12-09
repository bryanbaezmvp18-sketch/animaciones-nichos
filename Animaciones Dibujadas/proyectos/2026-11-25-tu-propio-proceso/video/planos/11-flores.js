import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const zoomEn = (g, cx, cy, z, fn) => { g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy); fn(); g.restore(); };
const CEL = { izq: [-40, 150], der: [40, 150] };
// «No todas las flores florecen al mismo tiempo,» Barrido a un jardín de día: cada flor se abre a su tiempo; una se
// queda en botón.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tfin = f(6).t("y");
export function dibuja(g, t) {
  const c = { x: mz(420, 640, su(tr(t, T0, Tfin))), y: 1300, z: mz(1.05, 1.15, su(tr(t, T0, Tfin))) };
  p.jardin(g, t, c, tr(t, T0, Tfin + 0.5), 4, 0);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, bokeh: 0.3 });
}
