import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Tirado en los adoquines: la cámara gira desde arriba mientras se incorpora.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E);
  const yo = k.personaje(E, m.ROPA.prota);
  B.luces(() => 1); k.luz(E, { pos: [2, 6, 4], color: "#c9b8ff", fuerza: 70, alcance: 16 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.suave(k.tramo(t, desde + 0.6, hasta + 0.2)); yo.poner({ pos: [0, 0, 2], rumbo: 0.4, tumbado: 1 - 0.55 * s, pose: { ...k.POSE_QUIETA, bi: [0.2, 0.7 - 0.3 * s], bd: [0.3, 0.6 - 0.3 * s], pi: [0.7 * s, 0.1], pd: [0.4 * s, 0.1], cab: [0.4 - 0.6 * s, 0.2 * s, 0] }, cara: q < 0.35 ? "dormido" : "sorpresa" });
    k.camara(E, { pos: [1.5 * u, 13 - 4 * u, 3 + 6 * u], mira: [0, 0.8 + u, 0.5], fov: 52, giro: -0.9 + 0.9 * u }, { t, mano: 0.3 });
  };
}
