import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Plano bajo del padre con los brazos abiertos; baja los brazos.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  k.particulas(E, "brillos", { centro: [0, 6, -13], caja: [16, 12, 14], n: 120, color: "#ffb0a0" });
  k.luz(E, { pos: [3, 6, -8], color: "#ffd0b8", fuerza: 70, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.brillo(1.4); J.capa(t, 2); const s = k.suave(k.tramo(t, desde + 0.35, hasta)); j.poner({ pos: [0, 0, -14], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [0.3, 1.45 - 1.2 * s], bd: [0.3, 1.45 - 1.2 * s], cab: [0, 0.3 * s, 0] }, cara: s > 0.4 ? "triste" : "enojado" });
    k.camara(E, { pos: [-3.5 + 3.5 * u, 2 + 1.8 * u, -3.5 - 1.2 * u], mira: [0, 4.2, -14], fov: 52, giro: -0.1 + 0.1 * u }, { t, mano: 0.4 });
  };
}
