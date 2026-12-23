import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Plano bajo desde el cristal: su puño y su cara desesperada.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, abajo: "#6a4a9a", ambiente: 1.5 }, niebla: [80, 360], post: { bloom: 0.35, vineta: 0.3, saturacion: 1.15, calidez: 0.4 } }), C = m.cristal(E, { arriba: "derecho" });
  const ab = k.personaje(E, m.ROPA.abuelo); m.barbaCorta(ab);
  const G0 = desde - 0.12, GL = [1, 2].map((i) => G0 + 0.42 * i);
  k.luz(E, { pos: [2, 2, 7], color: "#fff0d8", fuerza: 50, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const f = ((t - G0) / 0.42) % 1, h = t < G0 ? 0 : k.entra(f < 0.35 ? 1 - f / 0.35 : (f - 0.35) / 0.65); ab.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.poseRodillas(1), tronco: 0.45, bd: [2.3 - 1.7 * h, 0.1], bi: [1.0, 0.3], cab: [0, 0.2, 0] }, cara: "grita", boca: 0.6 + 0.4 * Math.sin(t * 20) });
    k.camara(E, { pos: [2.6 - 2.4 * u, 1.0 + 0.8 * u, 9.4 - 1.6 * u], mira: [0, 2.7, 0.6], fov: 52, giro: 0.16 - 0.16 * u }, { t, mano: 0.7, golpes: GL, fuerza: 0.7 });
  };
}
