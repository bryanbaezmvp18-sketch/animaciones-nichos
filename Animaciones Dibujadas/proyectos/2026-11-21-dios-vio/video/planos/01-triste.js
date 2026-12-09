import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «¿Sabes qué es lo más triste?» Fotograma 0: la cámara entra deprisa en el cuarto a oscuras hasta ella, sentada al
// borde de la cama, encorvada; golpe de zoom en «triste».
export const desde = 0;
const Ttri = f(1).t("triste"), Tq = f(1).t("que", 2);
const P = k.postura("encorvada"), S = p.medidas(P);
const lz = Math.log;
const cx = cl([[0, 470], [0.85, S.cabeza[0] + 50], [Tq, S.cabeza[0] + 45]]), cy = cl([[0, 1180], [0.85, S.cabeza[1] + 170], [Tq, S.cabeza[1] + 160]]);
const cz = cl([[0, lz(0.95)], [0.85, lz(2.0)], [Tq, lz(2.15)]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: Math.exp(cz(t)) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = m.conGolpe(cam(t), k.golpeZoom(t, Ttri, 0.07));
  p.escenaCuarto(g, t, c, { P, luna: 0.6, oscuro: 0.15 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
