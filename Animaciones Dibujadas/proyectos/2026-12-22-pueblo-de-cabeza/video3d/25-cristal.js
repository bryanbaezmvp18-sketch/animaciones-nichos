import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// El asfalto se vuelve transparente: ¡hay casas debajo!
export default function ({ desde, hasta }) {
  const E = m.raro(), C = m.cristal(E, { asfalto: true });
  const yo = k.personaje(E, m.ROPA.nino);
  const V = Array.from({ length: 6 }, (_, i) => m.vecino(E, i)); const A = m.anillo(E, "#c9f4ff"), I = v.frase(11).t("suelo");

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.suave(k.tramo(t, I, I + 0.7)), w = k.tramo(t, I, I + 0.8); C.tapa(1 - s); A([0, 0.2, 0], 1 + 26 * w, w > 0 ? 1 - w : 0); m.gira(yo, { pos: [0, 0, 0], ang: 0, alto: 5.3, rumbo: PI, pose: { ...Q, bi: [0.5, 0.7], bd: [0.5, 0.7], cab: [0, 0.5, 0], tronco: 0.2 }, cara: "susto" }); V.forEach((p, i) => m.gira(p, { pos: [(i % 3) * 3.6 - 3.6, -5.5, -6 - Math.floor(i / 3) * 6 + (i % 2 ? 1 : -1) * q], ang: PI, alto: 5.3, rumbo: i % 2 ? 0 : PI, pose: k.poseAnda(t * 7 + i), cara: "feliz" }));
    k.camara(E, { pos: [3 - 3 * u, 9.5 + 2 * u, 13 - 1.5 * u], mira: [0, 0.6 - 2.4 * u, -5], fov: 60, giro: 0.1 - 0.1 * u }, { t, mano: 0.4 });
  };
}
