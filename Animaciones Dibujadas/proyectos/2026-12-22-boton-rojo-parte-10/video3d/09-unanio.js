import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Hospital: sus padres, un año entero junto a la cama.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); S.acuesta(yo, 0, { cara: "dormido", parpadeo: 0 }); S.acuesta(lu, 8.5, { cara: "dormido", parpadeo: 0 }); pa.poner({ pos: [-4.1, 0, -1.2], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, tronco: 0.3, bd: [1.0, -0.1], bi: [1.0, 0.1], cab: [0, 0.35, 0] }, cara: "triste" }); ma.poner({ pos: [4.1, 0, -1], rumbo: -Math.PI / 2, pose: { ...k.POSE_QUIETA, tronco: 0.25, bi: [2.3, -0.4], bd: [2.3, -0.4], cab: [0, 0.4, 0] }, cara: "llora" });
    k.camara(E, { pos: [-7 + 6 * u, 7.4 - 1.6 * u, 14 - 2 * u], mira: [0, 3.6, -2], fov: 50, giro: -0.06 + 0.06 * u }, { t, mano: 0.2 });
  };
}
