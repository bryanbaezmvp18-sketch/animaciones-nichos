import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cae de bruces: su doble lo tiene agarrado del pie.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const yo = k.personaje(E, m.ROPA.prota);
  const ot = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [3, 4, 2], color: "#ffb0a0", fuerza: 60, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.entra(k.tramo(t, desde, desde + 0.3)); yo.poner({ pos: [0, 0.25, 0.5 - 0.5 * s], rumbo: 0.15, tumbado: -0.92 * s, pose: { ...k.POSE_QUIETA, bi: [2.7, 0.2], bd: [2.4 + 0.3 * Math.sin(t * 9), 0.3], cab: [0.3, -0.55, 0] }, cara: "grita", boca: 0.8 }); ot.poner({ pos: [-0.6, -0.9, -3.6], rumbo: 0.15, pose: { ...k.POSE_QUIETA, tronco: 0.75, bi: [1.6, -0.1], bd: [1.6, -0.1], pi: [1.4, 0.1], pd: [-0.9, 0], cab: [0, -0.7, 0] }, cara: "sonrisa", ojosRojos: true });
    k.camara(E, { pos: [4.4 - 3 * u, 1.5 + 1.4 * u, 12.5 - 1.5 * u], mira: [0, 1.7, 0], fov: 54, giro: 0.16 - 0.2 * u }, { t, mano: 0.9, golpes: [desde + 0.25], fuerza: 1 });
  };
}
