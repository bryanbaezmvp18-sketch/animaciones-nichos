import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Te quedaste callado,» Corte: de cerca, se tapa la boca con la mano.
export const desde = (vv) => vv.frase(2).inicio;
export const entrada = "barrido";
const T0 = f(2).inicio, Tcal = f(2).t("callado"), Ttra = f(2).t("tragaste");
const S = p.medidas(k.postura("mano a la boca"));
const cam = (t) => ({ x: S.cabeza[0] + 10, y: S.cabeza[1] + 110, z: mz(2.8, 3.2, su(tr(t, T0, Ttra))) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaCuarto(g, t, c, { P: k.postura("encorvada", "mano a la boca", su(tr(t, T0, Tcal + 0.1))), luna: 0.62, oscuro: 0.15 });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.35 });
}
