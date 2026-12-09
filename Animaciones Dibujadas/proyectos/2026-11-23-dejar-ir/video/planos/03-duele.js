import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as pu from "../puerta.js";
import * as co from "../corazon.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Sé que duele perder a alguien» Corte: su cara de cerca; se lleva la mano al pecho.
export const desde = (vv) => vv.frase(2).inicio;
const T0 = f(2).inicio, Tdue = f(2).t("duele"), Tima = f(2).t("imaginabas");
const P0 = k.postura("encorvada", null, 0, { brazoA: -0.1, codoA: 1.1, cuello: -0.2 }), S = co.medidas(P0);
const cam = (t) => ({ x: S.cabeza[0] + 30, y: S.cabeza[1] + 150, z: mz(2.5, 2.8, su(tr(t, T0, Tima))) });
export function dibuja(g, t) {
  const c = cam(t), u = su(tr(t, Tdue - 0.2, Tdue + 0.4));
  co.escenaCuarto(g, t, c, { P: k.postura("encorvada", null, 0, { brazoA: -0.1 * u, codoA: 1.1 * u, cuello: -0.2 * u }), luna: 0.58, oscuro: 0.12 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
