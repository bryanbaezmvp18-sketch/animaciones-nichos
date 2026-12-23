import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Entre los congelados, uno mueve la cabeza: el doble.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const ot = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(ot);
  m.congelados(E, [[-3.4, 0.6, -3, 0.2], [3.6, 1.4, -4, -0.2], [-6, 0, -9, 0], [6.4, 0, -9, 0], [-1.6, 2.4, -13, 0]]); yo.poner({ visible: false }); const D = v.frase(6).t("doble");
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    bf(1.5 + Math.sin(t * 8) * 0.6); ot.poner({ pos: [0, 0, -6], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0.8 * (1 - k.suave(k.tramo(t, D - 0.1, D + 0.25))), 0.1, 0] }, cara: "normal", ojosRojos: t > D });
    k.camara(E, { pos: [3 - 3.2 * u, 3 + 1.4 * u, 7 - 6.5 * u], mira: [0, 4.5, -6], fov: 52, giro: 0.1 - 0.1 * u }, { t, mano: 0.4 });
  };
}
