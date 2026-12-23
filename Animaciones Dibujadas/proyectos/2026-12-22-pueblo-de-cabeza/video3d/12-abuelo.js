import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// El abuelo, de cabeza, hizo la pregunta prohibida.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const ab = k.personaje(E, m.ROPA.abuelo); m.barbaCorta(ab);
  const V = Array.from({ length: 2 }, (_, i) => m.vecino(E, i));
  k.luz(E, { pos: [-3, 3, 7], color: "#ffe0b8", fuerza: 50, alcance: 15 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    m.gira(ab, { pos: [0, 0, 0], rumbo: 0.15, pose: { ...m.poseManos(t * 3, 0.15), bd: [PI - 0.4, 0.5], pi: [0.7, 0.2], pd: [0.1, 0.3] }, cara: "decidido", boca: k.bocaHabla(t, desde, hasta) }); V.forEach((p, i) => m.gira(p, { pos: [i ? 5 : -5, 0, -7], pose: m.poseManos(t * 3 + i, 0.2), cara: "susto" }));
    k.camara(E, { pos: [-3.4 + 3 * u, 1.8 + 0.4 * u, 11 - 2.4 * u], mira: [0, 1.5, 0], fov: 50, giro: -0.1 + 0.12 * u }, { t, mano: 0.35 });
  };
}
