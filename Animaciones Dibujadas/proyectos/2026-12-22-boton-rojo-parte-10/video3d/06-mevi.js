import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su cara iluminada desde arriba, mirando su propio cuerpo.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);
  const yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [0, 11, 3.5], color: "#dff6ff", fuerza: 80, alcance: 20 });
  k.particulas(E, "brillos", { centro: [0, 6, 0], caja: [8, 9, 5], n: 120, color: "#dff6ff" });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ pos: [0, 0, 0], rumbo: 0.1, pose: { ...k.POSE_QUIETA, bi: [0.2, 0.3], bd: [0.2, 0.3], cab: [0, -0.32, 0] }, cara: "susto" });
    k.camara(E, { pos: [-3 + 2.6 * u, 6.6 - 1.6 * u, 8.6 - 2 * u], mira: [0, 4.6, 0], fov: 46, giro: 0.1 - 0.12 * u }, { t, mano: 0.35 });
  };
}
