import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El salto: cámara lenta por debajo de la moto, sobre el vacío.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [160, 900] }), B = m.puenteRoto(E), yo = k.personaje(E, m.ROPA.prota), M = m.moto(E);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    B.cae(t, desde - 0.75); const p = 0.12 + 0.76 * l, z = -1 + 26 * p, y = 7.5 * Math.sin(p * Math.PI); M.rueda(t * 20); M.g.position.set(0, y, z); M.g.rotation.x = -0.4 + 0.75 * p; E.sombraEn([0, 0, z], 40);
    yo.poner({ pos: [0, y + 1.1, z - 0.7], rumbo: 0, pose: m.poseMoto(t), cara: "grita", boca: 0.8 });
    k.camara(E, { pos: [12 - 5 * u, y - 4 + 2 * u, z + 9 - 10 * u], mira: [0, y + 2.6, z], fov: 58, giro: -0.25 + 0.4 * u }, { t, mano: 0.3 });
  };
}
