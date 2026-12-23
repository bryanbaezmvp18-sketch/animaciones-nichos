import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Vértigo: su cara se queda quieta y la puerta del fondo se aleja.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.6, luna: 0.6 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [0.6, 4.4, -0.6], color: "#8fc4ff", fuerza: 9, alcance: 8 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    yo.poner({ pos: [0, 0, -3], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0.02 * Math.sin(t * 40), 0, 0] }, cara: "susto", boca: 0.3 });
    const d = 7 - 3.6 * u, fov = 2 * Math.atan(2.3 / d) * 180 / Math.PI;
    k.camara(E, { pos: [0, 4.8, -3 + d], mira: [0, 4.6, -3], fov }, { t, mano: 0.2 });
  };
}
