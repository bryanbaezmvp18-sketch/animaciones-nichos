import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se abrazan al borde; él llora y presiona el botón.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [80, 600], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  m.borde(E); E.sombraEn([0, 0, -3], 20);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const s = k.suave(k.tramo(t, desde - 0.2, desde + 0.5));
    vi.poner({ pos: [-2 + 0.95 * s, 0, -4], rumbo: Math.PI / 2 - 0.25, pose: k.poseAbraza(s), cara: "sonrisa", parpadeo: 1 - s });
    yo.poner({ pos: [2 - 0.95 * s, 0, -4], rumbo: -Math.PI / 2 + 0.45, pose: k.poseAbraza(s), cara: "llora" });
    k.camara(E, { pos: [2 - 3 * u, 5, 4.5 - 1.5 * u], mira: [0, 4, -4], fov: 48 }, { t, mano: 0.2 });
  };
}
