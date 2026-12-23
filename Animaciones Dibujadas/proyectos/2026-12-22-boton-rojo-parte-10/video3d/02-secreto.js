import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El padre de espaldas, con la capa al viento; se gira hacia ellos.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [4, 6, 2], color: "#c9b8ff", fuerza: 80, alcance: 20 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t, 2.2); j.poner({ pos: [0, 0, -5], rumbo: Math.PI * (1 - k.suave(k.tramo(t, desde + 0.9, hasta))), pose: { ...k.POSE_QUIETA, bi: [0.1, 0.25], bd: [0.1, 0.25], cab: [0, 0.1, 0] }, cara: "normal" }); yo.poner({ pos: [2.4, 0, 4.5], rumbo: Math.PI + 0.3, pose: { ...k.POSE_QUIETA, bi: [0.4, 0.35], bd: [0.4, 0.35] } }); lu.poner({ pos: [5, 0, 4], rumbo: Math.PI + 0.7 });
    k.camara(E, { pos: [-4 + 5 * u, 1.8 + 3 * u, 12.5 - 7 * u], mira: [0, 4.3, -5], fov: 52, giro: 0.14 - 0.14 * u }, { t, mano: 0.35 });
  };
}
