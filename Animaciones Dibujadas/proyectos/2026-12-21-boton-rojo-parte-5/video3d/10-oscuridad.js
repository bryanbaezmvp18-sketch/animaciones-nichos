import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde arriba y por detrás: el piso se acaba y abajo solo hay negro.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [80, 600], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  m.borde(E); E.sombraEn([0, 0, -3], 20);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    yo.poner({ pos: [1.3, 0, -1.3], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0, 0.5, 0] } });
    vi.poner({ pos: [-1.5, 0, -1.6], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0, 0.45, 0] } });
    k.camara(E, { pos: [0, 11 + 2 * u, -7.5 + u], mira: [0, -3, 4.5], fov: 58 }, { t, mano: 0.3 });
  };
}
