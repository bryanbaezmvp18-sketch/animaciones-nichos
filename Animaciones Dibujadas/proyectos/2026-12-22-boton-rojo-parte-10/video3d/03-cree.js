import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El padre habla, con el visor apagado en la mano.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  k.luz(E, { pos: [3, 6, 5], color: "#ffd8b8", fuerza: 70, alcance: 16 });
  k.luz(E, { pos: [-5, 5, -3], color: "#4cff9a", fuerza: 60, alcance: 14 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const f = v.frase(2); J.capa(t, 1.4); j.poner({ pos: [0, 0, 0], rumbo: 0.15, pose: { ...k.poseHabla(t, 0.7), cab: [0.05, 0.05, 0.06] }, cara: "triste", boca: k.bocaHabla(t, f.inicio, f.t("hijo") + 0.3) });
    k.camara(E, { pos: [-2.8 + 2.6 * u, 4.4, 9.4 - 2.4 * u], mira: [0, 4.5, 0], fov: 46, giro: -0.06 + 0.06 * u }, { t, mano: 0.35 });
  };
}
