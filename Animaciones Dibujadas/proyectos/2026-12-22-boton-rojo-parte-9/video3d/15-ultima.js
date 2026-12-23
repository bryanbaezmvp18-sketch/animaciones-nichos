import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su cara: detrás se apagan las últimas luces y queda a oscuras.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ sol: 1.1, ambiente: 1.1, luna: false }), B = m.barrio(E, { z0: -8 });
  const yo = k.personaje(E, m.ROPA.prota);
  const L = k.luz(E, { pos: [2, 6, 6], color: "#ffb866", fuerza: 80, alcance: 16 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const n = [0.1, 0.33, 0.56].filter((d) => q > d).length; B.luces((i) => i < 3 - n ? 1 : 0); L.intensity = 90 - 26 * n; yo.poner({ pos: [0, 0, 0], rumbo: 0.5 - 0.8 * u, pose: { ...k.POSE_QUIETA, bi: [0.5, 0.3], bd: [0.5, 0.3], cab: [0.5 - u, 0, 0] }, cara: "miedo" });
    k.camara(E, { pos: [2 - 2.6 * u, 4.6, 9 - 2 * u], mira: [0, 4.4, 0], fov: 48, giro: 0.08 * u }, { t, mano: 0.5 });
  };
}
