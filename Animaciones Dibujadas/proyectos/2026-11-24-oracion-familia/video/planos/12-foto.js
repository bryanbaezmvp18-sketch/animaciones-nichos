import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «Y si algún día no puedo estar cerca para cuidarlos,» Barrido al detalle: la foto de la familia entre tus manos; en
// «cerca» cae una lágrima sobre el cristal; en «cuidarlos» la foto se ilumina.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "barrido";
const T0 = f(8).inicio, Tcer = f(8).t("cerca"), Tcui = f(8).t("cuidarlos"), Tfin = f(8).t("senor");
export function dibuja(g, t) {
  const c = { x: 540, y: mz(1200, 1160, su(tr(t, T0, Tfin))), z: mz(1.0, 1.15, su(tr(t, T0, Tfin))) };
  p.fotoEnManos(g, t, c, { brilla: su(tr(t, Tcui - 0.1, Tcui + 0.6)), lagrima: t < Tcer - 0.4 ? -1 : tr(t, Tcer - 0.4, Tcer + 0.8) });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, bokeh: 0.5 });
}
