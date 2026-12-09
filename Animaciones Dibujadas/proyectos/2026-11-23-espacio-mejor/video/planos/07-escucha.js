import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as re from "../recuerdos.js";
import * as ca from "../calle.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
const SENTADA_FOTO = k.postura("sentada", null, 0, { brazoA: 0.6, codoA: 0.2, brazoB: 0.55, codoB: 0.25, cuello: 0.45, torso: 0.2 });
// «Pero escucha esto…» Corte: la puerta cerrada en la oscuridad; la luz de debajo late despacio.
export const desde = (vv) => vv.frase(3).fin + 0.1;
export const entrada = "barrido-abajo";
const T0 = f(3).fin + 0.1, Tfin = f(5).inicio;
const cam = (t) => ({ x: 540, y: mz(1300, 1260, su(tr(t, T0, Tfin))), z: mz(0.95, 1.12, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  pu.escenaPasillo(g, t, c, { abre: 0, luz: 0.35 + 0.25 * Math.sin((t - T0) * 3) ** 2 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, aire: 0.6 });
}
