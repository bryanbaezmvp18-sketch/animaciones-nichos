import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Él entiende: su mundo entero se da la vuelta.
export default function ({ desde, hasta }) {
  const E = m.raro(), C = m.cristal(E);
  const yo = k.personaje(E, m.ROPA.nino);
  k.luz(E, { pos: [3, 5, 7], color: "#e8e0ff", fuerza: 50, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    m.gira(yo, { pos: [0, 0, 0], ang: 0, alto: 5.3, rumbo: 0.06, pose: { ...k.poseManosCabeza(0.9), cab: [0, 0.05, 0] }, cara: "susto" });
    k.camara(E, { pos: [0.8 - 0.8 * u, 4.3, 10.5 - 3.4 * k.entra(l)], mira: [0, 4.2, 0], fov: 50, giro: 0.5 * k.entra(l) }, { t, mano: 0.4 });
  };
}
