import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él abre los ojos en la cama; su padre no lo puede creer.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); const f = v.frase(20); S.sienta(yo, 0, { pose: { bi: [0.4, 0.2], bd: [0.4, 0.2], tronco: -0.1 }, cara: "sorpresa" }); lu.poner({ visible: false }); pa.poner({ pos: [-3.9, 0, -1.4], rumbo: Math.PI / 2 - 0.1, pose: { ...k.POSE_QUIETA, tronco: 0.2, bi: [1.1, 0.1], bd: [1.1, 0.1] }, cara: "llora", boca: k.bocaHabla(t, f.inicio, f.t("dijo") - 0.05) }); ma.poner({ pos: [4.1, 0, -2.4], rumbo: -Math.PI / 2, pose: { ...k.POSE_QUIETA, bi: [2.3, -0.4], bd: [2.3, -0.4] }, cara: "llora" });
    k.camara(E, { pos: [4 - 3.4 * u, 5.4, 9.6 - 1.4 * u], mira: [-1.5, 4.4, -2], fov: 50, giro: 0.04 }, { t, mano: 0.2 });
  };
}
