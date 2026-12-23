import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se abre la puerta del fondo y entra su madre; él, en la cama, se sube las gafas.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E);
  const yo = k.personaje(E, m.ROPA.prota), gafas = m.gafasVR(yo);
  C.reloj(5);
  const ma = k.personaje(E, m.ROPA.madre);
  return (t) => {
    gafas(k.suave(k.tramo(t, desde, desde + 0.5)));
    C.puerta.abrir(k.suave(k.tramo(t, desde, desde + 0.5)));
    const an = k.suave(k.tramo(t, desde + 0.3, hasta));
    ma.poner({ pos: [-7, 0, -9 + 4.5 * an], rumbo: 0.4 * an, pose: an < 1 ? k.poseAnda(t * 8) : k.POSE_QUIETA, cara: "normal" });
    yo.poner({ pos: [5, 1.8, -2.2], rumbo: -0.6, pose: { ...k.poseSentado(), cab: [-0.5, 0, 0] }, cara: "sorpresa" });
    k.camara(E, { pos: [7, 5.4, 8], mira: [-2, 4, -5], fov: 52 }, { t, mano: 0.2 });
  };
}
