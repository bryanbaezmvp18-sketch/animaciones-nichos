import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Adentro: la luz verde se cuela por la puerta; ellos, agachados.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); S.verde(0.75 + 0.25 * Math.sin(t * 9)); yo.poner({ pos: [0.6, -1.4, -2.6], rumbo: Math.PI + 0.75, pose: { ...k.POSE_QUIETA, pi: [1.5, 0.1], pd: [-1.0, 0], bi: [1.0, -0.2], bd: [0.6, 0.1] } }); lu.poner({ pos: [2.7, -0.5, -2], rumbo: Math.PI + 0.9, pose: { ...k.POSE_QUIETA, pi: [0.6, 0], pd: [-0.7, 0], bi: [1.5, -0.1], bd: [1.4, -0.3] } });
    k.camara(E, { pos: [3.5 - 3 * u, 5.4 - 1.6 * u, 7 - 3 * u], mira: [-2.6, 3, -8.5], fov: 56, giro: 0.1 - 0.12 * u }, { t, mano: 0.35 });
  };
}
