import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él en medio de los dos: la cámara gira a su alrededor.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P; J.visor(1);
  k.luz(E, { pos: [0, 9, 4], color: "#ffd8c8", fuerza: 40, alcance: 20 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t, 1.6); yo.poner({ pos: [0, 0, 0], rumbo: 0.2 * Math.sin(q * 5), pose: { ...k.poseManosCabeza(0.9), cab: [0.7 * Math.sin(q * 5.5), 0, 0] }, cara: "preocupada" }); lu.poner({ pos: [4.6, 0, -1], rumbo: -1.3, pose: { ...k.POSE_QUIETA, bi: [1.4, 0.2], bd: [1.4, 0.2] }, cara: "llora" }); j.poner({ pos: [-5, 0, -1], rumbo: 1.3, pose: { ...k.POSE_QUIETA, bd: [1.4, 0.1] }, cara: "triste" });
    const a = -1.0 + 2.0 * u; k.camara(E, { pos: [Math.sin(a) * 13, 5.6 - u, Math.cos(a) * 13], mira: [0, 4, 0], fov: 54, giro: 0.12 * Math.sin(q * 4) }, { t, mano: 0.5 });
  };
}
