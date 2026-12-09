import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import * as co from "../corazon.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// una cámara cenital (con giro): { x, y, z, rot }
const camArriba = (g, c) => { g.fillStyle = "#000"; g.fillRect(0, 0, 1080, 1920); g.save(); g.translate(540, 960); g.rotate(c.rot || 0); g.scale(c.z, c.z); g.translate(-c.x, -c.y); };
// «Pero escucha esto… A veces, Dios permite el silencio a tu alrededor» Barrido: desde arriba, ella sentada en su
// círculo de luz; a su alrededor giran ruidos (voces, avisos, «bla, bla»); en «silencio» se apagan y queda la calma.
export const desde = (vv) => vv.frase(3).fin + 0.15;
export const entrada = "barrido";
const T0 = f(3).fin + 0.15, Tdios = f(5).t("dios"), Tsil = f(5).t("silencio"), Tfin = f(5).t("para");
const cam = (t) => ({ x: 0, y: 0, z: mz(1.35, 1.6, su(tr(t, T0, Tfin))), rot: 0.5 + 0.12 * (t - T0) });
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Tsil, 0.05));
  camArriba(g, c);
  p.plaza(g, t, 0.7 + 0.3 * su(tr(t, Tdios, Tsil)));
  p.ruidos(g, t, 1 - su(tr(t, Tsil - 0.1, Tsil + 0.6)));
  p.arriba(g, 0, 0, 1.05, 0.2, { color: k.CINE.rojo });
  g.restore();
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.4 });
}
