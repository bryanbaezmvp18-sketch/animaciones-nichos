import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La madre, tiesa bajo el foco, sonríe sin parpadear; la cámara se acerca muy lento.
export default function ({ desde, hasta }) {
  const E = m.oscuro(), C = m.cocinaNoche(E), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota);
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    C.luz(0.9 + 0.1 * Math.sin(t * 23) * (Math.sin(t * 3.1) > 0.6 ? 1 : 0)); C.comida(t, 0);
    ma.poner({ pos: [0, 0, -2.4], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0, 0.06, 0.12 * u] }, cara: "sonrisa", parpadeo: 1 }); yo.poner({ visible: false });
    k.camara(E, { pos: [0, 5.4, 8.5 - 4.6 * u], mira: [0, 4.3 + 0.2 * u, -2.4], fov: 46 }, { t, mano: 0.2 });
  };
}
