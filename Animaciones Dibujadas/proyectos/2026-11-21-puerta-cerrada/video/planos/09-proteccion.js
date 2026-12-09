import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Algunas son una forma de protección.» Zoom a través de la puerta: detrás, el suelo se acaba roto sobre un abismo y
// caen piedras; en «protección», una luz cálida rodea la puerta: la cerraron para protegerla.
export const desde = "algunas";
export const entrada = "zoom";
const T0 = f(5).t("algunas"), Tpro = f(5).t("proteccion"), Tfin = f(6).inicio;
const cx = cl([[T0, 700], [Tpro - 0.4, 520], [Tfin, 330]]), cy = cl([[T0, 1650], [Tpro - 0.4, 1500], [Tfin, 1350]]), cz = cl([[T0, 1.1], [Tpro - 0.4, 0.95], [Tfin, 0.8]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: cz(t) });
export function dibuja(g, t) {
  const c = cam(t);
  p.abismo(g, t, c, su(tr(t, Tpro - 0.3, Tpro + 0.4)));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5, aire: 0.6 });
}
