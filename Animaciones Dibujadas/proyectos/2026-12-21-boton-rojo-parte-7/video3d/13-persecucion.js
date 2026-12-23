import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La moto huye hacia la cámara con la horda detrás.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  const M = m.moto(E);
  const Ho = m.horda(E, { n: 8 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); const z = -60 + 26 * q; Ho(t, z - 8.5); M.rueda(z * 1.2); M.g.position.set(1.1 * Math.sin(t * 2.6), 0, z); M.g.rotation.z = -0.16 * Math.cos(t * 2.6);
    yo.poner({ pos: [1.1 * Math.sin(t * 2.6), 1.1, z - 0.7], rumbo: 0, pose: { ...m.poseMoto(t), giro: 0 }, cara: "miedo" }); E.sombraEn([0, 0, z], 30);
    k.camara(E, { pos: [-3.5 + 6 * u, 2.2 + 2.6 * u, z + 8], mira: [0, 3.6, z - 6], fov: 60, giro: 0.1 - 0.2 * u }, { t, mano: 1.1 });
  };
}
