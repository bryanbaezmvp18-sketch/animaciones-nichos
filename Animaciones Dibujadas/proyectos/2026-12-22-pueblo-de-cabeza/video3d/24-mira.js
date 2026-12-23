import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Visto desde el otro lado del suelo: se agacha y mira.
export default function ({ desde, hasta }) {
  const E = m.raro(), C = m.cristal(E);
  const yo = k.personaje(E, m.ROPA.nino);
  k.luz(E, { pos: [0, -2, 6], color: "#fff4e0", fuerza: 14, alcance: 18 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    m.gira(yo, { pos: [0, 0, 0], ang: 0, alto: 5.3, rumbo: 0, pose: { ...Q, tronco: 0.85 * k.suave(l), cab: [0, 0.35, 0], bi: [0.9 * l, 0.3], bd: [0.9 * l, 0.3] }, cara: "sospecha" });
    k.camara(E, { pos: [-1.8 + 1.8 * u, -2.4 - 0.6 * u, 8.4 - u], mira: [0, 3 - 0.4 * u, 0.6], fov: 58, giro: 0.14 - 0.14 * u }, { t, mano: 0.3 });
  };
}
