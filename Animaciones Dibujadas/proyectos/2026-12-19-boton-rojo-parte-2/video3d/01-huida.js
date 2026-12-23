import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Hook: él corre hacia la cámara por la plaza y detrás una turba entera con los ojos rojos lo persigue.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const yo = k.personaje(E, m.ROPA.prota), T = m.turba(E, { n: 20, semilla: 3 });
  return (t) => {
    const z = -10 + 3.2 * (t - desde);
    yo.poner({ pos: [0, 0, z], rumbo: 0, pose: k.poseCorre(t * 10, 1.1), cara: "miedo" });
    T.correr(t, [0, z - 6 + 0.4 * Math.sin(t)], 0);
    E.sombraEn([0, 0, z - 4], 26);
    const u = k.muySuave(k.tramo(t, desde, hasta));
    k.camara(E, { pos: [2.5 - 4 * u, 3.4 + 1.5 * u, z + 9 - 1.5 * u], mira: [0, 3.4, z - 3], fov: 52 }, { t, mano: 0.6 });
  };
}
