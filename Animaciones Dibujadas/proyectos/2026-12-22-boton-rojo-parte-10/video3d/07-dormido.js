import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde arriba: él mismo, dormido en una cama de hospital.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); S.acuesta(yo, 0, { cara: "dormido", parpadeo: 0 }); S.acuesta(lu, 8.5, { cara: "dormido", parpadeo: 0 }); pa.poner({ visible: false }); ma.poner({ visible: false });
    k.camara(E, { pos: [1.2 * u, 13.4 - 4.2 * u, 0.5 - 1.6 * u], mira: [0, 1.5, -2.2 - 0.6 * u], fov: 50, giro: -0.35 + 0.35 * u }, { t, mano: 0.2 });
  };
}
