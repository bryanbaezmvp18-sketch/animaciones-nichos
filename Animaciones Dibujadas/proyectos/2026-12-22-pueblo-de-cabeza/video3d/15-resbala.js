import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// La mano pisa una cáscara… y resbala.
export default function ({ desde, hasta }) {
  const E = m.dia(); m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const P = k.bloque(0.4, 0.12, 0.4, k.mat("#ffd93a"), 0, 0.12, 0); E.pon(P); const T = [0, 1, 2, 3].map((i) => { const b = k.bloque(0.38, 0.1, 1.2, k.mat("#ffd93a"), Math.sin(i * 1.57 + 0.4) * 0.6, 0.1, Math.cos(i * 1.57 + 0.4) * 0.6); b.rotation.y = i * 1.57 + 0.4; P.add(b); return b; });
  k.luz(E, { pos: [2, 3, 8], color: "#ffe8d0", fuerza: 40, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.entra(k.tramo(t, desde + 0.18, hasta)); P.position.set(1.6 + 5 * s, 0.3 * s, 1.6 + 1.5 * s); P.rotation.y = 9 * s; m.gira(yo, { pos: [0.2 - 0.6 * s, 0.7 * s, 0.3], rumbo: 0.1, ang: PI - 0.75 * s, pose: { ...m.poseManos(t * 10, 0.5), bd: [PI - 0.4 - 1.2 * s, 0.4 + s], pi: [0.6 * s, 0.6 * s], pd: [-0.4, 0.8 * s] }, cara: s > 0.1 ? "susto" : "feliz", boca: s });
    k.camara(E, { pos: [2.6 - 2 * u, 1.4 + 1.2 * u, 11.5], mira: [0.4, 1.5 + 1.1 * u, 0], fov: 54, giro: 0.1 + 0.3 * s }, { t, mano: 0.8 });
  };
}
