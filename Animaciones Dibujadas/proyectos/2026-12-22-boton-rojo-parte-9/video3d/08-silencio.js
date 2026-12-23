import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él solo, diminuto; una sombra cruza por detrás.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E);
  const yo = k.personaje(E, m.ROPA.prota);
  B.luces((i) => i > 3 ? 1 : 0); const so = k.personaje(E, m.ROPA.sombra);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ pos: [0, 0, 2 - 2 * q], rumbo: Math.PI + 0.9 * Math.sin(q * 4), pose: { ...k.poseAnda(t * 6, 0.5), bi: [0.3, 0.3], bd: [0.3, 0.3] }, cara: "miedo" }); so.poner({ pos: [-9 + 15 * k.tramo(t, desde + 0.35, desde + 1.0), 0, -15], rumbo: Math.PI / 2, pose: k.poseCorre(t * 15, 1.2) });
    k.camara(E, { pos: [5 - 5 * u, 11 - 6 * u, 13 - 1.5 * u], mira: [0, 3.4, -5], fov: 56, giro: 0.14 - 0.14 * u }, { t, mano: 0.35 });
  };
}
