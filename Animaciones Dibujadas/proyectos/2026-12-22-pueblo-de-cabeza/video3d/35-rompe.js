import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// ¡El cristal estalla y él cae!
export default function ({ desde, hasta }) {
  const E = m.raro(), C = m.cristal(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const I = desde + 0.25, X = m.grietas(E, [0, 0.06, 0], { n: 15, largo: 26, semilla: 8 }), D = m.esquirlas(E, I, { n: 150 });
  k.luz(E, { pos: [0, 3, 8], color: "#d8f4ff", fuerza: 50, alcance: 18 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const c = Math.max(0, t - I); D(t); X(t < I ? 1 : 0); C.ve(t < I); m.gira(yo, { pos: [0, -4.2 * c * c - 1.2 * c, 0], ang: 0.5 * c, alto: 5.3, rumbo: 0, pose: { ...Q, bi: [2.6, 0.5], bd: [2.6, 0.5], pi: [0.4, 0.3], pd: [-0.3, 0.3], cab: [0, -0.3, 0] }, cara: "grita", boca: 1 });
    k.camara(E, { pos: [-3 + 3 * u, 4.4 - 1.5 * u, 13], mira: [0, 2.4 - 3.4 * k.entra(l), 0], fov: 60, giro: -0.12 + 0.2 * u }, { t, mano: 0.9, golpes: [I, I + 0.3], fuerza: 1.6 });
  };
}
