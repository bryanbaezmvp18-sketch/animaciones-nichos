import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Luna se planta delante y grita.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  k.luz(E, { pos: [3, 5, 5], color: "#ffd0c0", fuerza: 60, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const f = v.frase(5); lu.poner({ pos: [0, 0, 0], rumbo: 0.2, pose: { ...k.POSE_QUIETA, bi: [0.4, 1.2], bd: [1.5 + 0.12 * Math.sin(t * 18), 0.15], tronco: 0.12 }, cara: "grita", boca: k.bocaHabla(t, f.inicio, f.t("gritó") - 0.05) || 0.15 }); yo.poner({ pos: [-2, 0, -3], rumbo: 0.2, cara: "sorpresa" });
    k.camara(E, { pos: [2.6 - 3.2 * u, 3 + 0.7 * u, 8.2 - 2 * u], mira: [0, 3.5, 0], fov: 48, giro: 0.12 - 0.14 * u }, { t, mano: 0.6, golpes: [desde + 0.1], fuerza: 0.3 });
  };
}
