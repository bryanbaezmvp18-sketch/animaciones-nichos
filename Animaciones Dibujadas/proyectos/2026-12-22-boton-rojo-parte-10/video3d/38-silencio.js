import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Blanco. Silencio. Solo él, flotando entre los últimos cubos.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#f4f8ff", horizonte: "#ffffff", abajo: "#f4f8ff", niebla: "#ffffff", nubes: 0, ambiente: 1.6, fuerzaSol: 1.2 }, niebla: [30, 160], post: { bloom: 0.25, vineta: 0.05, saturacion: 1.05, calidez: 0.1 } }), yo = k.personaje(E, m.ROPA.prota), r = k.azar(8), C = Array.from({ length: 60 }, () => [(r() - 0.5) * 26, r() * 26 - 6, -r() * 26 + 6, 0.4 + r() * 0.9, r() * 6]); const cu = m.cubos(E, 60, ["#8fa6e8", "#d87a90", "#a583d8", "#6fb0c0", "#f2c94c"], (i, t) => [C[i][0], C[i][1] + 1.2 * (t - desde), C[i][2], C[i][3]]);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    cu(t); yo.poner({ pos: [0, 2 + 0.6 * q, 0], rumbo: 0.4 * q, pose: { ...k.POSE_QUIETA, bi: [0.3, 0.7], bd: [0.3, 0.7], pi: [0.3, 0.1], pd: [-0.1, 0.1], cab: [0, -0.2, 0.1] }, cara: "dormido", parpadeo: 0 }); yo.objeto.rotation.x = -0.3;
    k.camara(E, { pos: [-2 + 3 * u, 5, 15 + 2 * u], mira: [0, 5, 0], fov: 50, giro: -0.12 + 0.2 * u }, { t, mano: 0.1 });
  };
}
