import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cae dentro de la casa y la puerta se cierra detrás.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const C = desde + 0.36; k.luz(E, { pos: [0, 5, 3], color: "#ffd9a8", fuerza: 90, alcance: 16 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); S.abrir(1 - k.sale(k.tramo(t, desde + 0.12, C))); const s = k.entra(k.tramo(t, desde - 0.1, desde + 0.5)); yo.poner({ pos: [-3.8 + 2 * s, 0, -7.5 + 5.5 * s], rumbo: 0.4, tumbado: -0.45 * s, pose: { ...k.POSE_QUIETA, bi: [2.2, 0.4], bd: [2.0, 0.4], pi: [-0.3, 0.2], pd: [0.3, 0.2] }, cara: "susto" }); lu.poner({ pos: [-1.4, 0, -7], rumbo: -Math.PI / 2 - 0.5, pose: { ...k.POSE_QUIETA, bi: [1.5, 0], bd: [1.5, 0] } });
    k.camara(E, { pos: [2.5 - 4 * u, 1.4 + 2 * u, 7], mira: [-2.6, 3.2, -6], fov: 58, giro: -0.2 + 0.2 * u }, { t, mano: 0.6, golpes: [C], fuerza: 0.9 });
  };
}
