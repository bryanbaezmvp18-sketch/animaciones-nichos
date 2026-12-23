import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara sube de sus zapatos a su cara: Luna.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [2.5, 4.2, 2.5], color: "#ffc98a", fuerza: 46, alcance: 12 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); lu.poner({ pos: [0, 0, -2], rumbo: 0.1, pose: { ...k.poseRespira(t), bi: [0.9, -0.4], bd: [0.9, -0.4] }, cara: "preocupada" }); k.camara(E, { pos: [-2.6 + 2.8 * u, 1 + 2.8 * u, 5.4 - 0.6 * u], mira: [0, 1.2 + 2.3 * u, -2], fov: 50, giro: 0.12 - 0.12 * u }, { t, mano: 0.3 });
  };
}
