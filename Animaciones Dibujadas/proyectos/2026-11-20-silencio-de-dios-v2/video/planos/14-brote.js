import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escena, momentos as r, SEM } from "../tierra.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «…debajo de la tierra, antes de convertirse en un árbol.» Barrido hacia arriba en «debajo»: la cámara sube con el
// brote, rompe la tierra y se aleja mientras crece el árbol.
export const desde = (vv) => vv.frase(7).t("debajo") - 0.04;
export const entrada = "barrido-v";
const cx = cl([[r.Tdeb - 0.2, SEM[0]], [r.Tantes, SEM[0]], [r.Tarbol + 0.4, 60]]), cy = cl([[r.Tdeb - 0.2, 900], [r.Tantes, 120], [r.Tarbol + 0.4, -560], [r.Tcrec8, -590]]), cz = cl([[r.Tdeb - 0.2, 1.6], [r.Tantes, 1.2], [r.Tarbol + 0.4, 0.8], [r.Tcrec8, 0.78]]);
const cam = (t) => ({ x: cx(t), y: cy(t), z: cz(t) });
export const desenfoque = m.desenfoqueDe(cam);
export function dibuja(g, t) {
  const c = cam(t);
  escena(g, t, c);
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.45, bokeh: 0.5 });
}
