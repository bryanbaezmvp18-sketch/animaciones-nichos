import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El gigante completo entre los edificios, y él diminuto.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); G.poner({ pos: [0, 0, -34], esc: 7, rumbo: 0, pose: { ...k.poseAnda(q * 4, 0.7), bi: [0.3, 0.5], bd: [0.3, 0.5], cab: [0, 0.35, 0] }, cara: "sonrisa", ojosRojos: true });
    yo.poner({ pos: [-1, 0, 4], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [0.4, 0.4], cab: [0, -0.45, 0] } });
    k.camara(E, { pos: [-9 + 7 * u, 2 + 6 * u, 20 - 2 * u], mira: [0, 19, -30], fov: 66, giro: -0.12 + 0.16 * u }, { t, mano: 0.7, golpes: [desde + 0.3], fuerza: 0.8 });
  };
}
