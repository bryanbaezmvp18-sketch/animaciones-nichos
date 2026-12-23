import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El monstruo de casas se alza contra la luna roja; ellos, diminutos.
export default function ({ desde, hasta }) {
  const E = m.nocheF({ n1: 330 }), B = m.barrio(E, { n: 3, z0: 6 }), M = m.monstruo(E, 0.8); B.luces(() => 0.6);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const D = m.trozos(E, { en: desde, centro: [0, 2, -46], n: 130, colores: ["#a583d8", "#d87a90", "#6fb0c0", "#3b3550"], fuerza: 20, tam: 1.8, dir: [0, 0.9, 0.3], caja: [12, 2, 5] });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); const s = k.suave(k.tramo(t, desde - 0.05, desde + 0.75)); M.poner({ pos: [0, -34 * (1 - s), -42], bd: [0.3 + 0.5 * s, 0.7 * s], bi: [0.3 + 0.5 * s, 0.7 * s], cab: [0, 0.25, 0], boca: s, inclina: 0.35 * (1 - s) }); yo.poner({ pos: [-2.9, 0, 1], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, tronco: -0.12, bi: [0.5, 0.6], bd: [0.5, 0.6], cab: [0, -0.5, 0] } }); lu.poner({ pos: [2.9, 0, 1], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [1.3, 0.3] } });
    k.camara(E, { pos: [3 - 3 * u, 1.6 + 1.4 * u, 15], mira: [0, 15 + 6 * u, -50], fov: 66, giro: 0.1 - 0.1 * u }, { t, mano: 1.1, golpes: [desde + 0.15, desde + 0.6], fuerza: 1.1 });
  };
}
