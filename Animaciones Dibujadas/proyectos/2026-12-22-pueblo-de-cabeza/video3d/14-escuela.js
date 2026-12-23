import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// De camino a la escuela, silbando.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const V = Array.from({ length: 3 }, (_, i) => m.vecino(E, i));
  const es = m.alReves(k.casa({ semilla: 9, ancho: 15, fondo: 8, pisos: 2, color: "#f2b06a" })); es.position.set(0, 0, -44); E.pon(es); E.pon(k.letrero({ texto: "ESCUELA", ancho: 11, alto: 3, fondo: "#2a5fb0", pos: [3, 14, -38.5] }));

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const z = -10 + 5 * q; m.gira(yo, { pos: [-1.4, 0, z], rumbo: 0.1, pose: m.poseManos(t * 10, 1.1), cara: "feliz" }); V.forEach((p, i) => m.gira(p, { pos: [i * 4 - 4.4, 0, -20 - i * 3 + q * 3], pose: m.poseManos(t * 9 + i), cara: "feliz" }));
    k.camara(E, { pos: [-4 + 5 * u, 2 + 0.8 * u, z + 12], mira: [0.2, 0.9, z], fov: 54, giro: -0.12 + 0.16 * u }, { t, mano: 0.5 });
  };
}
