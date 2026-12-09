import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import * as p from "../padre.js";
const { suave: su, tramo: tr, mez: mz } = k;
const f = (n) => v.frase(n);
const u = (t) => tr(t, T0, Tfin);
// «No nos dejes caer en la tentación» Barrido hacia abajo: de noche en la calle, nubes oscuras la rodean y le hablan; ella se aparta.
export const desde = (vv) => vv.frase(5).inicio;
export const entrada = "barrido-abajo";
const T0 = f(5).inicio, Tfin = f(5).t("y");
export function dibuja(g, t) {
  p.fondo(g, "calle-noche-lluvia", t, T0, Tfin, { z0: 1.04, z1: 1.12, oscuro: 0.35 });
  p.ella(g, t, 540, 1800, 1.1, { cara: "preocupada", pose: "se abraza", giro: -0.3, semilla: 6 });
  const r = su(tr(t, T0, f(5).t("tentacion")));
  [[200, 900], [880, 1000], [260, 1300], [860, 1400]].forEach(([x, y], i) => p.nubeOscura(g, t, mz(x < 540 ? -200 : 1280, x, r) + Math.sin(t * 2 + i) * 20, y, 110, 0.9 * r, i === 1 ? 0.5 : 0));
  p.frio(g, 0.2);
  p.velo(g);
  m.acabado(g, t, { bloom: 0.4, bokeh: 0.5 });
}
