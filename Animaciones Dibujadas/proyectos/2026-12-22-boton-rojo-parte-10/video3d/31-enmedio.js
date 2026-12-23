import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Llega al botón… y su padre se interpone.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const yo = k.personaje(E, m.ROPA.prota);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  k.luz(E, { pos: [3, 7, -7], color: "#ffd0b8", fuerza: 45, alcance: 20 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.brillo(1.6); J.capa(t, 2.4); const s = k.entra(k.tramo(t, desde + 0.55, desde + 0.85)); yo.poner({ pos: [0, 0, -6 - 3 * k.entra(k.tramo(t, desde, desde + 0.6))], rumbo: Math.PI, pose: q < 0.55 ? k.poseCorre(t * 15, 1.1) : { ...k.POSE_QUIETA, tronco: -0.12, bi: [0.5, 0.6], bd: [0.5, 0.6] } }); j.poner({ pos: [-9 + 9 * s, 0, -14.2], rumbo: s < 1 ? 1.2 * (1 - s) : 0, pose: { ...k.POSE_QUIETA, bi: [0.3, 1.45 * s], bd: [0.3, 1.45 * s] }, cara: "enojado" });
    k.camara(E, { pos: [4.5 - 2.5 * u, 5.6 - 0.6 * u, 2.5 - 1.5 * u], mira: [0, 4, -13], fov: 54, giro: 0.08 - 0.08 * u }, { t, mano: 0.6, golpes: [desde + 0.8], fuerza: 0.5 });
  };
}
