import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El viejo cae del cielo con su botón dorado: pose de héroe.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi); m.botonDorado(vi); const I = desde + 0.22, D = m.trozos(E, { en: I, centro: [0, 0.3, 0], n: 24, colores: ["#6b6385", "#f2c94c", "#3b3550"], fuerza: 9, tam: 0.32, dir: [0, 0.9, 0.2], caja: [1.8, 0.2, 1.8] }), An = m.anillo(E, "#ffd25a");
  k.luz(E, { pos: [-3, 5, 6], color: "#ffe0a0", fuerza: 55, alcance: 16 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); const w = k.tramo(t, I, I + 0.5); An([0, 0.4, 0], 1 + 12 * w, w > 0 ? 1 - w : 0); vi.poner({ pos: [0, Math.max(0, 45 * (I - t)), 0], rumbo: 0.1, pose: k.mezPose({ ...k.poseRodillas(0.7), bi: [0.8, 0.2], bd: [0.2, 1.0], cab: [0, 0.2, 0] }, { ...k.POSE_QUIETA, bi: [1.5, 0.6], bd: [0.3, 0.5], pi: [0.2, 0.2], pd: [-0.2, 0.2] }, k.suave(k.tramo(t, I + 0.2, I + 0.5))), cara: "decidido" });
    k.camara(E, { pos: [-3 + 3 * u, 1.3 + 1.4 * u, 9.8 - 1.6 * u], mira: [0, 3.7, 0], fov: 52, giro: -0.12 + 0.12 * u }, { t, mano: 0.8, golpes: [I], fuerza: 1 });
  };
}
