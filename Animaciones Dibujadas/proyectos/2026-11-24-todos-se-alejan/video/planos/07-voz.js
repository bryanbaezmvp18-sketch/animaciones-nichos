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
// «…para que puedas escuchar su voz dentro de tu corazón.» Destello: su corazón por dentro; en «voz» salen de él ondas
// de luz suaves, una tras otra, como una voz.
export const desde = (vv) => vv.frase(5).t("para");
export const entrada = "destello";
const T0 = f(5).t("para"), Tesc = f(5).t("escuchar"), Tvoz = f(5).t("voz"), Tcor = f(5).t("corazon"), Tfin = f(6).inicio;
export function dibuja(g, t) {
  const z = mz(1.0, 1.1, su(tr(t, T0, Tfin))) * k.golpeZoom(t, Tvoz, 0.05);
  co.escenaPecho(g, t, { grietas: 0.4, oro: 0.4, brillo: 0.7, z });
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 6; i++) {
    const a = t - Tesc - i * 0.42;
    if (a <= 0) continue;
    const r = 120 + a * 330, al = Math.max(0, 1 - a / 1.8);
    g.strokeStyle = `rgba(255,214,150,${0.7 * al})`; g.lineWidth = 6 * al + 1; g.beginPath(); g.arc(540, 1080, r * z, 0, Math.PI * 2); g.stroke();
  }
  g.restore();
  m.acabado(g, t, { bloom: 0.6, bokeh: 0.6 });
}
