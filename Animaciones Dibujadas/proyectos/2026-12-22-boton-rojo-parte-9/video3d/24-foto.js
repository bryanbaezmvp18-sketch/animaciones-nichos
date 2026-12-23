import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La vela ilumina una foto en la pared: la cámara viaja hasta ella.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  k.luz(E, { pos: [6, 8, -4], color: "#ffd9a0", fuerza: 22, alcance: 12 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); const z = k.suave(l); k.camara(E, { pos: [-3 + 8.6 * z, 4 + 2.4 * z, 4 - 1 * z], mira: [0.5 + 5.9 * z, 5 + 1.9 * z, -9], fov: 52, giro: -0.12 + 0.12 * z }, { t, mano: 0.3 });
  };
}
