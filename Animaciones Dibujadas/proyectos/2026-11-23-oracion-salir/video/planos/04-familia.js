import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…y la de mi familia en tus manos.» Barrido al comedor: su familia (su pareja y su hijo) desayunando; en «manos» dos
// manos enormes de luz los rodean.
export const desde = "la";
export const entrada = "barrido";
const T0 = f(2).t("la"), Tfam = f(2).t("familia"), Tman = f(2).t("manos"), Tfin = f(3).inicio;
const PP = k.postura("de pie", null, 0, { brazoA: 0.5, codoA: 0.9 }), PH = k.postura("de pie", null, 0, { brazoA: 0.6, codoA: 0.6, cuello: -0.2 });
const cam = (t) => ({ x: 540, y: mz(1180, 1120, su(tr(t, T0, Tfin))), z: mz(1.0, 0.92, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), u = su(tr(t, Tman - 0.3, Tman + 0.5));
  p.escenaComedor(g, t, c, { gente: [{ P: PP, x: 360, ropa: p.PAREJA, triste: 0 }, { P: PH, x: 690, esc: 0.62, mira: -1, ropa: p.HIJO, triste: 0 }], extra(g) {
    m.manoLuz(g, 170, 1180, 2.3, 0.55, u); m.manoLuz(g, 910, 1180, 2.3, -0.55, u);
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 + 0.2 * u });
}
