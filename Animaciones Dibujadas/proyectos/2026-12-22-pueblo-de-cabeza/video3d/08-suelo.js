import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// La cámara cae hasta el suelo: algo late debajo.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const A = [0, 1].map(() => m.anillo(E, "#8fe6ff")), L = k.luz(E, { pos: [0, 0.6, 0], color: "#8fe6ff", fuerza: 0, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    A.forEach((a, i) => { const w = k.tramo(t, desde + 0.15 + i * 0.25, desde + 0.8 + i * 0.25); a([0, 0.12, 0], 0.5 + 9 * w, w > 0 ? 1 - w : 0); }); L.intensity = 90 * k.pulso(t, desde + 0.45, 0.7);
    k.camara(E, { pos: [0.5, 11 - 9.4 * k.entra(l), 9 - 2 * l], mira: [0, 0, -1.5 * l], fov: 56, giro: 0.3 * l }, { t, mano: 0.4 });
  };
}
