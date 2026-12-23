import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// …y se deshace en cubos que suben al cielo.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const V = Array.from({ length: 4 }, (_, i) => m.vecino(E, i));
  const I = desde + 0.12, D = m.trozos(E, { en: I, centro: [0, 2.8, 0], n: 130, colores: ["#f2b63c", "#8a5a3c", "#2f3f6a"], fuerza: 3.2, tam: 0.55, dir: [0, 0.6, 0.1], grav: -16, caja: [1, 2.6, 0.5] }); k.rafaga(E, { en: I, centro: [0, 3, 0], n: 80, color: "#ffe9a0", fuerza: 7 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); m.gira(V[2], { visible: t < I, pos: [0, 0, 0], pose: m.poseManos(t * 30, 0.2), cara: "grita", boca: 0.9 }); [0, 1, 3].forEach((j, i) => m.gira(V[j], { pos: [i * 4.6 - 4.6, 0, -6], rumbo: PI * 0.9 * k.suave(l), pose: m.poseManos(t * 8 + i, 0.6), cara: "miedo" }));
    k.camara(E, { pos: [-2 + 3 * u, 1.6 + 2 * u, 13], mira: [0, 1.8 + 3 * u, 0], fov: 56, giro: 0.12 - 0.12 * u }, { t, mano: 0.6 });
  };
}
