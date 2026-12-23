import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// «En este pueblo»: vuelo rasante sobre los tejados hacia la luna.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    k.camara(E, { pos: [-7 + 9 * u, 30 - 11 * u, 32 - 22 * u], mira: [0, 13 - 2 * u, -40], fov: 62, giro: -0.2 + 0.25 * u }, { t, mano: 0.35 });
  };
}
