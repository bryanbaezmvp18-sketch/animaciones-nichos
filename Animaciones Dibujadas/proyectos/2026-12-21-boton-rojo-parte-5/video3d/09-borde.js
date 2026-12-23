import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Los dos corren hacia el borde; frenan justo a tiempo.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [80, 600], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  m.borde(E); E.sombraEn([0, 0, -3], 20);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const s = k.suave(k.tramo(t, desde - 0.4, hasta - 0.15)), z = -13 + 11.6 * s, c = s < 0.97;
    yo.poner({ pos: [1.3, 0, z], rumbo: 0, pose: c ? k.poseCorre(t * 11, 1) : { ...k.POSE_QUIETA, bi: [0.5, 0.9], bd: [0.5, 0.9] }, cara: "miedo" });
    vi.poner({ pos: [-1.5, 0, z - 0.4], rumbo: 0, pose: c ? k.poseCorre(t * 10 + 1, 0.9) : { ...k.POSE_QUIETA, bi: [0.5, 0.9], bd: [0.5, 0.9] }, cara: "decidido" });
    k.camara(E, { pos: [7 - u, 5.5, 8.5], mira: [0.2, 2.8, z * 0.75], fov: 54 }, { t, mano: 0.5 });
  };
}
