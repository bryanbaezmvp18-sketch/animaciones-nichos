import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Pero escucha esto…» Corte: la foto boca abajo sobre la cama, en la oscuridad.
export const desde = "pero";
export const entrada = "barrido-abajo";
const T0 = f(4).inicio, Tfin = f(5).inicio;
const cam = (t) => ({ x: mz(-30, -10, su(tr(t, T0, Tfin))), y: 1380, z: mz(2.3, 2.6, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  co.escenaCuarto(g, t, c, { P: k.postura("encorvada"), luna: 0.6, oscuro: 0.35, extra(g) {
    g.save(); g.translate(-40, 1392); g.scale(1, 0.32); p.foto(g, 0, 0, 0.55, 0.3, { abajo: true }); g.restore();
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.3, aire: 0.6 });
}
