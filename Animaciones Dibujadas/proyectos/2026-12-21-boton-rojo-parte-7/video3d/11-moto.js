import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Salta sobre la moto; la cámara gira a su alrededor.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  const M = m.moto(E);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); const s = k.suave(k.tramo(t, desde, desde + 0.45)); M.g.position.set(0, 0, 0);
    yo.poner({ pos: [-3.5 * (1 - s), 1.1 * s + 2.2 * Math.sin(s * Math.PI), -0.7], rumbo: 0, pose: s < 1 ? { ...k.poseBrazosArriba(0.5, 0), pi: [1.2, 0.4], pd: [0.4, 0.2] } : m.poseMoto(t), cara: "decidido" });
    const a = -1.5 + 1.9 * u; k.camara(E, { pos: [Math.sin(a) * 11.5, 3 + 1.5 * u, Math.cos(a) * 11.5], mira: [0, 3.4, 0], fov: 50 }, { t, mano: 0.4, golpes: [desde + 0.45], fuerza: 0.35 });
  };
}
