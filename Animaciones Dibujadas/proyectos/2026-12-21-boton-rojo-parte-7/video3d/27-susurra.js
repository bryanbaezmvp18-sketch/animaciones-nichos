import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de ella: sonríe y se le escapan los píxeles.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ma = k.personaje(E, m.ROPA.madre);
  const f = v.frase(16);
  const r = k.azar(5), O = Array.from({ length: 130 }, () => [(r() - 0.5) * 2, 1 + r() * 4.4, (r() - 0.5) * 1.4, 1.4 + r() * 2.6, r() * 3, 0.12 + r() * 0.24]);
  const sube = m.cubos(E, 130, ["#ff8fb3", "#ffd0a0", "#c25a82", "#ffffff"], (i, t) => { const o = O[i], w = (t * o[3] * 0.6 + o[4]) % 3.4, a = k.tramo(t, desde - 1.2, desde - 1.2 + 1.6); return [0 + o[0] * (1 + w * 0.5), o[1] + w * 1.7, -0.3 + o[2] * (1 + w * 0.5), i / 130 < a ? o[5] * (1 - w / 3.4) : 0, t * 2 + o[4]]; }, { emite: "#402028" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); sube(t); yo.poner({ visible: false });
    ma.poner({ pos: [0, 0, 0], rumbo: 0.2, pose: { ...k.poseRespira(t), cab: [0, 0.05, 0.12] }, cara: t > f.t("busca") ? "sonrisa" : "triste", boca: k.bocaHabla(t, f.inicio, f.t("susurró") - 0.05) * 0.6 });
    k.camara(E, { pos: [-1.6 + 2.2 * u, 4.7, 7.2 - 2 * u], mira: [0, 4.3, 0], fov: 44 }, { t, mano: 0.2 });
  };
}
