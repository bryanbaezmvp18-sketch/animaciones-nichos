import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde su espalda: Luna quedó al otro lado, con la mano extendida.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  T.casas.forEach((c, i) => { if (i === 3) c.visible = false; }); k.particulas(E, "brillos", { centro: [45, 14, 0], caja: [14, 12, 8], n: 90, color: "#4cff9a" }); k.luz(E, { pos: [45, 6, 0], color: "#4cff9a", fuerza: 500, alcance: 30 }); k.luz(E, { pos: [48, 28, 12], color: "#c9b8ff", fuerza: 300, alcance: 40 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    E.sombraEn([45, Y, 0], 30); yo.poner({ pos: [54.6, Y, 0.8], rumbo: -Math.PI / 2, pose: { ...k.POSE_QUIETA, bd: [1.6, 0.1], bi: [0.4, 0.4], tronco: 0.25, pi: [0.5, 0], pd: [-0.4, 0] } }); lu.poner({ pos: [35.4, Y, -0.4], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, bd: [1.6, 0.05 + 0.1 * Math.sin(t * 9)], bi: [0.4, 0.3], tronco: 0.2 }, cara: "llora", boca: 0.7 });
    k.camara(E, { pos: [62 - 12 * k.suave(l), Y + 6.2 - 1.6 * u, 4 - 3 * u], mira: [36, Y + 2.8, -0.4], fov: 52 - 18 * k.suave(l), giro: 0.08 - 0.08 * u }, { t, mano: 0.6 });
  };
}
