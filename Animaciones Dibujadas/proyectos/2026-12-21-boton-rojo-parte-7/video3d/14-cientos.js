import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde el aire: cientos de ojos rojos llenan la avenida.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  const M = m.moto(E);
  const Ho = m.horda(E, { n: 8, lejos: 300, fondo: 110 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); const z = -30 + 26 * q; Ho(t, z - 10); M.rueda(z); M.g.position.set(0, 0, z); yo.poner({ pos: [0, 1.1, z - 0.7], rumbo: 0, pose: m.poseMoto(t), cara: "miedo" }); E.sombraEn([0, 0, z - 10], 40);
    k.camara(E, { pos: [7 - 9 * u, 8 + 13 * u, z + 15 + 2 * u], mira: [0, 2, z - 14 - 8 * u], fov: 58, giro: -0.14 + 0.2 * u }, { t, mano: 0.5 });
  };
}
