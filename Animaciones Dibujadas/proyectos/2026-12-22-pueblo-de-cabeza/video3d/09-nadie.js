import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Los vecinos cuchichean y vigilan.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const V = Array.from({ length: 3 }, (_, i) => m.vecino(E, i));
  k.luz(E, { pos: [0, 3, 7], color: "#ffe8d0", fuerza: 40, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => m.gira(p, { pos: [i * 3.3 - 3.3, 0, i === 1 ? -1 : 0], rumbo: [0.5, 0, -0.5][i], pose: { ...m.poseManos(t * 3 + i, 0.2), cab: [0.5 * Math.sin(t * 6 + i * 2), -0.1, 0] }, cara: ["sospecha", "miedo", "sospecha"][i] }));
    k.camara(E, { pos: [-3.5 + 5 * u, 1.3 + 0.6 * u, 13 - 1.5 * u], mira: [0, 1.4, 0], fov: 52, giro: 0.1 - 0.14 * u }, { t, mano: 0.35 });
  };
}
