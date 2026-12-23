import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El suelo se agrieta y tiembla bajo sus pies.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const D = [0.25, 0.6, 0.95].map((d, i) => m.trozos(E, { en: desde + d, centro: [(i - 1) * 2.5, 0.3, -8], n: 40, colores: ["#6b6385", "#3b3550", "#ff5a4a"], fuerza: 9, tam: 0.6, dir: [0, 1, 0.1], caja: [3, 0.2, 3] })); k.luz(E, { pos: [0, 1.5, -8], color: "#ff3a2a", fuerza: 260, alcance: 26 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D.forEach((d) => d(t)); const s = 0.12 * Math.sin(t * 50); yo.poner({ pos: [-1.6 + s, 0, 0], rumbo: Math.PI + 0.2, pose: { ...k.POSE_QUIETA, bi: [0.3, 1.1], bd: [0.3, 1.1], pi: [0.3, 0.2], pd: [-0.2, 0.2] } }); lu.poner({ pos: [1.8 - s, 0, 0.4], rumbo: Math.PI + 0.6, pose: { ...k.POSE_QUIETA, bi: [1.3, 0.3], bd: [0.3, 0.9] } });
    k.camara(E, { pos: [-3.5 + 4 * u, 1.2 + 1.6 * u, 10], mira: [0, 3.2, -8], fov: 58, giro: -0.12 + 0.2 * u }, { t, mano: 1.3, golpes: [desde + 0.25, desde + 0.6, desde + 0.95], fuerza: 0.8 });
  };
}
