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
// «Quizás hoy no entiendas por qué» Corte: sentada en el suelo, de espaldas a la puerta cerrada, confundida.
export const desde = (vv) => vv.frase(7).inicio;
const T0 = f(7).inicio, Tent = f(7).t("entiendas"), Tfin = f(7).t("esa");
const P = k.postura("en el suelo");
const cam = (t) => ({ x: mz(420, 400, su(tr(t, T0, Tfin))), y: mz(1450, 1420, su(tr(t, T0, Tfin))), z: mz(1.45, 1.7, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  pu.escenaPasillo(g, t, c, { abre: 0, luz: 0.3, gente: [{ P: k.postura("en el suelo", null, 0, { cuello: 0.3 * Math.sin((t - T0) * 1.5) * su(tr(t, Tent - 0.2, Tent + 0.3)) - 0.2 }), x: 430, y: pu.SUELO - k.alturaCadera(P) + 10, mira: -1, triste: 0.9 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
