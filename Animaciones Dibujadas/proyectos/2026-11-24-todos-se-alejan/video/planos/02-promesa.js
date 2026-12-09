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
// «Personas que prometieron estar siempre contigo…» Corte: dos manos con los meñiques enlazados, una promesa; al final
// se sueltan.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "zoom";
const T0 = f(2).inicio, Tpro = f(2).t("prometieron"), Tcon = f(2).t("contigo"), Thoy = f(2).t("hoy");
export function dibuja(g, t) {
  const bg = g.createRadialGradient(540, 1080, 0, 540, 1080, 1100); bg.addColorStop(0, "#2a1c16"); bg.addColorStop(1, "#070505"); g.fillStyle = bg; g.fillRect(0, 0, 1080, 1920);
  const s = mz(1.0, 1.12, su(tr(t, T0, Thoy))) * k.golpeZoom(t, Tpro, 0.05);
  g.save(); g.translate(540, 1080); g.scale(s, s); g.translate(-540, -1080);
  p.promesa(g, t, tr(t, Tcon + 0.25, Thoy - 0.05));
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.6 });
}
