import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Cámara lenta: gira en el aire, los pies van hacia abajo.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const V = Array.from({ length: 4 }, (_, i) => m.vecino(E, i));
  k.luz(E, { pos: [0, 5, 8], color: "#ffe8d0", fuerza: 40, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    m.gira(yo, { pos: [0, 2.4 * (1 - 0.75 * l) + 0.9 * Math.sin(PI * l), 0], rumbo: 0.2, ang: PI * 0.76 * (1 - 0.86 * k.suave(l)), pose: { ...Q, bi: [2.2, 0.9], bd: [2.4, 1.0], pi: [0.7, 0.3], pd: [-0.4, 0.4] }, cara: "grita", boca: 0.9 }); V.forEach((p, i) => m.gira(p, { pos: [i * 4.4 - 6.6, 0, -8], pose: m.poseManos(t, 0.1), cara: "susto" }));
    k.camara(E, { pos: [-3 + 4 * u, 2 + u, 13 - 1.5 * u], mira: [0, 4.4 - 0.8 * u, 0], fov: 56, giro: -0.4 + 0.4 * u }, { t, mano: 0.4 });
  };
}
