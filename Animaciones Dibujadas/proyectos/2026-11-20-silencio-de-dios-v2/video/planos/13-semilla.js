import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escena, momentos as r, SEM } from "../tierra.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «Recuerda que una semilla también crece en silencio…» Corte a la semilla en la tierra (golpe de zoom en
// «semilla»); en «crece» se abre, echa raíz y un brote.
export const desde = "recuerda";
const T0 = v.frase(7).inicio;
const cam = (t) => { const u = su(tr(t, T0, r.Tdeb)); return { x: SEM[0], y: mz(1100, 1050, u), z: mz(2.8, 2.3, u) }; };
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, r.Tsem, 0.06));
  escena(g, t, c);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, bokeh: 0.5 });
}
