import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// El abuelo, de rodillas, golpea el cristal con el puño.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, abajo: "#6a4a9a", ambiente: 1.5 }, niebla: [80, 360], post: { bloom: 0.35, vineta: 0.3, saturacion: 1.15, calidez: 0.4 } }), C = m.cristal(E, { arriba: "derecho" });
  const ab = k.personaje(E, m.ROPA.abuelo); m.barbaCorta(ab);
  const yo = k.personaje(E, m.ROPA.nino);
  const G0 = desde - 0.42 * 2 + 0.3, GL = [0, 1, 2, 3, 4, 5].map((i) => G0 + 0.42 * i), A = GL.map(() => m.anillo(E, "#ffffff"));
  k.luz(E, { pos: [-3, 6, 7], color: "#fff0d8", fuerza: 50, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const f = ((t - G0) / 0.42) % 1, h = t < G0 ? 0 : k.entra(f < 0.35 ? 1 - f / 0.35 : (f - 0.35) / 0.65); GL.forEach((g, i) => { const w = k.tramo(t, g, g + 0.4); A[i]([0.9, 0.08, 1.6], 0.4 + 6 * w, w > 0 && w < 1 ? 0.8 * (1 - w) : 0); }); ab.poner({ pos: [-0.6, 0, 0], rumbo: 0.15, pose: { ...k.poseRodillas(1), tronco: 0.45, bd: [2.3 - 1.7 * h, 0.1], bi: [1.0, 0.3], cab: [0, 0.2, 0] }, cara: "grita", boca: 0.7 }); m.gira(yo, { pos: [0.4, -5.3, -1.2], ang: PI, alto: 5.3, rumbo: 0, pose: { ...Q, bi: [0.3, 0.5], bd: [0.3, 0.5] }, cara: "susto" });
    k.camara(E, { pos: [-5 + 5 * u, 5 - 2 * u, 14 - 2 * u], mira: [0, 0.9, 0], fov: 56, giro: 0.1 - 0.1 * u }, { t, mano: 0.5, golpes: GL, fuerza: 0.5 });
  };
}
