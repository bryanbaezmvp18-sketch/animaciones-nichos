import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Corre hacia la ventana con la cámara pegada a su espalda.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.3, luna: 1.2, n0: 40, n1: 120 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [4, 9, 0], color: "#ffb070", fuerza: 90, alcance: 26 });
  E.pon(k.bloque(26, 17, 0.4, k.mat("#71809a"), 0, 8.5, -8.9)); E.pon(k.bloque(6.4, 7.4, 0.3, k.mat("#ffffff"), 0, 5.2, -8.7)); E.pon(k.bloque(5.6, 6.6, 0.34, k.mat("#ffb27a", { emite: 1.1, colorEmite: "#ff9a55" }), 0, 5.2, -8.68)); E.pon(k.bloque(0.25, 6.6, 0.4, k.mat("#ffffff"), 0, 5.2, -8.66)); E.pon(k.bloque(5.6, 0.25, 0.4, k.mat("#ffffff"), 0, 5.2, -8.66));
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.tramo(t, hasta - 0.22, hasta), z = 3 - 10.6 * l;
    yo.poner({ pos: [0, 2.4 * Math.sin(s * 1.5), z], rumbo: Math.PI, pose: s > 0 ? { ...k.poseBrazosArriba(0.5, 0), pi: [1.1, 0.1], pd: [0.4, 0.1] } : k.poseCorre(t * 14, 1.3) });
    k.camara(E, { pos: [1.8 - 1.8 * u, 4.4, z + 6.5 - 1.6 * u], mira: [0, 4.4, z - 6], fov: 56 + 10 * u, giro: 0.06 * Math.sin(t * 12) }, { t, mano: 0.9 });
  };
}
