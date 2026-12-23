import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su mano tiembla sobre el botón.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [3, 6, -12], color: "#ff6a55", fuerza: 70, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.brillo(1.4 + 0.7 * Math.sin(t * 8)); yo.poner({ pos: [0, 0, -14.4], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bd: [1.35 + 0.05 * Math.sin(t * 31), 0.02 + 0.03 * Math.sin(t * 27)], tronco: 0.15, cab: [0, 0.2, 0] }, cara: "preocupada" });
    k.camara(E, { pos: [7.5 - 3 * u, 5.2 + 0.6 * u, -19 + 1.5 * u], mira: [0.6, 3.7, -15.5], fov: 48, giro: -0.1 + 0.12 * u }, { t, mano: 0.4 });
  };
}
