import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Las ventanas se apagan una por una, del fondo hacia él.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E);
  const yo = k.personaje(E, m.ROPA.prota);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    B.luces((i) => t > desde + 0.4 + (6 - i) * 0.15 ? 0 : 1); yo.poner({ pos: [0, 0, 5], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [0.3, 0.35], bd: [0.3, 0.35], tronco: -0.08 * u } });
    k.camara(E, { pos: [2.5 - 2 * u, 5 + 3 * u, 14.5 + 1.5 * u], mira: [0, 7, -26], fov: 62, giro: -0.06 + 0.06 * u }, { t, mano: 0.4 });
  };
}
