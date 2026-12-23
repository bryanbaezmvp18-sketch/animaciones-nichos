import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su cara de espanto: el fondo se estira.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [2.5, 4.2, 2.5], color: "#ffc98a", fuerza: 46, alcance: 12 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); yo.poner({ pos: [0, 0, -1], rumbo: 0.1, pose: { ...k.POSE_QUIETA, bi: [0.3, 0.3], bd: [0.3, 0.3], tronco: -0.05 * u }, cara: "susto" }); lu.poner({ pos: [-3.6, 0, -5], rumbo: 0.5, pose: k.poseRespira(t), cara: "triste" }); const f = 62 - 30 * u, d = 4.1 / Math.tan(f * Math.PI / 360); k.camara(E, { pos: [0.6 - 0.6 * u, 4.6, -1 + d], mira: [0, 4.4, -1], fov: f, giro: 0.06 * u }, { t, mano: 0.4 });
  };
}
