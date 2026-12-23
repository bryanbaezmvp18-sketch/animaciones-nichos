import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Entre la gente que cruza mirando al suelo, el protagonista levanta la cabeza y sonríe desafiante; la cámara gira.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "dia", niebla: [200, 1200], post: { bloom: 0.3, vineta: 0.45, calidez: 0.6 } });
  const B = m.barrio(E, { gente: 20, semilla: 5 });
  m.despejar(B, (x, z) => Math.abs(x) < 12 && Math.abs(z) < 24);
  const pts = [[-3.5, 6], [3, 7.5], [-1.5, 13], [2.5, 12.5], [-4, 10.5], [4.5, 10], [0.5, 15.5], [-2.5, 4]];
  const G = k.multitud(E, { puntos: pts, animo: "pasea", caras: ["normal", "triste"], semilla: 4 });
  G.gente.forEach((g, i) => { g.rumbo = i % 2 ? Math.PI / 2 : -Math.PI / 2; g.pose = (t, q) => ({ ...k.poseAnda(t * 7 + q.fase, 0.7), cab: [0, 0.6, 0] }); });
  const yo = k.personaje(E, m.ROPA.prota);
  const N = v.frase(4).t("nunca"), R = v.frase(4).t("reglas");
  E.sombraEn([0, 0, 10], 24);
  return (t) => {
    B.gente.mover(t); G.mover(t);
    const sube = k.entra(k.tramo(t, N - 0.3, N + 0.3));
    yo.poner({ pos: [0, 0, 9.5], rumbo: 0.15, pose: { ...k.mezPose(k.poseAnda(t * 7, 0.7), k.poseCruzado(), k.tramo(t, R - 0.4, R)), cab: [0.15 * sube, 0.6 - 0.85 * sube, 0] }, cara: t > R - 0.3 ? "sonrisa" : sube > 0.5 ? "decidido" : "normal", parpadeo: k.parpadeo(t, 4) });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3)), a = -0.9 + 1.3 * u;
    k.camara(E, { pos: [Math.sin(a) * 6.5, 4.2, 9.5 + Math.cos(a) * 6.5], mira: [0, 4.0, 9.5], fov: 48 }, { t, mano: 0.4 });
  };
}
