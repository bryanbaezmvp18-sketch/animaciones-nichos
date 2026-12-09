import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Si amas a tu familia, comparte esta oración con alguien especial.» Barrido a la mirada propia: el celular en tus
// manos con la oración; en «comparte» el pulgar toca «Compartir» y sale el mensaje con corazones.
export const desde = (vv) => vv.frase(10).inicio;
export const entrada = "barrido";
const T0 = f(10).inicio, Tcom = f(10).t("comparte"), Tcon = f(10).t("con"), Tfin = f(10).t("especial");
export function dibuja(g, t) {
  const c = m.conGolpe({ x: 540, y: mz(1180, 1160, su(tr(t, T0, Tfin))), z: mz(0.95, 1.05, su(tr(t, T0, Tfin))) }, k.golpeZoom(t, Tcom + 0.25, 0.04));
  p.celular(g, t, c, { toca: tr(t, Tcom - 0.15, Tcom + 0.45), envia: tr(t, Tcom + 0.4, Tfin + 0.3) });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, bokeh: 0.5 });
}
