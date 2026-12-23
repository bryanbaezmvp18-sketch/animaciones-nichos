import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Pies contra pies: la cámara da la vuelta entera.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, abajo: "#6a4a9a", ambiente: 1.5 }, niebla: [80, 360], post: { bloom: 0.35, vineta: 0.3, saturacion: 1.15, calidez: 0.4 } }), C = m.cristal(E, { arriba: "derecho" });
  const ab = k.personaje(E, m.ROPA.abuelo); m.barbaCorta(ab);
  const yo = k.personaje(E, m.ROPA.nino);
  k.particulas(E, "brillos", { centro: [0, 0, 0], caja: [14, 12, 10], n: 120, color: "#e8fbff" });
  k.luz(E, { pos: [0, 4, 8], color: "#fff0d8", fuerza: 25, alcance: 18 });
  k.luz(E, { pos: [0, -4, 8], color: "#ffe0ff", fuerza: 25, alcance: 18 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    ab.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...Q, bi: [0.5, 1.1], bd: [0.5, 1.1], cab: [0, 0.25, 0] }, cara: "grita", boca: k.bocaHabla(t, desde, hasta) }); m.gira(yo, { pos: [0, -5.35, 0], ang: PI, alto: 5.3, rumbo: 0, pose: { ...Q, bi: [0.5, 1.1], bd: [0.5, 1.1], cab: [0, 0.25, 0] }, cara: "susto" });
    k.camara(E, { pos: [0.6, 0.5, 16.5 + 8.5 * Math.sin(PI * k.suave(l))], mira: [0, 0, 0], fov: 52, giro: PI * 1.0 * k.suave(l) }, { t, mano: 0.3 });
  };
}
