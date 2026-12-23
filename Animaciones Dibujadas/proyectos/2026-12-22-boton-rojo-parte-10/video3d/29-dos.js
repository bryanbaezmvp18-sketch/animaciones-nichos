import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// DOS: el puño gigante baja hacia él.
export default function ({ desde, hasta }) {
  const E = m.nocheF({ n1: 330 }), B = m.barrio(E, { n: 3, z0: 6 }), M = m.monstruo(E, 0.8); B.luces(() => 0.6);
  const yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [0, 6, 8], color: "#ffb8a0", fuerza: 40, alcance: 22 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.sale(l); M.poner({ pos: [-9, 0, -30], bd: [2.7 - 1.0 * s, 0.1], bi: [0.5, 0.5], cab: [0, 0.6, 0], boca: 1, inclina: 0.35 * s }); yo.poner({ pos: [0, 0, 3 + 3 * q], rumbo: 0.2, pose: { ...k.poseCorre(t * 17, 1.3), cab: [0, -0.2, 0] }, cara: "grita", boca: 0.9 });
    k.camara(E, { pos: [-3 + 2 * u, 1.3, 16], mira: [0, 12 - 3 * u, -8], fov: 68, giro: -0.2 + 0.1 * u }, { t, mano: 1.5 });
  };
}
