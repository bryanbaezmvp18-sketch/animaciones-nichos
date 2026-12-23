import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él, con lágrimas, le pide despertar.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const yo = k.personaje(E, m.ROPA.prota);
  k.particulas(E, "brillos", { centro: [0, 6, -13], caja: [16, 12, 14], n: 120, color: "#ffb0a0" });
  k.luz(E, { pos: [3, 6, 5], color: "#ffdcc8", fuerza: 70, alcance: 15 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const f = v.frase(16); yo.poner({ pos: [0, 0, 0], rumbo: 0.12, pose: { ...k.POSE_QUIETA, bd: [0.9, -0.3], bi: [0.15, 0.1], cab: [0, 0.06, -0.06] }, cara: "llora", boca: k.bocaHabla(t, f.inicio, f.fin) });
    k.camara(E, { pos: [-2 + 2 * u, 4.6, 8.4 - 2.2 * u], mira: [0, 4.45, 0], fov: 44, giro: -0.04 + 0.04 * u }, { t, mano: 0.25 });
  };
}
