import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su madre de verdad, a contraluz; la cámara la rodea.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ma = k.personaje(E, m.ROPA.madre);
  k.particulas(E, "brillos", { centro: [0, 5, -6], caja: [16, 10, 8], n: 90 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); ma.poner({ pos: [0, 0, -5], rumbo: 0.1, pose: { ...k.poseRespira(t), bi: [0.35 * u, 0.35 * u], bd: [0.35 * u, 0.35 * u] }, cara: t > v.frase(10).t("verdad") ? "sonrisa" : "preocupada" });
    yo.poner({ pos: [3, 0, -0.6], rumbo: Math.PI + 0.6, pose: k.mezPose(k.poseRodillas(1), k.POSE_QUIETA, k.suave(k.tramo(t, desde + 0.3, hasta - 0.3))) });
    const a = -0.8 + 0.85 * u; k.camara(E, { pos: [Math.sin(a) * 11.5, 3 + 2 * u, -5 + Math.cos(a) * (12.5 - 4.5 * u)], mira: [0.3, 4, -5], fov: 48 }, { t, mano: 0.3 });
  };
}
