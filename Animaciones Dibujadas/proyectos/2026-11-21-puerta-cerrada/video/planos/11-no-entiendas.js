import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Hoy quizás no entiendas por qué sucedió.» Corte: sentada en el suelo, de espaldas a la puerta cerrada, confundida.
export const desde = "hoy";
export const entrada = "barrido";
const T0 = f(7).inicio, Tent = f(7).t("entiendas"), Tfin = f(8).inicio;
const P = k.postura("en el suelo");
const cam = (t) => ({ x: mz(420, 400, su(tr(t, T0, Tfin))), y: mz(1450, 1420, su(tr(t, T0, Tfin))), z: mz(1.45, 1.7, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaPasillo(g, t, c, { abre: 0, luz: 0.3, gente: [{ P: k.postura("en el suelo", null, 0, { cuello: 0.3 * Math.sin((t - T0) * 1.5) * su(tr(t, Tent - 0.2, Tent + 0.3)) - 0.2 }), x: 430, y: p.SUELO - k.alturaCadera(P) + 10, mira: -1, triste: 0.9 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
