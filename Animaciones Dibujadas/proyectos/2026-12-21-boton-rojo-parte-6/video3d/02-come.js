import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Le habla con la cabeza torcida, demasiado cerca; él se hace para atrás.
export default function ({ desde, hasta }) {
  const E = m.oscuro(), C = m.cocinaNoche(E), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota);
  const f = v.frase(2);
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    C.luz(1); C.comida(t, 0);
    ma.poner({ pos: [-1.5, 0, -2.3], rumbo: 0.5, pose: { ...k.POSE_QUIETA, cab: [0.15, 0.1, 0.5 * k.suave(k.tramo(t, desde, desde + 1.6))] }, cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.t("dijo") - 0.1), parpadeo: 1 });
    yo.poner({ pos: [2.1, 0, 0.6 + 0.3 * u], rumbo: Math.PI + 0.9, pose: { ...k.POSE_QUIETA, cab: [0, -0.08, 0] }, cara: "miedo" });
    k.camara(E, { pos: [2.9 - 0.8 * u, 5.7, 5.2 - 1.2 * u], mira: [-1, 4.4, -2], fov: 46 }, { t, mano: 0.3 });
  };
}
