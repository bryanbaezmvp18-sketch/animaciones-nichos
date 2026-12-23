import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// El letrero de la única regla.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const V = Array.from({ length: 2 }, (_, i) => m.vecino(E, i));
  m.letreroRegla(E, [0, 0, -3], 0.05);
  k.luz(E, { pos: [0, 8, 6], color: "#ffffff", fuerza: 40, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => m.gira(p, { pos: [i ? 5.4 : -5.4, 0, -4], rumbo: i ? -0.6 : 0.6, pose: m.poseManos(t * 4 + i, 0.3), cara: "sospecha" }));
    k.camara(E, { pos: [-5 + 5 * u, 2 + 4 * u, 14 - 2.6 * u], mira: [0, 6.2, -3], fov: 54, giro: 0.2 - 0.2 * u }, { t, mano: 0.4 });
  };
}
