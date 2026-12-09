import * as k from "#kit";
import { v } from "#voz";
import * as m from "../mundo.js";
import { escena, momentos as r, SEM } from "../tierra.js";
const { suave: su, tramo: tr, mez: mz } = k;
const cl = k.claves;
// «Así también puede estar creciendo tu bendición.» Destello en «Así»: el árbol florece con flores de luz; bajan
// rayos de la copa; resplandor.
export const desde = (vv) => vv.frase(8).inicio;
export const entrada = "destello";
const T0 = v.frase(8).inicio;
const cam = (t) => { const u = su(tr(t, T0, r.Tfin)); return { x: 70, y: mz(-600, -640, u), z: mz(0.82, 0.95, u) }; };
export function dibuja(g, t) {
  const c = cam(t);
  const vel = escena(g, t, c);
  const copa = [540 + (SEM[0] - c.x) * c.z, 960 + (-780 - c.y) * c.z];
  k.rayosLuz(g, t, copa[0], copa[1], 0, 800, 1300, 0.8 * su(tr(t, r.Tcrec8 - 0.3, r.Tbend)));
  m.acabado(g, t, { dx: c.x, dy: c.y, bloom: 0.7, velo: vel });
}
