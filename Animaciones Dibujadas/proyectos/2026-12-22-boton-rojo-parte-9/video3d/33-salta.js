import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cámara lenta: salta sobre el vacío verde.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  T.casas.forEach((c, i) => { if (i === 3) c.visible = false; }); k.particulas(E, "brillos", { centro: [45, 14, 0], caja: [14, 12, 8], n: 90, color: "#4cff9a" }); k.luz(E, { pos: [45, 6, 0], color: "#4cff9a", fuerza: 500, alcance: 30 }); k.luz(E, { pos: [48, 28, 12], color: "#c9b8ff", fuerza: 300, alcance: 40 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const p = 0.15 + 0.7 * l, x = 36 + 18 * p; E.sombraEn([x, Y, 0], 30); yo.poner({ pos: [x, Y + 5.5 * Math.sin(Math.PI * p), 0], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, bi: [2.5, 0.4], bd: [2.1, 0.5], pi: [1.1, 0.2], pd: [-0.7, 0.2], tronco: 0.15 }, cara: "grita", boca: 0.9 }); lu.poner({ pos: [33.5, Y, 0], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, bi: [1.4, 0.2], bd: [1.4, 0.2] }, cara: "miedo" });
    k.camara(E, { pos: [x + 5 - 6 * u, Y + 0.6 + 2.4 * u, 16.5 - 2 * u], mira: [x - 1.4, Y + 4, 0], fov: 58, giro: 0.24 - 0.34 * u }, { t, mano: 0.3 });
  };
}
