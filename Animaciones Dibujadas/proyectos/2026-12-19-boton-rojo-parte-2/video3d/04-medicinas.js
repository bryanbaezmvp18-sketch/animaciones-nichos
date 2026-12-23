import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él corre mirando hacia atrás y le grita a la abuela, que lo sigue de cerca.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const yo = k.personaje(E, m.ROPA.prota), ab = k.personaje(E, m.ROPA.abuela);
  const f = v.frase(4);
  return (t) => {
    const x = -8 + 3.0 * (t - desde);
    yo.poner({ pos: [x, 0, 0], rumbo: Math.PI / 2, pose: { ...k.poseCorre(t * 10, 1), cab: [1.2, 0, 0] }, cara: "susto", boca: k.bocaHabla(t, f.inicio, f.fin) });
    ab.poner({ pos: [x - 4.2, 0, 0.4], rumbo: Math.PI / 2, pose: k.poseCorre(t * 13, 1.2), cara: "decidido", ojosRojos: true });
    E.sombraEn([x - 2, 0, 0], 20);
    k.camara(E, { pos: [x + 1.5, 4.2, 8.5], mira: [x - 1.6, 3.6, 0], fov: 48 }, { t, mano: 0.6 });
  };
}
