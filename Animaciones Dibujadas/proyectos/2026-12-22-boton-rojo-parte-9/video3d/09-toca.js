import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Toca la puerta tres veces.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-24, 60, -150] }), F = m.fachada(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const G = [0.3, 0.5, 0.7].map((d) => desde + d); k.luz(E, { pos: [4, 5, 7], color: "#b8a8ff", fuerza: 90, alcance: 18 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const g = G.reduce((a, x) => a + k.pulso(t, x - 0.08, 0.16), 0); yo.poner({ pos: [0.6, 0.27, 3.1], rumbo: Math.PI + 0.15, pose: { ...k.POSE_QUIETA, bd: [1.6 + 0.35 * g, 0.05], bi: [0.1, 0.15], cab: [0.2, 0, 0] }, cara: "preocupada" });
    k.camara(E, { pos: [8 - 2.6 * u, 3 + 1.4 * u, 7.5 + 1.5 * u], mira: [0.2, 4, 1.4], fov: 52, giro: 0.1 - 0.12 * u }, { t, mano: 0.4, golpes: G, fuerza: 0.18 });
  };
}
