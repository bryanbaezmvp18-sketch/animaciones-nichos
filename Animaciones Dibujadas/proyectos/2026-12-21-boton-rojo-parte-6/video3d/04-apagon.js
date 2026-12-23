import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El foco parpadea y muere: la cocina queda a oscuras.
export default function ({ desde, hasta }) {
  const E = m.oscuro(), C = m.cocinaNoche(E), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota);
  const A = v.frase(4).t("apagaron");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const vivo = t < A ? (Math.sin(t * 41) + Math.sin(t * 17) > -0.5 ? 1 : 0.15) : 0; C.luz(vivo); C.comida(t, 1);
    ma.poner({ pos: [-1.2, 0, -2.6], rumbo: 0.1, pose: { ...k.POSE_QUIETA, cab: [0, 0.05, 0.3] }, cara: "sonrisa", parpadeo: 1 });
    yo.poner({ pos: [2.2, 0, 2.2], rumbo: Math.PI + 0.35, pose: t > A ? { ...k.POSE_QUIETA, bi: [0.7, 0.4], bd: [0.7, 0.4] } : k.POSE_QUIETA, cara: "miedo" });
    k.camara(E, { pos: [2.6, 6.2, 11 - u], mira: [0, 4, -2], fov: 50 }, { t, mano: 0.4, golpes: [A], fuerza: 0.3 });
  };
}
