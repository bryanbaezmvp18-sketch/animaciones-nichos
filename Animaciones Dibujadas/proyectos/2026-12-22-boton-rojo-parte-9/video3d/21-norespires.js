import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Luna habla y le tapa la boca; los dos se agachan.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [2.5, 4.2, 2.5], color: "#ffc98a", fuerza: 46, alcance: 12 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); const f = v.frase(10), n = f.t("No"), s = k.suave(k.tramo(t, n - 0.1, n + 0.2)); lu.poner({ pos: [-1.5 + 0.3 * s, 0, -1.6], rumbo: 0.75, pose: { ...k.POSE_QUIETA, bd: [0.5 + 1.75 * s, 0.05], bi: [0.4, 0.1], cab: [0.1, -0.15, 0] }, cara: "miedo", boca: k.bocaHabla(t, desde, f.fin) }); yo.poner({ pos: [1.5, -0.9 * s, -2], rumbo: -0.7, pose: { ...k.POSE_QUIETA, pi: [0.9 * s, 0.1], pd: [-0.7 * s, 0], bi: [0.3, 0.2], bd: [0.3, 0.2] }, cara: "sorpresa" });
    k.camara(E, { pos: [3.2 - 4.4 * u, 4.4 - 0.4 * u, 9 - 1.6 * u], mira: [0, 3.7 - 0.3 * u, -2], fov: 52, giro: -0.05 + 0.05 * u }, { t, mano: 0.3 });
  };
}
