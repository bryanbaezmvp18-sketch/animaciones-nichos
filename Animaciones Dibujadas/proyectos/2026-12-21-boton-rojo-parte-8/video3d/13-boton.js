import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Señala el botón rojo de su frente mientras habla; la cámara lo rodea.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const ot = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(ot);
  const f = v.frase(7);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(5); yo.poner({ pos: [2.6, 0, 6.5], rumbo: Math.PI + 0.2, pose: { ...k.POSE_QUIETA, bi: [0.4, 0.4], bd: [0.4, 0.4] } });
    bf(1.6 + 1.6 * k.pulso(t, f.t("botón"), 0.6)); ot.poner({ pos: [0, 0, -1], rumbo: 0.2, pose: { ...k.POSE_QUIETA, bd: [2.75, 0.12], bi: [0.1, 0.35], cab: [0, 0.05, -0.12] }, cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.t("dijo") - 0.05), ojosRojos: true });
    const a = -0.75 + 0.6 * u; k.camara(E, { pos: [Math.sin(a) * (9.5 - 2.5 * u), 4, -1 + Math.cos(a) * (9.5 - 2.5 * u)], mira: [0, 4.5, -1], fov: 48 }, { t, mano: 0.4 });
  };
}
