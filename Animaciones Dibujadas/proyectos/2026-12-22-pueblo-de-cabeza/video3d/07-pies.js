import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Bosque de pies en el aire: uno se descuida y casi baja.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const V = Array.from({ length: 7 }, (_, i) => m.vecino(E, i));
  const yo = k.personaje(E, m.ROPA.nino);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => m.gira(p, { pos: [(i % 4) * 3.4 - 5.4, 0, -3 - Math.floor(i / 4) * 4], pose: { ...m.poseManos(t * 5 + i, 0.5), pi: [0.5 * Math.sin(t * 5 + i), 0.3], pd: [-0.5 * Math.sin(t * 5 + i), 0.3] }, cara: "preocupada" })); const b = k.pulso(t, v.frase(3).t("jamás") + 0.35, 0.8); m.gira(yo, { pos: [0.2, 0, 2], ang: PI - 0.75 * b, pose: { ...m.poseManos(t * 20, 0.15 + 0.5 * b), pd: [-0.2, 1.1 * b] }, cara: "susto" });
    k.camara(E, { pos: [-3 + 4 * u, 5.6 - 1.2 * u, 13.5], mira: [0, 1.2 - 0.3 * u, 0], fov: 56, giro: -0.14 + 0.24 * u }, { t, mano: 0.5 });
  };
}
