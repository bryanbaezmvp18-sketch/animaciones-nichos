import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La madre pone el plato en la mesa; él sonríe.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.7 } }); E.hemi.intensity = 1.5;
  const C = m.cocina(E), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota);
  const D = v.frase(15).t("sirvió");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const s = k.suave(k.tramo(t, desde, D + 0.3));
    ma.poner({ pos: [-3.2, 0, -1.6], rumbo: 1.0, pose: { ...k.POSE_QUIETA, bd: [1.35, -0.1], cab: [0, 0.2, 0] }, cara: "sonrisa" });
    yo.poner({ pos: [1.4, 0.45, -2.1], rumbo: -0.15, pose: k.poseSentado(), cara: "feliz" });
    const h = ma.donde("mano-d"); C.plato.position.set(h[0] + (1.1 - h[0]) * s, h[1] + 0.5 + (2.48 - h[1] - 0.5) * s, h[2] + (0.1 - h[2]) * s);
    k.camara(E, { pos: [0.6 - 0.8 * u, 5.6, 12.6 - 1.2 * u], mira: [-0.9, 3.5, -1], fov: 52 }, { t, mano: 0.2 });
  };
}
