import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Con sus ojos: los párpados se abren y ve a sus padres.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E; E.pon(k.bloque(34, 14, 0.4, k.mat("#d8ecf0"), 4, 7, 14)); k.luz(E, { pos: [0, 6, -3], color: "#fff4e4", fuerza: 45, alcance: 14 });
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); yo.poner({ visible: false }); lu.poner({ visible: false }); S.mantas.forEach((q) => { q.visible = false; }); pa.poner({ pos: [-1.75, 0, 3.4], rumbo: Math.PI - 0.12, pose: { ...k.POSE_QUIETA, tronco: 0.3 + 0.12 * u, cab: [0, 0.05, 0], bi: [1.1, 0.1], bd: [0.3, 0.1] }, cara: "sorpresa" }); ma.poner({ pos: [1.9, 0, 3.2], rumbo: Math.PI + 0.12, pose: { ...k.POSE_QUIETA, tronco: 0.3 + 0.12 * u, cab: [0, 0.05, 0], bi: [2.0, -0.5], bd: [2.0, -0.5] }, cara: "llora" });
    k.camara(E, { pos: [0.3 * Math.sin(q * 5), 3.1, -4.9], mira: [0, 4.6 + 0.3 * u, 3], fov: 66, giro: 0.08 - 0.08 * u }, { t, mano: 0.15 });
  };
}
