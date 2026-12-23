import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Todo el pueblo se congela y lo mira.
export default function ({ desde, hasta }) {
  const E = m.raro(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const V = Array.from({ length: 10 }, (_, i) => m.vecino(E, i));

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const g = k.suave(k.tramo(t, desde + 0.2, desde + 0.7)); m.gira(yo, { pos: [0, 0, 0], ang: 0, alto: 5.3, rumbo: PI, pose: { ...Q, bi: [0.2, 0.35], bd: [0.2, 0.35] }, cara: "miedo" }); V.forEach((p, i) => { const x = [-4.6, 4.4, -2.4, 2.2, 0][i % 5] * 1.1, z = -8 - Math.floor(i / 5) * 6 - (i % 3); m.gira(p, { pos: [x, 0, z], rumbo: (i % 2 ? 1.9 : -1.9) * (1 - g), pose: m.poseManos(i, 0.3), cara: "sospecha" }); });
    k.camara(E, { pos: [0.4 - 0.4 * u, 6.4 - 2.4 * u, 11 - 2 * u], mira: [0, 3.4, -6], fov: 58, giro: 0.06 - 0.06 * u }, { t, mano: 0.2 });
  };
}
