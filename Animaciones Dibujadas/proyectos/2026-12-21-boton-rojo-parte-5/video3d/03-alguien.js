import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cara de él pasa de la ilusión a la tristeza.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [30, 200], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  const S = m.salaPuertas(E, { filas: 16, cols: 18 });
  E.sombraEn([0, 0, 0], 26);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  const Q = v.frase(3).t("quedarse"); vi.poner({ visible: false });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    yo.poner({ pos: [0, 0, 0], rumbo: -0.2, pose: { ...k.POSE_QUIETA, cab: [0, t > Q ? 0.12 : 0, 0] }, cara: t > Q ? "triste" : "sorpresa" });
    k.camara(E, { pos: [-0.8 + 0.4 * u, 4.8, 6 - 1.6 * u], mira: [0, 4.7, 0], fov: 44 }, { t, mano: 0.25, golpes: [Q] });
  };
}
