import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Un barrido por sus caras: nadie parpadea.
export default function ({ desde, hasta }) {
  const E = m.raro(); m.pueblo2(E);
  const V = Array.from({ length: 5 }, (_, i) => m.vecino(E, i));
  k.luz(E, { pos: [0, 3, 6], color: "#ffd8e8", fuerza: 40, alcance: 20 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => m.gira(p, { pos: [i * 3.4 - 6.8, 0, 0], rumbo: 0.12 * (2 - i), pose: m.poseManos(0, 0), cara: i % 2 ? "enojado" : "sospecha", parpadeo: 1 }));
    k.camara(E, { pos: [-6.8 + 13.6 * u, 1.5, 10.5], mira: [-6.4 + 12.8 * u, 1.3, 0], fov: 50, giro: 0.1 * Math.sin(q * 3) }, { t, mano: 0.3 });
  };
}
