import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Un vecino levanta el pie para preguntar.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const V = Array.from({ length: 4 }, (_, i) => m.vecino(E, i));
  k.luz(E, { pos: [3, 4, 7], color: "#ffe8d0", fuerza: 40, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    m.gira(V[2], { pos: [0, 0, 0], rumbo: 0.1, pose: { ...m.poseManos(t * 3, 0.15), pd: [0.2, 0.7 + 0.25 * Math.sin(t * 14)] }, cara: "sorpresa", boca: 0.3 + 0.3 * Math.sin(t * 16) }); [0, 1, 3].forEach((j, i) => m.gira(V[j], { pos: [i * 4.4 - 4.4, 0, -6], rumbo: 0, pose: m.poseManos(t * 3 + i, 0.2), cara: "miedo" }));
    k.camara(E, { pos: [2.5 - 2.5 * u, 2.6 + 0.6 * u, 12.5 - 2 * u], mira: [0, 1.7, 0], fov: 52, giro: -0.08 + 0.08 * u }, { t, mano: 0.35 });
  };
}
