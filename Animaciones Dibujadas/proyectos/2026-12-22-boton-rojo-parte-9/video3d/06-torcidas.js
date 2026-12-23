import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Travelling a ras de suelo: las casas se inclinan sobre la cámara.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E);
  B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 2 ? 1 : 0.05);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const z = 6 - 20 * l; k.camara(E, { pos: [5 - 9 * u, 1.4 + 1.6 * u, z + 6], mira: [-13 + 25 * u, 9.5, z - 13], fov: 74, giro: 0.25 - 0.45 * u }, { t, mano: 0.5 });
  };
}
