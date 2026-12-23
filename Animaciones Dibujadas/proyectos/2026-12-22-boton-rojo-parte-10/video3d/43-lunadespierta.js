import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Luna abre los ojos y le sonríe.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); yo.poner({ visible: false }); pa.poner({ visible: false }); ma.poner({ visible: false }); const s = k.suave(k.tramo(t, desde + 0.3, desde + 0.95)), o = k.tramo(t, desde + 0.08, desde + 0.28), w = k.tramo(s, 0.6, 1); lu.poner({ pos: [8.5, 1.6 - 0.9 * s, 0.4 - 3.2 * s], rumbo: 0, tumbado: 1 - s, parpadeo: s > 0.5 ? 1 : o, pose: { ...k.POSE_QUIETA, pi: [1.57 * s, 0], pd: [1.57 * s, 0], bi: [0.3 * s, 0.2 * s], bd: [2.5 * w, 0.35 * s + 0.3 * Math.sin(t * 12) * w], cab: [-0.25 * s, 0, 0.08 * s] }, cara: s > 0.5 ? "feliz" : o > 0 ? "sorpresa" : "dormido" });
    k.camara(E, { pos: [6 + 1.6 * u, 8.6 - 2.4 * u, 4.6 + 1.2 * u], mira: [8.5, 3.6, -2.8], fov: 46, giro: 0.05 - 0.05 * u }, { t, mano: 0.2 });
  };
}
