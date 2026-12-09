import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const calido = (g) => { const bg = g.createRadialGradient(540, 900, 0, 540, 900, 1400); bg.addColorStop(0, "#5a3420"); bg.addColorStop(1, "#140c08"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920); };
// «¿Y si hoy fuera el último día…» Fotograma 0: desde el pasillo oscuro, por el marco de la puerta, la familia en el
// sofá con la luz de la lámpara; la cámara se acerca despacio al marco.
export const desde = 0;
const Tult = f(1).t("ultimo"), Tfin = f(1).t("abrazar");
export function dibuja(g, t) {
  const s = mz(1, 1.32, su(tr(t, 0, Tfin))) * k.golpeZoom(t, Tult, 0.04);
  const w = 560 * s, h = 1080 * s, x = 540 - w / 2, y = 1250 - h * 0.56;
  p.sala(g, t, { x: 560, y: 1180, z: 0.82 * s });
  p.marcoPuerta(g, x, y, w, h, { abre: 0.85 });
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.3 });
}
