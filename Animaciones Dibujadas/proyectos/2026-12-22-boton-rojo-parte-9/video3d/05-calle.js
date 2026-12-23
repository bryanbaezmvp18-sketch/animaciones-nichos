import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se abre la calle entera: casas torcidas y una luna enorme.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E);
  const yo = k.personaje(E, m.ROPA.prota);
  B.luces(() => 1);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ pos: [0, 0, 6], rumbo: Math.PI, pose: { ...k.poseRespira(t), bi: [0.2, 0.25], bd: [0.2, 0.25], cab: [0.5 * Math.sin(q * 3), -0.15, 0] } });
    k.camara(E, { pos: [-2 + 3 * u, 3 + 7 * u, 14 + 4 * u], mira: [0, 6 + 4 * u, -30], fov: 60, giro: 0.08 - 0.08 * u }, { t, mano: 0.3 });
  };
}
