import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Protégelos dondequiera que estén,» Zoom a tres cuadros dentro del cuadro: el hijo camino a la escuela, papá en la
// ciudad, el auto en la carretera; en cada palabra una cúpula de luz cubre a uno.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "zoom";
const T0 = f(5).inicio, Tdon = f(5).t("dondequiera"), Test = f(5).t("esten"), Tfin = f(5).t("cuida");
export function dibuja(g, t) {
  const s = mz(1.0, 1.06, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1240); g.scale(s, s); g.translate(-540, -1240);
  p.triptico(g, t, [tr(t, T0 - 0.2, T0 + 0.25), tr(t, T0 - 0.05, T0 + 0.4), tr(t, T0 + 0.1, T0 + 0.55)], [tr(t, T0 + 0.3, T0 + 0.8), tr(t, Tdon, Tdon + 0.5), tr(t, Test, Test + 0.5)]);
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.2 });
}
