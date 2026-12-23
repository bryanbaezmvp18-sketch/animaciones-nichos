import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// A ras del suelo: las botas verdes suben al porche y se detienen.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-24, 60, -150] }), F = m.fachada(E);
  const J = m.jugador2(E), j = J.P;
  F.luz(0); J.brillo(1.2); k.luz(E, { pos: [-6, 6, 12], color: "#b8b0ff", fuerza: 120, alcance: 24 }); const L = k.luz(E, { pos: [0, 3, 8], color: "#4cff9a", fuerza: 34, alcance: 16 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t); const D = v.frase(11).t("detuvieron") + 0.2, w = Math.min(t, D), z = 11 - 6.4 * (w - desde) / (D - desde); L.position.z = z + 2; j.poner({ pos: [0.2, z < 6 ? 0.27 : 0, z], rumbo: Math.PI, pose: t < D ? k.poseAnda((w - desde) * 9.5, 0.9) : k.POSE_QUIETA });
    k.camara(E, { pos: [-7.5 + 3 * u, 0.8 + 0.9 * u, 15.5 - 1.5 * u], mira: [0.2, 1.6 + 1.8 * u, z - 0.5], fov: 56, giro: 0.14 - 0.14 * u }, { t, mano: 0.3, golpes: [desde + 0.25, desde + 0.58, D], fuerza: 0.4 });
  };
}
