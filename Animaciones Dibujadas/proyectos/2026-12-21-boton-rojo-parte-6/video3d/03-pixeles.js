import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Encima del plato: la comida son cubitos de colores que tiemblan.
export default function ({ desde, hasta }) {
  const E = m.oscuro(), C = m.cocinaNoche(E), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota);
  const Px = v.frase(3).t("comida");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    C.luz(1); C.comida(t, t > Px ? 1.4 : 0.3); yo.poner({ visible: false });
    ma.poner({ pos: [0.3, 0, -2.5], rumbo: 0, pose: k.POSE_QUIETA, cara: "sonrisa", parpadeo: 1 });
    k.camara(E, { pos: [0.9 - 0.5 * u, 5.0 - 0.7 * u, 4.2 - 0.9 * u], mira: [0.3, 2.7, 0.3], fov: 42 }, { t, mano: 0.3 });
  };
}
