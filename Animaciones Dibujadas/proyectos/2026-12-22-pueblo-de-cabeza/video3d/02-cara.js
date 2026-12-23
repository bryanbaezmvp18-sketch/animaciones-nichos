import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Primer plano: él, de cabeza y tan tranquilo.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const V = Array.from({ length: 3 }, (_, i) => m.vecino(E, i));
  k.luz(E, { pos: [-3, 4, 9], color: "#ffe8d0", fuerza: 40, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => m.gira(p, { pos: [i * 4 - 5, 0, -9 - i * 3 + q * 2], pose: m.poseManos(t * 8 + i), cara: "feliz" })); m.gira(yo, { pos: [0, 0, q * 1.2], rumbo: 0.1, pose: m.poseManos(t * 8, 0.7), cara: "sonrisa" });
    k.camara(E, { pos: [2.6 - 2.8 * u, 1.4 + 0.5 * u, 9.6 - 1.4 * u], mira: [0, 1.3, 0.6], fov: 52, giro: 0.14 - 0.2 * u }, { t, mano: 0.35 });
  };
}
