import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se enciende el visor verde y él avanza entre la niebla.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ sol: 0.7, ambiente: 0.85, luna: [14, 52, -170], n0: 30, n1: 130 }), B = m.barrio(E); B.luces(() => 0);
  const J = m.jugador2(E), j = J.P;
  const A = desde + 0.04, L = k.luz(E, { pos: [0, 5, -20], color: "#4cff9a", fuerza: 0, alcance: 40 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const b = t < A ? 0 : Math.sin(t * 70) > -0.3 || q > 0.3 ? 1 : 0.1; J.brillo(1.5 * b); L.intensity = 120 * b; J.capa(t, 1.6); const z = -27 + 4.6 * q; L.position.z = z + 4; j.poner({ pos: [0, 0, z], rumbo: 0, pose: k.poseAnda(t * 6, 0.9), cara: "enojado" });
    k.camara(E, { pos: [2.5 - 2.5 * u, 1.5 + 1.3 * u, -9 - 6 * k.suave(l)], mira: [0, 4.6, z], fov: 52, giro: 0.12 - 0.12 * u }, { t, mano: 0.5, golpes: [A], fuerza: 0.6 });
  };
}
