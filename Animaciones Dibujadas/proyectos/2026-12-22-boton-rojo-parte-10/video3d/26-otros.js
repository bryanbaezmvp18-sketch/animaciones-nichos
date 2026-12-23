import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Todos sus otros yo cargan juntos: astronauta, chef, bebé…
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const O = m.otrosYo(E, 13), r = k.azar(3), X = O.map((_, i) => [((i % 5) - 2) * 2.7 + (r() - 0.5), -Math.floor(i / 5) * 4 - r() * 1.5, r() * 6]);
  k.luz(E, { pos: [0, 9, 6], color: "#ffd8c0", fuerza: 90, alcance: 28 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const z = -10 + 10 * q; O.forEach((p, i) => p.poner({ pos: [X[i][0], 0.35 * Math.abs(Math.sin(t * 11 + X[i][2])), z + X[i][1]], rumbo: 0, pose: { ...k.poseCorre(t * 14 + X[i][2], 1.25), ...(i % 3 ? {} : { bd: [2.7, 0.3] }), tronco: 0.2 }, cara: "grita", boca: 0.7 }));
    k.camara(E, { pos: [-4 + 6 * u, 2.2 + 3 * u, z + 12.5], mira: [0, 4, z - 3], fov: 62, giro: -0.12 + 0.2 * u }, { t, mano: 1.2 });
  };
}
