import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara viaja a la cama de al lado: Luna duerme.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); S.sienta(yo, 0, { pose: { cab: [0.9, 0, 0] }, cara: "sorpresa" }); pa.poner({ pos: [-3.6, 0, -1.8], rumbo: Math.PI / 2, cara: "sonrisa" }); ma.poner({ visible: false }); S.acuesta(lu, 8.5, { pos: [8.5, 1.6, 0.4], cara: "dormido", parpadeo: 0 }); const z = k.suave(l);
    k.camara(E, { pos: [-0.5 + 8.6 * z, 6 + 3 * z, 8 - 4.6 * z], mira: [0.2 + 8.3 * z, 4.2 - 2 * z, -2.4 - 0.6 * z], fov: 50, giro: -0.05 + 0.05 * z }, { t, mano: 0.2 });
  };
}
