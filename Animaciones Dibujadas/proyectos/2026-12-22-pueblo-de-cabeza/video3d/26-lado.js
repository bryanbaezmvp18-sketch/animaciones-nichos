import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// La cámara atraviesa el cristal y da media vuelta.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, abajo: "#6a4a9a", ambiente: 1.5 }, niebla: [80, 360], post: { bloom: 0.35, vineta: 0.3, saturacion: 1.15, calidez: 0.4 } }), C = m.cristal(E, { arriba: "derecho" });
  const V = Array.from({ length: 8 }, (_, i) => m.vecino(E, i));
  const yo = k.personaje(E, m.ROPA.nino);
  k.luz(E, { pos: [0, -3, 10], color: "#ffe8ff", fuerza: 30, alcance: 20 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    V.forEach((p, i) => p.poner({ pos: [(i % 4) * 3.3 - 5, 0, -5 - Math.floor(i / 4) * 6 + (i % 2 ? 1 : -1) * q * 1.8], rumbo: i % 2 ? 0 : PI, pose: k.poseAnda(t * 7 + i), cara: "feliz" })); m.gira(yo, { pos: [0, -5.3, 1], ang: PI, alto: 5.3, rumbo: 0, pose: { ...Q, cab: [0, 0.4, 0], bi: [0.3, 0.4], bd: [0.3, 0.4] }, cara: "sorpresa" }); const s = k.muySuave(k.tramo(t, desde + 0.35, hasta - 0.25)); C.ve(Math.abs(-3.4 + 7.8 * s) > 0.25);
    k.camara(E, { pos: [2 * Math.sin(s * PI), -3.4 + 7.8 * s, 13 - 1.5 * u], mira: [0, -3 + 6.4 * s, -2], fov: 60, giro: PI * (1 - s) }, { t, mano: 0.3 });
  };
}
