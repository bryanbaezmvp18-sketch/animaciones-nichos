import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La abraza mientras se deshace; la cámara da media vuelta muy lento.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ma = k.personaje(E, m.ROPA.madre);
  const r = k.azar(5), O = Array.from({ length: 130 }, () => [(r() - 0.5) * 2, 1 + r() * 4.4, (r() - 0.5) * 1.4, 1.4 + r() * 2.6, r() * 3, 0.12 + r() * 0.24]);
  const sube = m.cubos(E, 130, ["#ff8fb3", "#ffd0a0", "#c25a82", "#ffffff"], (i, t) => { const o = O[i], w = (t * o[3] * 0.6 + o[4]) % 3.4, a = k.tramo(t, desde, desde + 1.6); return [-0.95 + o[0] * (1 + w * 0.5), o[1] + w * 1.7, 0 + o[2] * (1 + w * 0.5), i / 130 < a ? o[5] * (1 - w / 3.4) : 0, t * 2 + o[4]]; }, { emite: "#402028" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); sube(t); const s = k.suave(k.tramo(t, desde - 0.2, desde + 0.45));
    ma.poner({ pos: [-2 + 0.95 * s, 0, 0], rumbo: Math.PI / 2 - 0.25, pose: k.poseAbraza(s), cara: "triste", parpadeo: 1 - 0.8 * u }); yo.poner({ pos: [2 - 0.95 * s, 0, 0], rumbo: -Math.PI / 2 + 0.45, pose: k.poseAbraza(s), cara: "llora" });
    const a = -0.6 + 1.0 * u; k.camara(E, { pos: [Math.sin(a) * (10.5 - 2.5 * u), 4.6, Math.cos(a) * (10.5 - 2.5 * u)], mira: [0, 4, 0], fov: 48 }, { t, mano: 0.2 });
  };
}
