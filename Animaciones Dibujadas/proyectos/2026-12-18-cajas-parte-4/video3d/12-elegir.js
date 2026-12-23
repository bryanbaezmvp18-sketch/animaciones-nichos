import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano del hermano tendido, mirando hacia arriba, hablando; sus ojos brillan en «elegir» y se apagan.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [90, 700], post: { bloom: 0.7, vineta: 0.6, saturacion: 0.9 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const yo = k.personaje(E, m.ROPA.prota), h = m.criatura(E);
  k.particulas(E, "chispas", { centro: [0, 3, 102], caja: [12, 5, 10], n: 50, color: "#ff9a5a" });
  E.sombraEn([0, 0, 102], 12);
  const f = v.frase(12), El = f.t("elegir");
  return (t) => {
    const ojos = 0.5 + 1.2 * k.pulso(t, El - 0.2, 0.9);
    h.poner({ pos: [0, 0, 95], rumbo: Math.PI, tumbado: 1, abre: [1.3, 0.3], brazos: [0.1, 0.1], ojos, boca: k.bocaHabla(t, desde + 0.05, f.fin - 0.05, 11) * 0.7, cab: [0.15 * Math.sin(t * 0.7), 0] });
    yo.poner({ pos: [-4.6, 0, 101.5], rumbo: Math.PI / 2 + 0.2, pose: { ...k.poseRodillas(1), bd: [0.9, -0.1], bi: [0.7, -0.3], cab: [0.25, 0.25, 0] }, cara: "llora" });
    const u = k.tramo(t, desde - 0.3, hasta + 0.3), a = -0.6 + 1.0 * u;
    k.camara(E, { pos: [Math.sin(a) * 5.5, 8.5 - u, 103.4 + Math.cos(a) * 5.5], mira: [0, 1.6, 103.2], fov: 48 }, { t, mano: 0.4 });
  };
}
