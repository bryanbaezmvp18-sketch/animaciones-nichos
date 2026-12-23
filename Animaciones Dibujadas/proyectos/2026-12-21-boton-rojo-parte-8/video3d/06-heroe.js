import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Levanta la espada; plano bajo que gira.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  m.congelados(E, [[-6, 1.5, -9, 0.2], [6, 2.5, -10, -0.2], [0, 0, -14, 0], [-10, 0, -14, 0], [10, 1, -15, 0]]); const L = k.luz(E, { pos: [1, 8, 2], color: "#5fb0ff", fuerza: 70, alcance: 16 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    es(1); yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [2.5, 0.25], bi: [0.1, 0.5], pi: [0, 0.22], pd: [0, 0.22] }, cara: "enojado" });
    const a = 0.7 - 1.0 * u; k.camara(E, { pos: [Math.sin(a) * 9.5, 1.2, Math.cos(a) * 9.5], mira: [0.2, 5, 0], fov: 58, giro: 0.1 - 0.15 * u }, { t, mano: 0.4 });
  };
}
