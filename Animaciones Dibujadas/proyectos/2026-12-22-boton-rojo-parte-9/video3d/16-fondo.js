import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La calle a oscuras: la cámara avanza hacia la niebla.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ sol: 0.7, ambiente: 0.85, luna: [14, 52, -170], n0: 30, n1: 130 }), B = m.barrio(E); B.luces(() => 0);
  const J = m.jugador2(E), j = J.P;
  J.brillo(0);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t); j.poner({ pos: [0, 0, -46], rumbo: 0, pose: k.POSE_QUIETA }); k.camara(E, { pos: [-1.5 + 1.5 * u, 3.4, 10 - 22 * k.suave(l)], mira: [0, 4.6, -46], fov: 54, giro: -0.1 + 0.1 * u }, { t, mano: 0.6 });
  };
}
