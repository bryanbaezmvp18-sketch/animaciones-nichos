import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Luna, con los ojos llorosos, le dice la verdad.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [2.5, 4.2, 2.5], color: "#ffc98a", fuerza: 46, alcance: 12 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); const f = v.frase(14); lu.poner({ pos: [0, 0, -2], rumbo: 0.2, pose: { ...k.POSE_QUIETA, bd: [1.2, -0.55], bi: [0.2, 0.1], cab: [0, -0.05, 0.08] }, cara: "llora", boca: k.bocaHabla(t, f.inicio, f.t("me") - 0.05) }); k.camara(E, { pos: [2.4 - 2.6 * u, 3.9, 5 - 1.6 * u], mira: [0, 3.55, -2], fov: 44, giro: -0.04 + 0.06 * u }, { t, mano: 0.25 });
  };
}
