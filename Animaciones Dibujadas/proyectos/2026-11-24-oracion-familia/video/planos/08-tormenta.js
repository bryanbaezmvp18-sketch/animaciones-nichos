import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…y aléjalos de todo peligro.» Destello: un rayo; la lluvia cae sobre la familia y en «peligro» una cúpula de luz la
// cubre y aparta la lluvia.
export const desde = (vv) => vv.frase(5).t("alejalos");
export const entrada = "destello";
const T0 = f(5).t("alejalos"), Tpel = f(5).t("peligro"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const c = { x: 560, y: mz(1300, 1340, su(tr(t, T0, Tfin))), z: mz(1.05, 1.15, su(tr(t, T0, Tfin))) };
  const rayo = Math.max(0, 1 - Math.abs(t - (T0 + 0.35)) / 0.12);
  p.tormenta(g, t, c, tr(t, T0 + 0.3, Tpel + 0.3), rayo);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.3 });
}
