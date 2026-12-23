import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él no entiende; Luna se esconde detrás.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [-3, 6, 6], color: "#ffd8b8", fuerza: 70, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ pos: [0, 0, 0], rumbo: -0.2, pose: { ...k.POSE_QUIETA, bi: [0.2, 0.2], bd: [-0.3, 0.4] }, cara: "preocupada" }); lu.poner({ pos: [1.9, 0, -1.8], rumbo: -0.3, pose: { ...k.POSE_QUIETA, bi: [1.5, 0.1] }, cara: "enojado" });
    k.camara(E, { pos: [3 - 2.4 * u, 4.2, 10.4 - 1.8 * u], mira: [0.5, 4, 0], fov: 48, giro: 0.06 }, { t, mano: 0.35 });
  };
}
