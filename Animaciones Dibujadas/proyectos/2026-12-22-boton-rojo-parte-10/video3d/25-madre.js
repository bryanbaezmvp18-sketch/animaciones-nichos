import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su madre corre decidida hacia la cámara.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const ma = k.personaje(E, m.ROPA.madre), L = k.luz(E, { pos: [2, 5, 4], color: "#ffd0e0", fuerza: 40, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const z = -6 + 12 * q; L.position.z = z + 7; ma.poner({ pos: [0, 0, z], rumbo: 0, pose: { ...k.poseCorre(t * 15, 1.3), bd: [2.4, 0.3], tronco: 0.25 }, cara: "grita", boca: 0.6 });
    k.camara(E, { pos: [2.4 - 3.4 * u, 2 + u, z + 8.6], mira: [0, 4, z], fov: 54, giro: 0.12 - 0.2 * u }, { t, mano: 1 });
  };
}
