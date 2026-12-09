import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «Protégeme de todo peligro,» Zoom: se detiene en la acera; una cúpula de luz se forma a su alrededor.
export const desde = (vv) => vv.frase(4).inicio;
export const entrada = "zoom";
const T0 = f(4).inicio, Tpel = f(4).t("peligro"), Tfin = f(4).t("de", 2);
const cam = (t) => ({ x: 480, y: mz(1250, 1300, su(tr(t, T0, Tfin))), z: mz(1.1, 0.95, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t);
  p.escenaCalle(g, t, c, { hora: 0, gente: [{ P: k.postura("de pie", "mira arriba", 0.4), x: 480, triste: 0 }], extra(g) {
    p.cupula(g, t, 480, p.SUELO - 120, 470, tr(t, T0 + 0.1, Tpel + 0.3));
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
