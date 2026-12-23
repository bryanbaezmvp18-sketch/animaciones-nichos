import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara sube y sube: miles de puertas hasta perderse en el horizonte blanco.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota);
  return (t) => {
    yo.poner({ pos: [0, 0, 1], rumbo: Math.PI, pose: k.POSE_QUIETA, cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0, 6 + 50 * u, 12 + 10 * u], mira: [0, 2, -10 - 40 * u], fov: 55 }, { t, mano: 0.15 });
  };
}
