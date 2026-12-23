import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El padre, a su lado, toma la mano de su hijo.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  const yo = k.personaje(E, m.ROPA.prota);
  k.particulas(E, "brillos", { centro: [0, 6, -13], caja: [16, 12, 14], n: 120, color: "#ffb0a0" });
  k.luz(E, { pos: [4, 7, -12], color: "#ffdcc8", fuerza: 80, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.brillo(1.4); J.capa(t, 0.6); const s = k.suave(l); yo.poner({ pos: [1.1, 0, -14.3], rumbo: Math.PI + 0.1, pose: { ...k.POSE_QUIETA, bd: [0.9 + 0.42 * s, 0.02], bi: [0.1, 0.1], cab: [0.4, 0.2, 0] }, cara: "llora" }); j.poner({ pos: [-1.9, 0, -14], rumbo: Math.PI - 0.25, pose: { ...k.POSE_QUIETA, bi: [0.9 + 0.68 * s, -0.02], bd: [0.1, 0.1], cab: [-0.4, 0.2, 0] }, cara: "llora" });
    k.camara(E, { pos: [-3.5 + 2.5 * u, 7.6 + 1.2 * u, -23.5 + u], mira: [-0.3, 3.5, -15.4], fov: 50, giro: 0.06 - 0.06 * u }, { t, mano: 0.25 });
  };
}
