import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Zoom rápido a su sonrisa con los ojos encendidos.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const ot = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(ot);
  m.congelados(E, [[-5, 1, -7, 0.2], [5, 2, -8, -0.2]]); yo.poner({ visible: false }); k.luz(E, { pos: [0, 3, 3], color: "#ff3a20", fuerza: 26, alcance: 10 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    bf(2); ot.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.poseAnda(t * 5, 0.5), cab: [0, 0.08, 0.4 * u] }, cara: "sonrisa", ojosRojos: true });
    const z = k.suave(k.tramo(t, desde, desde + 0.3)); k.camara(E, { pos: [-1.5 + 1.8 * u, 4.4, 10 - 4.6 * z - 0.5 * u], mira: [0, 4.5, 0], fov: 46, giro: -0.12 * u }, { t, mano: 0.5 });
  };
}
