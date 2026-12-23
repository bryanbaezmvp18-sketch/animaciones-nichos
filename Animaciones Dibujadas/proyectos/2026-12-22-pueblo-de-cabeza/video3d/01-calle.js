import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Parece un pueblo normal… la cámara gira y todos están de cabeza.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const V = Array.from({ length: 9 }, (_, i) => m.vecino(E, i));
  const yo = k.personaje(E, m.ROPA.nino);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => m.gira(p, { pos: [((i * 37) % 9) - 4.2, 0, 1 - i * 5 + (i % 2 ? 1 : -1) * q * 2.4], rumbo: i % 2 ? 0 : PI, pose: m.poseManos(t * 8 + i), cara: "sonrisa" })); m.gira(yo, { pos: [0.2, 0, 5 + q * 1.6], rumbo: 0, pose: m.poseManos(t * 8), cara: "feliz" });
    k.camara(E, { pos: [-1.5 + 2 * u, 4.4 - 0.8 * u, 19 - 3 * u], mira: [0, 0.3 + 3.0 * (1 - k.suave(k.tramo(t, 0.25, 0.95))), -6], fov: 62, giro: PI * (1 - k.suave(k.tramo(t, 0.25, 0.95))) }, { t, mano: 0.35 });
  };
}
