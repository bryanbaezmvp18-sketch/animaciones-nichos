import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Una mano sale de la puerta y lo jala.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-24, 60, -150] }), F = m.fachada(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  F.abrir(1); F.hueco(0.12); k.luz(E, { pos: [-1, 7, 10], color: "#ffbe78", fuerza: 70, alcance: 16 }); k.luz(E, { pos: [9, 5, 9], color: "#4cff9a", fuerza: 60, alcance: 18 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.sale(k.tramo(t, desde + 0.3, hasta)); yo.poner({ pos: [2.2 - 2 * s, 0.27, 4.4 - 3 * s], rumbo: 0.5, pose: { ...k.POSE_QUIETA, bi: [0.4 + 1.1 * l, 0.9], bd: [1.8 * s, 0.9], tronco: -0.35 * s, pi: [0.9 * s, 0.1], pd: [0.4 * s, 0.1] }, cara: "grita", boca: 0.8 }); lu.poner({ pos: [-0.9 - 0.3 * s, 0.27, 2.2 - 1.6 * s], rumbo: 0.9, pose: { ...k.POSE_QUIETA, bd: [1.7, 0.1], bi: [1.4, -0.2] }, cara: "enojado" });
    k.camara(E, { pos: [-4 + 5.5 * u, 3.4 + 1.4 * u, 12.5 - 1.5 * u], mira: [0.6 - 0.4 * u, 3.8, 2], fov: 54, giro: 0.22 - 0.34 * u }, { t, mano: 0.9, golpes: [desde + 0.08, desde + 0.4], fuerza: 0.6 });
  };
}
