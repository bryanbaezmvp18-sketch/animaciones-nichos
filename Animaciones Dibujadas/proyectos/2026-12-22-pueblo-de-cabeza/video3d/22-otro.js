import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Otro golpe: ya no está solo ahí abajo.
export default function ({ desde, hasta }) {
  const G = [desde + 0.06];
  const E = m.raro(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const A = G.map(() => m.anillo(E, "#8fe6ff")), D = G.map((g, i) => m.trozos(E, { en: g, centro: [0, 0.15, 0.6], n: 26, colores: ["#5a5d68", "#8a8d98"], fuerza: 5, tam: 0.28, dir: [0, 1, 0.2], caja: [2.4, 0.05, 1.6], semilla: i + 3 })), L = k.luz(E, { pos: [0, 0.7, 2.6], color: "#8fe6ff", fuerza: 0, alcance: 14 });
  k.luz(E, { pos: [2, 6, 6], color: "#d8e8ff", fuerza: 50, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D.forEach((d) => d(t)); let s = 0; G.forEach((g, i) => { const w = k.tramo(t, g, g + 0.5); A[i]([0, 0.14, 0], 0.8 + 11 * w, w > 0 ? 1 - w : 0); if (w > 0) s = Math.max(s, 1 - w); }); L.intensity = 26 * s;
    m.gira(yo, { pos: [0, 0.6 * s, 0], ang: 0, alto: 5.3, rumbo: 0.2, pose: { ...k.poseManosCabeza(0.8), pi: [0.3 * s, 0.3], pd: [-0.2 * s, 0.3], cab: [0, 0.5, 0] }, cara: "miedo" });
    k.camara(E, { pos: [4 - 3 * u, 8.5 - u, 9], mira: [0, 2.4, 0], fov: 54, giro: 0.2 - 0.2 * u }, { t, mano: 0.7, golpes: G, fuerza: 1.3 });
  };
}
