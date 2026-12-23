import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El puño gigante viene cruzando el cuadro.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); const s = k.entra(l); G.poner({ pos: [-7, 0, -40], esc: 7, rumbo: 0.5, pose: { ...k.POSE_QUIETA, bd: [2.6 - 1.1 * s, 0.5 - 0.3 * s], tronco: 0.25 * s, pi: [0.3, 0.1], pd: [-0.3, 0.1] }, cara: "grita", boca: 0.9, ojosRojos: true }); yo.poner({ visible: false });
    k.camara(E, { pos: [-4 + 5 * u, 20 + 6 * u, 4 - 4 * u], mira: [-2, 27 - 4 * u, -36], fov: 64, giro: 0.2 - 0.3 * u }, { t, mano: 1, fuerza: 0.5 });
  };
}
