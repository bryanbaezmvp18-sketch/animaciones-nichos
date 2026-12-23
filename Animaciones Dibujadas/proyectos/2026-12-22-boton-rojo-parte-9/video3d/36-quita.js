import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano: se lleva la mano al visor y lo levanta.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P;
  T.casas.forEach((c, i) => { if (i === 3) c.visible = false; });
  k.luz(E, { pos: [36.5, 26.5, 4], color: "#ffdcb8", fuerza: 90, alcance: 14 }); k.luz(E, { pos: [30, 27, -4], color: "#4cff9a", fuerza: 160, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t, 1.5); const s = k.suave(k.tramo(t, desde + 0.3, hasta + 0.1)); J.visor(0.75 * s); E.sombraEn([32, Y, 0], 20); lu.poner({ visible: false }); j.poner({ pos: [31.6, Y + 0.3, 0], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, bd: [2.5 + 0.35 * s, -0.12], bi: [0.1, 0.2], cab: [0, 0.32 - 0.1 * s, 0] }, cara: "normal", parpadeo: 0 });
    k.camara(E, { pos: [40.4 - 1.6 * u, Y + 3.4 + 0.8 * u, 2.8 - 2.4 * u], mira: [31.8, Y + 5, 0], fov: 42, giro: -0.08 + 0.08 * u }, { t, mano: 0.3 });
  };
}
