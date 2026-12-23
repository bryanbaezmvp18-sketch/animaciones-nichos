import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// La primera grieta nace bajo sus pies.
export default function ({ desde, hasta }) {
  const E = m.raro(), C = m.cristal(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const X = m.grietas(E, [0, 0.06, 0.8], { largo: 9 });
  k.luz(E, { pos: [0, 1.4, 5], color: "#c9f1ff", fuerza: 6, alcance: 12 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(k.sale(k.tramo(t, desde + 0.12, hasta + 0.3)) * 0.8); m.gira(yo, { pos: [0, 0, 0], ang: 0, alto: 5.3, rumbo: 0, pose: { ...Q, pi: [0.05, 0.12], pd: [-0.05, 0.12] }, cara: "miedo" });
    k.camara(E, { pos: [-2.6 + 2.6 * u, 3 + 1.2 * u, 9], mira: [0, 0.5, 0.4], fov: 54, giro: -0.12 + 0.12 * u }, { t, mano: 0.5, golpes: [desde + 0.12], fuerza: 0.6 });
  };
}
