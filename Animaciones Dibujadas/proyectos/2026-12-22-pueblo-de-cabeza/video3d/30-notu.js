import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// El abuelo le grita la verdad.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, abajo: "#6a4a9a", ambiente: 1.5 }, niebla: [80, 360], post: { bloom: 0.35, vineta: 0.3, saturacion: 1.15, calidez: 0.4 } }), C = m.cristal(E, { arriba: "derecho" });
  const ab = k.personaje(E, m.ROPA.abuelo); m.barbaCorta(ab);
  k.luz(E, { pos: [-3, 5, 7], color: "#fff0d8", fuerza: 50, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    ab.poner({ pos: [0, 0, 0], rumbo: 0.1, pose: { ...Q, bd: [1.5, 0.05 + 0.1 * Math.sin(t * 14)], bi: [0.5, 0.6], tronco: 0.2, cab: [0, 0.05, 0.05 * Math.sin(t * 9)] }, cara: "grita", boca: k.bocaHabla(t, desde, hasta) });
    k.camara(E, { pos: [-2.6 + 2.6 * u, 3.6 + 0.6 * u, 9.6 - 2 * u], mira: [0, 4, 0], fov: 48, giro: -0.08 + 0.08 * u }, { t, mano: 0.6 });
  };
}
