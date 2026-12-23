import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Abraza el aire: ella ya no está; los últimos cubos suben y la cámara también.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const r = k.azar(8), O = Array.from({ length: 150 }, () => [(r() - 0.5) * 2.4, 1 + r() * 4.5, (r() - 0.5) * 2, 3 + r() * 7, 0.2 + r() * 0.3]);
  const sube = m.cubos(E, 150, ["#ff8fb3", "#ffd0a0", "#c25a82", "#ffffff"], (i, t) => { const o = O[i], w = t - desde + 0.15; return [-0.6 + o[0] * (1 + w), o[1] + o[3] * w, o[2] * (1 + w), o[4] * Math.max(0, 1 - w * 0.9), t * 3 + i]; }, { emite: "#402028" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); sube(t); yo.poner({ pos: [1, 0, 0], rumbo: -0.7, pose: { ...k.poseRodillas(k.suave(k.tramo(t, desde, desde + 0.35))), bi: [0.9, -0.3], bd: [0.9, -0.3], cab: [0, -0.4, 0] }, cara: "llora" });
    k.camara(E, { pos: [-3 + u, 6 + 7 * u, 9.5 + 2 * u], mira: [0.4, 3.4, 0], fov: 50 }, { t, mano: 0.2 });
  };
}
