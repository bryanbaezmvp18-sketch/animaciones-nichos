import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara vuela entre los cuerpos congelados en el aire.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  m.congelados(E, [[-3.4, 1.6, -4, 0.3], [3.2, 2.6, -7, -0.3], [-2.4, 0, -12, 0.1], [4.6, 0.9, -14, -0.2], [-5.6, 3, -16, 0.4], [1.2, 3.6, -19, 0], [-3, 1.2, -24, 0.2], [5, 0, -25, -0.3], [0, 0, -30, 0]]); yo.poner({ visible: false }); k.particulas(E, "brillos", { centro: [0, 4, -12], caja: [14, 9, 26], n: 130, color: "#bfe4ff" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    k.camara(E, { pos: [0.6 * Math.sin(q * 3), 2.8 + 1.2 * u, 7 - 17 * u], mira: [1.5 - 2.5 * u, 4.4, -12 - 14 * u], fov: 60, giro: -0.2 + 0.4 * u }, { t, mano: 0.2 });
  };
}
