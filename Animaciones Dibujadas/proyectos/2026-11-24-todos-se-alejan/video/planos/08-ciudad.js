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
// «Porque cuando el mundo deja de hablarte,» Barrido a la ciudad de noche: las ventanas se apagan una a una.
export const desde = (vv) => vv.frase(6).inicio;
export const entrada = "barrido";
const T0 = f(6).inicio, Tmun = f(6).t("mundo"), Thab = f(6).t("hablarte"), Tfin = f(6).t("puedes");
export function dibuja(g, t) {
  const s = mz(1.0, 1.1, su(tr(t, T0, Tfin)));
  g.save(); g.translate(540, 1400); g.scale(s, s); g.translate(-540, -1400);
  p.ciudad(g, t, su(tr(t, Tmun - 0.2, Thab + 0.6)));
  g.restore();
  m.acabado(g, t, { bloom: 0.45, bokeh: 0.3 });
}
