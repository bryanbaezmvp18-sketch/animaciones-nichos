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
// «Y en medio de tanta soledad,» Zoom: ella, diminuta, sentada en un banco bajo una farola, en medio de una llanura
// enorme y oscura; la cámara se aleja aún más.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tfin = f(3).t("te");
const cam = (t) => { const u = su(tr(t, T0, Tfin)); return { x: mz(545, 540, u), y: mz(1230, 900, u), z: Math.exp(mz(Math.log(1.6), Math.log(0.42), u)) }; };
export const desde_ = 0;
export function dibuja(g, t) {
  const c = cam(t);
  p.llanura(g, t, c, (g, hy) => {
    const P = k.conVida(k.postura("encorvada"), t, 4);
    k.persona(g, 520, hy - 40, P, { esc: 0.16, t, triste: 1 });
  });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.4, bokeh: 0.3 });
}
