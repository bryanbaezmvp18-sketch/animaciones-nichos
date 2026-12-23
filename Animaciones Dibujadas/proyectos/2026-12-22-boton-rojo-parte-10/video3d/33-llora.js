import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano: el padre llora.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  k.particulas(E, "brillos", { centro: [0, 6, -13], caja: [16, 12, 14], n: 120, color: "#ffb0a0" });
  k.luz(E, { pos: [3, 6, -9], color: "#ffdcc8", fuerza: 60, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.brillo(1.2); J.capa(t, 1); j.poner({ pos: [0, 0, -14], rumbo: 0.1, pose: { ...k.POSE_QUIETA, bi: [0.1, 0.1], bd: [0.1, 0.1], cab: [0, 0.12, 0.08], tronco: 0.03 * Math.sin(t * 14) }, cara: "llora" });
    k.camara(E, { pos: [1.6 - 1.4 * u, 4.6, -7 - 0.9 * u], mira: [0, 4.5, -14], fov: 42, giro: 0.04 }, { t, mano: 0.25 });
  };
}
