import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Un pueblo igual al suyo… con todos de pie.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E, { reves: false });
  const V = Array.from({ length: 10 }, (_, i) => m.vecino(E, i));

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => p.poner({ pos: [(i % 4) * 3.1 - 4.8, 0, 2 - Math.floor(i / 4) * 6 + (i % 2 ? 1 : -1) * q * 2.4], rumbo: i % 2 ? 0 : PI, pose: i % 3 ? k.poseAnda(t * 7 + i) : k.poseSaluda(t * 9), cara: "feliz" }));
    k.camara(E, { pos: [-5 + 7 * u, 7 - 2.6 * u, 18 - 2 * u], mira: [0, 4, -6], fov: 60, giro: -0.1 + 0.1 * u }, { t, mano: 0.4 });
  };
}
