import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Solo quedaron sus zapatos, en medio de la calle.
export default function ({ desde, hasta }) {
  const E = m.raro(); m.pueblo2(E);
  m.zapatos(E, [0, 0, 0], 0.25); k.haz(E, { color: "#ffe9b8", radio: 2.6, alto: 30, opacidad: 0.05, centro: [0, 0, 0] }); k.particulas(E, "polvo", { centro: [0, 2, 0], caja: [6, 5, 6], n: 60, color: "#fff0d0" });
  k.luz(E, { pos: [2, 4, 4], color: "#ffe0b0", fuerza: 22, alcance: 14 });
  const yo = k.personaje(E, m.ROPA.nino);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    m.gira(yo, { pos: [1.2, 0, -5], rumbo: 0, pose: m.poseManos(t * 2, 0.12), cara: "llora" }); const a = -0.7 + 1.1 * u;
    k.camara(E, { pos: [Math.sin(a) * 7.6, 3.6 - 1.8 * u, Math.cos(a) * 7.6], mira: [0.3, 0.7, -1], fov: 48, giro: 0.08 - 0.08 * u }, { t, mano: 0.3 });
  };
}
