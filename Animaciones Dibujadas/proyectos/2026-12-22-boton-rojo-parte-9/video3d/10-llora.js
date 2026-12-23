import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Pega el oído a la puerta: alguien llora.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-24, 60, -150] }), F = m.fachada(E);
  const yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [3, 5, 6], color: "#9fb0ff", fuerza: 60, alcance: 14 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ pos: [0.3, 0.27, 2.1], rumbo: Math.PI / 2 + 0.15, pose: { ...k.POSE_QUIETA, bi: [1.3, 0.5], bd: [0.3, 0.2], ladea: 0.1, cab: [-0.35, 0, 0.12] }, cara: "miedo" });
    k.camara(E, { pos: [7.5 - 2 * u, 5.2 - 0.6 * u, 8.5 - 2.6 * u], mira: [0.4, 4.6, 1.8], fov: 46, giro: -0.06 + 0.1 * u }, { t, mano: 0.25 });
  };
}
