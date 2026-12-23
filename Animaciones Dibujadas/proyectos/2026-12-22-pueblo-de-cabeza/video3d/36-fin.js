import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Flota entre los dos pueblos: ¿cuál es el derecho?
export default function ({ desde, hasta }) {
  const E = m.raro(), C = m.cristal(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const ab = k.personaje(E, m.ROPA.abuelo); m.barbaCorta(ab);
  const D = m.esquirlas(E, desde - 0.9, { n: 120, radio: 11, semilla: 12 }); C.ve(false);
  k.luz(E, { pos: [0, 2, 8], color: "#e8f8ff", fuerza: 60, alcance: 18 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = q * 0.35; D(desde - 0.9 + 0.55 + s * 0.5); m.gira(yo, { pos: [0, -2.7 - 0.9 * q * 0.3, 0], ang: 0.5 + 1.0 * q * 0.6, alto: 5.3, rumbo: 0.2 * q, pose: { ...Q, bi: [1.8, 0.9], bd: [2.6, 0.5], pi: [0.6, 0.3], pd: [-0.4, 0.3] }, cara: "susto" }); m.gira(ab, { pos: [2.6 - 0.2 * q, -8.2, -1.4], ang: PI, alto: 5.3, rumbo: -0.5, pose: { ...Q, bi: [2.7, 0.2], bd: [2.4, 0.4] }, cara: "grita", boca: 0.7 });
    k.camara(E, { pos: [-0.9 + Math.sin(q * 0.8), -0.4, 15.5 + 1.2 * q], mira: [-0.7, -1.4, 0], fov: 60, giro: 0.1 + 0.2 * q }, { t, mano: 0.3 });
  };
}
