import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…que pudieras abrazar a alguien de tu familia?» Zoom al detalle: mamá y el hijo se abrazan, muy cerca.
export const desde = (vv) => vv.frase(1).t("abrazar");
export const entrada = "zoom";
const T0 = f(1).t("abrazar"), Tfam = f(1).t("familia"), Tfin = f(2).inicio;
const cam = (t) => ({ x: mz(520, 500, su(tr(t, T0, Tfin))), y: mz(1060, 1030, su(tr(t, T0, Tfin))), z: mz(1.35, 1.5, su(tr(t, T0, Tfin))) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  calido(g);
  const c = cam(t);
  p.conCam(g, c, (g) => p.abrazo(g, t, 400, 1650, 1, { aprieta: su(tr(t, T0 - 0.1, T0 + 0.6)), oro: 0.4 * su(tr(t, Tfam, Tfin)) }));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.9 });
}
