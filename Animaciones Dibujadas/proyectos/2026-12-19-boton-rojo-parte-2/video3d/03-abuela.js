import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La abuela, con lentes y chongo, corre a toda velocidad hacia la cámara con los ojos rojos.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 5, libre: 60 }); P.gente.mover(0);
  const ab = k.personaje(E, m.ROPA.abuela), T = m.turba(E, { n: 12, semilla: 11 });
  return (t) => {
    const z = -8 + 3.4 * (t - desde);
    ab.poner({ pos: [0, 0, z], rumbo: 0, pose: k.poseCorre(t * 13, 1.25), cara: "decidido", ojosRojos: true });
    T.correr(t, [0, z - 5], 0);
    E.sombraEn([0, 0, z - 3], 22);
    const u = k.muySuave(k.tramo(t, desde, hasta));
    k.camara(E, { pos: [1.2, 2.2 + 1.2 * u, z + 6.5 - 1.5 * u], mira: [0, 3.6, z], fov: 50 }, { t, mano: 0.7 });
  };
}
