import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «…especial.» Zoom de vuelta al abrazo del principio, ahora bañado en luz dorada, hasta el final.
export const desde = (vv) => vv.frase(10).t("especial");
export const entrada = "zoom";
const T0 = f(10).t("especial"), FIN = v.duracion;
const cam = (t) => ({ x: 500, y: mz(1030, 1070, su(tr(t, T0, FIN))), z: mz(1.5, 1.35, su(tr(t, T0, FIN))) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  calido(g);
  const c = cam(t);
  p.conCam(g, c, (g) => p.abrazo(g, t, 400, 1650, 1, { aprieta: 1, oro: 1 }));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.7, bokeh: 1 });
}
