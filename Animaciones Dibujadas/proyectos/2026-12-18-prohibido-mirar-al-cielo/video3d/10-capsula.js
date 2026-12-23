import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Dentro de una cápsula de vidrio con líquido azul y cables, el protagonista abre los ojos asustado entre burbujas.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "interior", fondo: "#06090f", niebla: [20, 120], post: { bloom: 0.9, umbral: 0.6, vineta: 0.6 } });
  E.hemi.intensity = 0.25; E.sol.intensity = 0.2;
  m.capsula(E, { pos: [0, 0, 0] });
  for (const [x, z] of [[-7, -4], [7, -4], [-14, -9], [14, -9], [0, -12]]) m.capsula(E, { pos: [x, 0, z] });
  const yo = k.personaje(E, m.ROPA.prota);
  k.particulas(E, "brillos", { centro: [0, 5, 0], caja: [3.4, 7, 3.4], n: 90, color: "#bff6ff" });
  k.luz(E, { pos: [2.5, 9, 3.5], color: "#9fefff", fuerza: 8, alcance: 14 });
  const D = v.frase(15).t("desperté");
  return (t) => {
    const abre = k.entra(k.tramo(t, D + 0.05, D + 0.3));
    yo.poner({ pos: [0, 1.0 + 0.15 * Math.sin(t * 1.5), 0], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [0.15, 0.25 + 0.15 * abre], bd: [0.15, 0.25 + 0.15 * abre], cab: [0.1 * Math.sin(t), 0.15 * (1 - abre), 0] }, cara: abre > 0.4 ? "sorpresa" : "dormido", parpadeo: abre > 0.4 ? 1 : 0 });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [0.8 - 0.6 * u, 5.9, 5.6 - 1.2 * u], mira: [0, 5.7, 0], fov: 44 }, { t, golpes: [D + 0.1], fuerza: 0.25, mano: 0.4 });
  };
}
