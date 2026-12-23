import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cae agachado en la avenida; la grúa sube y descubre la ciudad.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  const D = m.trozos(E, { en: desde + 0.12, centro: [0, 0.2, 2], n: 40, colores: ["#8f8a86", "#5a5a60"], fuerza: 6, tam: 0.3, dir: [0, 1, 0], caja: [1.6, 0.1, 1.6] });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); D(t); const a = k.suave(k.tramo(t, desde + 0.35, desde + 0.9));
    yo.poner({ pos: [0, Math.max(0, 6 * (1 - q / 0.12)), 2], rumbo: Math.PI, pose: k.mezPose({ ...k.poseRodillas(0.7), bi: [0.9, 0.3], bd: [0.2, 0.9] }, { ...k.POSE_QUIETA, cab: [0, -0.35, 0] }, a) });
    k.camara(E, { pos: [3 - 3 * u, 1.6 + 6 * u, 9 + 6 * u], mira: [0, 3 + 8 * u, -10 * u], fov: 56 }, { t, mano: 0.3, golpes: [desde + 0.12], fuerza: 0.9 });
  };
}
