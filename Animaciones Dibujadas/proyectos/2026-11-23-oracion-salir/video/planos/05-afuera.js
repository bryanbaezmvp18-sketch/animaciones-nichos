import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../piezas.js";
import { puerta } from "../puerta.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
const f = (n) => v.frase(n);
// «No sé qué me espera allá afuera,» Zoom: abre la puerta de casa: afuera, todo es niebla luminosa.
export const desde = (vv) => vv.frase(3).inicio;
export const entrada = "zoom";
const T0 = f(3).inicio, Tesp = f(3).t("espera"), Tafu = f(3).t("afuera"), Tfin = f(3).t("pero");
const cam = (t) => ({ x: mz(500, 620, su(tr(t, T0, Tfin))), y: mz(1250, 1240, su(tr(t, T0, Tfin))), z: mz(1.0, 1.35, su(tr(t, T0, Tfin))) });
export function dibuja(g, t) {
  const c = cam(t), abre = su(tr(t, T0, Tafu + 0.2));
  p.escenaRecibidor(g, t, c, { sinLlaves: true, abre: 0.9 * abre, niebla: 1, gente: [{ P: k.postura("de pie", "sostiene algo", 0.6 * (1 - abre)), x: 380, triste: 0.3 }] });
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.55 });
}
