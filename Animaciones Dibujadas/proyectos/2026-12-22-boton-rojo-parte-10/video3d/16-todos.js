import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El anciano y las casas parpadean y se deshacen en píxeles.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const an = k.personaje(E, m.ROPA.vecino), ve = k.personaje(E, m.ROPA.madre); m.barba(an); const A = desde + 0.55, da = m.deshacer(E, an, A, { semilla: 4, n: 44 }), dv = m.deshacer(E, ve, A + 0.25, { semilla: 6, n: 44 });
  k.luz(E, { pos: [0, 7, 4], color: "#ffd0c0", fuerza: 90, alcance: 18 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const p = Math.sin(t * 55) > 0; an.poner({ pos: [-1.5 + (p ? 0.08 : 0), 0, -2], rumbo: 0.3, pose: { ...k.POSE_QUIETA, bi: [1.0, 0.1], bd: [1.0, 0.1], cab: [0, 0.4, 0] }, cara: "susto" }); ve.poner({ pos: [2, 0, -4], rumbo: -0.2, pose: { ...k.POSE_QUIETA, bi: [1.2, 0.3], bd: [1.2, 0.3] }, cara: "miedo" }); da(t); dv(t); B.casas.forEach((c, i) => c.luz(Math.sin(t * 30 + i * 2) > 0 ? 1 : 0));
    k.camara(E, { pos: [-4 + 5 * u, 3.4 + u, 10.5 - 1.5 * u], mira: [0.2, 4, -3], fov: 54, giro: 0.1 - 0.2 * u }, { t, mano: 0.5 });
  };
}
