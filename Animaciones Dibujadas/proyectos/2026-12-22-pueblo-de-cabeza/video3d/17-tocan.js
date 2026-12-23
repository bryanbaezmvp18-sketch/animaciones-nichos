import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// ¡PUM! Los dos pies en el suelo: onda azul por toda la calle.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const I = desde + 0.06, A = [0, 1, 2].map(() => m.anillo(E, "#8fe6ff")), D = m.trozos(E, { en: I, centro: [0, 0.2, 0], n: 50, colores: ["#5a5d68", "#8a8d98", "#8fe6ff"], fuerza: 7, tam: 0.4, dir: [0, 0.9, 0.3], caja: [1.4, 0.1, 1] }), L = k.luz(E, { pos: [0, 0.8, 2.5], color: "#8fe6ff", fuerza: 0, alcance: 18 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); L.intensity = 32 * (1 - k.tramo(t, I, I + 0.7)); A.forEach((a, i) => { const w = k.tramo(t, I + i * 0.12, I + 0.75 + i * 0.12); a([0, 0.15, 0], 1 + 24 * w, w > 0 ? 1 - w : 0); }); m.gira(yo, { pos: [0, Math.max(0, 14 * (I - t)), 0], ang: 0, alto: 5.3, rumbo: 0.1, pose: { ...Q, bi: [0.4, 1.0 - 0.5 * l], bd: [0.4, 1.0 - 0.5 * l], pi: [0.15, 0.2], pd: [-0.1, 0.2], cab: [0, 0.45 * l, 0] }, cara: "susto" });
    k.camara(E, { pos: [3 - 3.6 * u, 0.9 + 1.4 * u, 8.6 + 2.2 * u], mira: [0, 1.4 + 1.6 * u, 0], fov: 56, giro: 0.16 - 0.16 * u }, { t, mano: 0.6, golpes: [I], fuerza: 1.5 });
  };
}
