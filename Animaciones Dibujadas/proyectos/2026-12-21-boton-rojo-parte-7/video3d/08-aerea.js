import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Vuelo de dron entre los edificios que se deshacen en cubos.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); yo.poner({ visible: false });
    k.camara(E, { pos: [-7 + 12 * u, 30 + 8 * u, 26 - 34 * u], mira: [2 - 4 * u, 20, -70 - 20 * u], fov: 62, giro: -0.22 + 0.44 * u }, { t, mano: 0.4 });
  };
}
