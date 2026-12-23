import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// TRES: corre hacia el botón, con el monstruo encima.
export default function ({ desde, hasta }) {
  const E = m.nocheF({ n1: 330 }), B = m.barrio(E, { n: 3, z0: 6 }), M = m.monstruo(E, 0.8); B.luces(() => 0.6);
  const yo = k.personaje(E, m.ROPA.prota);
  const N = m.botonNegro(E, [0, 0, -22]);
  k.luz(E, { pos: [0, 7, -6], color: "#ff8a6a", fuerza: 120, alcance: 24 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const z = 4 - 13 * q; N.brillo(2); M.poner({ pos: [0, 0, -58], paso: q * 3, bd: [2.4, 0.3], bi: [0.6, 0.5], cab: [0, 0.45, 0], boca: 1, inclina: 0.2 }); yo.poner({ pos: [0, 0, z], rumbo: Math.PI, pose: { ...k.poseCorre(t * 17, 1.4), tronco: 0.3 } });
    k.camara(E, { pos: [2.5 - 2.5 * u, 2.4 + 1.4 * u, z + 11], mira: [0, 8, -30], fov: 66, giro: 0.12 - 0.16 * u }, { t, mano: 1.3 });
  };
}
