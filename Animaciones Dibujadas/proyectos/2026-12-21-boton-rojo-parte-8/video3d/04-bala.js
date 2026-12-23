import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Giro alrededor de un enemigo suspendido mientras él pasa caminando.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  m.congelados(E, [[0, 2.2, 0, 0.2], [-4.6, 0, -4, 0.2], [4.8, 1.2, -5, -0.2], [-7, 2.4, -9, 0.2], [7.5, 0, -10, 0]]);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ pos: [-3.4 + 1.2 * q, 0, 3.4 - 3 * q], rumbo: Math.PI - 0.4, pose: k.poseAnda(t * 7), cara: "sorpresa" });
    const a = -1.15 + 1.9 * u; k.camara(E, { pos: [Math.sin(a) * 10.5, 2.6 + 2 * u, Math.cos(a) * 10.5], mira: [0, 4.6, 0], fov: 52 }, { t, mano: 0.1 });
  };
}
