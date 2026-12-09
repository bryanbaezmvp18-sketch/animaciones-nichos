import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…cuida sus pasos» Barrido hacia abajo al detalle: los zapatos del hijo caminando; cada paso deja una huella de luz.
export const desde = (vv) => vv.frase(5).t("cuida");
export const entrada = "barrido-abajo";
const T0 = f(5).t("cuida"), Tfin = f(5).t("alejalos");
export function dibuja(g, t) {
  const c = { x: 600, y: mz(1500, 1540, su(tr(t, T0, Tfin))), z: mz(1.35, 1.5, su(tr(t, T0, Tfin))) };
  p.pasos(g, t, c, (t - T0) * 380, su(tr(t, T0, T0 + 0.5)));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55, bokeh: 0.4 });
}
