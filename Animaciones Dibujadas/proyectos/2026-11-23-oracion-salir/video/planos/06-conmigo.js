import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «…pero confío en que tú caminarás conmigo.» Corte a la calle de la ciudad, de mañana: camina por la acera; en
// «caminarás» aparece a su lado una figura de luz que camina con ella.
export const desde = "pero";
const T0 = f(3).t("pero"), Tcam = f(3).t("caminaras"), Tfin = f(4).inicio;
const xEn = (t) => mz(-100, 500, tr(t, T0, Tfin));
const cam = (t) => ({ x: xEn(t) + 80, y: 1200, z: 1.0 });
export function dibuja(g, t) {
  const c = cam(t), x = xEn(t), P = k.andando((t - T0) * 6.5), luz = su(tr(t, Tcam - 0.3, Tcam + 0.4));
  p.escenaCalle(g, t, c, { hora: 0, niebla: 0.25 * (1 - su(tr(t, T0, Tcam))), gente: [{ P, x, vida: false, triste: 0 }], extra(g) {
    const Pl = k.andando((t - T0) * 6.5 + 0.5);
    g.save(); g.translate(0, -120); p.figuraLuz(g, t, x + 150, Pl, luz); g.restore();
  } });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.5 });
}
