import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Entra corriendo al baño y se planta frente al espejo (detrás del espejo, su reflejo hace lo mismo).
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.4 } });
  E.hemi.intensity = 1.3;
  const yo = k.personaje(E, m.ROPA.prota), re = k.personaje(E, m.ROPA.prota);
  const B = m.banio(E, { reflejo: re });
  return (t) => {
    const p = k.suave(k.tramo(t, desde, hasta - 0.3)), z = B.Z + 2.6 + 4 * (1 - p);
    B.poner(yo, { pos: [-1.2, 0, z], pose: p < 1 ? k.poseCorre(t * 10, 1 - p) : k.POSE_QUIETA, cara: "miedo", t });
    k.camara(E, { pos: [2.6, 7.6, z + 5.5], mira: [-0.6, 6.0, B.Z - 2.6], fov: 50 }, { t, mano: 0.3 });
  };
}
