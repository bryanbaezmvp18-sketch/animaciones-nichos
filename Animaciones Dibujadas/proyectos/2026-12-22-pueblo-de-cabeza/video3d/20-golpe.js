import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Su cara de miedo… y un golpe lo sacude.
export default function ({ desde, hasta }) {
  const E = m.raro(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const V = Array.from({ length: 3 }, (_, i) => m.vecino(E, i));
  k.luz(E, { pos: [-3, 5, 7], color: "#d8e8ff", fuerza: 60, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const G = v.frase(9).t('golpe') + 0.05, s = Math.max(0, 1 - k.tramo(t, G, G + 0.45)) * (t >= G ? 1 : 0); m.gira(yo, { pos: [0, 0.35 * Math.sin(PI * k.tramo(t, G, G + 0.25)), 0], ang: 0, alto: 5.3, rumbo: 0.08, pose: { ...Q, bi: [0.3, 0.2 + 0.7 * s], bd: [0.3, 0.2 + 0.7 * s], cab: [t < G ? 0.5 * Math.sin(q * 4) : 0, 0.35 * k.tramo(t, G, G + 0.4), 0] }, cara: t < G ? "preocupada" : "susto" }); V.forEach((p, i) => m.gira(p, { pos: [i * 4.6 - 4.6, 0, -8], pose: m.poseManos(0, 0), cara: "sospecha" }));
    k.camara(E, { pos: [-2.4 + 2.4 * u, 4 + 0.4 * u, 11 - 3 * u], mira: [0, 4, 0], fov: 48, giro: 0.06 - 0.06 * u }, { t, mano: 0.3, golpes: [G], fuerza: 1.1 });
  };
}
