import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Remate: ella sonríe y sus ojos se encienden.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.7 } }); E.hemi.intensity = 1.5;
  const C = m.cocina(E), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota);
  yo.poner({ visible: false });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    ma.poner({ pos: [-2, 0, -3], rumbo: 0.1, pose: k.POSE_QUIETA, cara: "sonrisa", ojosRojos: t > desde + 0.25 });
    k.camara(E, { pos: [-1.7, 4.8, 3.2 - 1.2 * u], mira: [-2, 3.9, -3], fov: 46 }, { t, mano: 0.3, golpes: [desde + 0.25] });
  };
}
