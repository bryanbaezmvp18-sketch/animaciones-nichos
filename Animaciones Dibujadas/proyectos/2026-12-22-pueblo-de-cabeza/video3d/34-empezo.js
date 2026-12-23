import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Las grietas corren por toda la calle; el abuelo corre hacia él.
export default function ({ desde, hasta }) {
  const E = m.raro(), C = m.cristal(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const X = m.grietas(E, [0, 0.06, 0], { n: 15, largo: 26, semilla: 8 }), ab = k.personaje(E, m.ROPA.abuelo);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(k.tramo(t, desde - 0.1, hasta)); m.gira(yo, { pos: [0, 0, 0], ang: 0, alto: 5.3, rumbo: 0, pose: { ...Q, bi: [0.3, 1.1], bd: [0.3, 1.1], pi: [0.1, 0.35], pd: [0.1, 0.35], cab: [0, 0.4, 0] }, cara: "grita", boca: 0.8 }); m.gira(ab, { pos: [1.4, -5.45, -4 + 3 * l], ang: PI, alto: 5.3, rumbo: 0, pose: k.poseCorre(t * 14), cara: "grita" });
    k.camara(E, { pos: [4 - 4 * u, 9 + 2 * u, 12.5], mira: [0, 0.4, -1.5], fov: 58, giro: 0.24 - 0.2 * u }, { t, mano: 0.9, golpes: [desde + 0.05, desde + 0.3], fuerza: 0.8 });
  };
}
