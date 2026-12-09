import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escena, momentos as r, SEM } from "../tierra.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…Dios está trabajando en cosas que tus ojos todavía no pueden ver.» Barrido hacia abajo en «Dios»: entre las
// raíces de luz que crecen por toda la tierra; resplandor.
export const desde = (vv) => vv.frase(6).t("dios") - 0.04;
export const entrada = "barrido-abajo";
const cam = (t) => { const u = su(tr(t, r.Tdios, r.Tfin)); return { x: mz(0, 140, u), y: mz(650, 1020, u), z: mz(1.3, 1.12, u) }; };
export function dibuja(g, t) {
  const c = cam(t);
  escena(g, t, c);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.65, bokeh: 0.6 });
}
