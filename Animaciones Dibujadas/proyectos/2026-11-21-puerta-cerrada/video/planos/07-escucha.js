import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Pero escucha esto…» Corte: la puerta cerrada en la oscuridad; la luz de debajo late despacio.
export const desde = "pero";
const T0 = f(4).inicio, Tfin = f(5).inicio;
const cam = (t) => ({ x: 540, y: mz(1300, 1260, su(tr(t, T0, Tfin))), z: mz(0.95, 1.12, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaPasillo(g, t, c, { abre: 0, luz: 0.35 + 0.25 * Math.sin((t - T0) * 3) ** 2 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, aire: 0.6 });
}
