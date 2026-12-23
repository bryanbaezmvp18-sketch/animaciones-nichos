import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él grita que no; la cámara gira y se le acerca.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const f = v.frase(12);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); yo.poner({ pos: [0, 0, 0], rumbo: -0.15, pose: { ...k.poseHabla(t, 1.4), tronco: 0.15 }, cara: t < f.t("le") ? "grita" : "llora", boca: k.bocaHabla(t, f.inicio, f.t("le") - 0.05) });
    const a = -0.8 + 1.0 * u; k.camara(E, { pos: [Math.sin(a) * (9 - 3.4 * u), 4.2, Math.cos(a) * (9 - 3.4 * u)], mira: [0, 4.15, 0], fov: 48, giro: 0.1 - 0.12 * u }, { t, mano: 0.6 });
  };
}
