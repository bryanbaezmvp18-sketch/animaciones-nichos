import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El rayo cruza la explanada directo hacia él.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ot = k.personaje(E, m.ROPA.prota), R = m.rayo(E);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); const w = k.entra(k.tramo(t, desde, hasta + 0.1));
    ot.poner({ pos: [0, 0, -26], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [1.55, -0.3], bd: [1.55, -0.3] }, cara: "sonrisa", ojosRojos: true });
    yo.poner({ pos: [0, 0, 5], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [1.2, 0.5], bd: [1.2, 0.5], tronco: -0.12 } }); R([0, 3.6, -23], [0, 3.8, 4], 0.12 + 0.78 * w, t, 1.1);
    k.camara(E, { pos: [5.5 - 3 * u, 5.5 - 1.5 * u, 13 - 1.5 * u], mira: [0, 3.8, -6 + 5 * u], fov: 56, giro: -0.14 + 0.1 * u }, { t, mano: 0.9 });
  };
}
