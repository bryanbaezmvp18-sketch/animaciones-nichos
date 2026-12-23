import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cara de casa: ventanas rojas y una puerta que ruge.
export default function ({ desde, hasta }) {
  const E = m.nocheF({ n1: 330 }), B = m.barrio(E, { n: 3, z0: 6 }), M = m.monstruo(E, 0.8); B.luces(() => 0.6);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    M.poner({ pos: [0, 0, -52], bd: [1.0, 0.9], bi: [1.0, 0.9], cab: [0.08 * Math.sin(t * 40), 0.2, 0], boca: 0.7 + 0.3 * Math.sin(t * 22), inclina: 0.15 }); const c = M.cabeza();
    k.camara(E, { pos: [c[0] - 5 + 6 * u, c[1] - 9 + 3 * u, c[2] + 27 - 6 * u], mira: [c[0], c[1] - 1, c[2]], fov: 58, giro: -0.16 + 0.2 * u }, { t, mano: 1.6, golpes: [desde + 0.05, desde + 0.35], fuerza: 1.2 });
  };
}
