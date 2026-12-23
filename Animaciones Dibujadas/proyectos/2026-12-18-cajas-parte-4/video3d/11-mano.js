import * as k from "kit3d";
import * as m from "./mundo3d.js";
// El protagonista de rodillas, llorando, sostiene la mano del hermano tendido.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [90, 700], post: { bloom: 0.6, vineta: 0.6, saturacion: 0.9 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const yo = k.personaje(E, m.ROPA.prota), h = m.criatura(E);
  k.particulas(E, "chispas", { centro: [0, 3, 100], caja: [20, 6, 14], n: 60, color: "#ff9a5a" });
  k.luz(E, { pos: [-1, 6, 106], color: "#ffb08a", fuerza: 30, alcance: 16 });
  E.sombraEn([0, 0, 100], 14);
  return (t) => {
    h.poner({ pos: [0, 0, 95], rumbo: Math.PI, tumbado: 1, brazos: [0.1, 0.1], abre: [1.3, 0.3], ojos: 0.45 + 0.1 * Math.sin(t * 2), boca: 0.15 });
    yo.poner({ pos: [-4.6, 0, 101.5], rumbo: Math.PI / 2 + 0.2, pose: { ...k.poseRodillas(1), bd: [0.9, -0.1], bi: [0.7, -0.3], cab: [0.25, 0.25, 0] }, cara: "llora", parpadeo: k.parpadeo(t, 4) });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [4.5 - 1.0 * u, 4.4 - 0.4 * u, 104 + 0.5 * u], mira: [-3.6, 3.4, 101.5], fov: 50 }, { t, mano: 0.6 });
  };
}
