import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cara de él: no lo puede creer.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const yo = k.personaje(E, m.ROPA.prota);
  T.casas.forEach((c, i) => { if (i === 3) c.visible = false; }); k.particulas(E, "brillos", { centro: [45, 14, 0], caja: [14, 12, 8], n: 90, color: "#4cff9a" }); k.luz(E, { pos: [45, 6, 0], color: "#4cff9a", fuerza: 500, alcance: 30 }); k.luz(E, { pos: [50, 27, 3], color: "#d8ccff", fuerza: 130, alcance: 18 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    E.sombraEn([54, Y, 0], 20); yo.poner({ pos: [54.6, Y, 0], rumbo: -Math.PI / 2, pose: { ...k.POSE_QUIETA, bi: [0.4 - 0.3 * u, 0.2], bd: [0.5 - 0.4 * u, 0.2] }, cara: "llora" }); k.camara(E, { pos: [46.4 + 2.2 * k.suave(l), Y + 4.6, 1.8 - 1.6 * u], mira: [54.6, Y + 4.5, 0], fov: 44, giro: 0.08 - 0.08 * u }, { t, mano: 0.35 });
  };
}
