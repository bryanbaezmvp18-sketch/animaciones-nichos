import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Hook: la cámara baja desde el cielo sobre el barrio; toda la gente camina mirando al suelo; termina frente al protagonista.
export default function ({ hasta }) {
  const E = k.escena({ cielo: "dia", niebla: [260, 1400], post: { bloom: 0.35, vineta: 0.4, calidez: 0.6 } });
  const B = m.barrio(E, { gente: 34 });
  m.despejar(B, (x, z) => x > 2 && x < 10 && z > 12 && z < 42);
  const yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 20], 60);
  const C = v.frase(1).t("cielo"), Ci = v.frase(2).t("ciegos");
  const zYo = (t) => 36 - 1.3 * t;
  const cam = k.ruta([[0, { pos: [46, 175, 150], mira: [0, 0, 20], fov: 56 }], [2.4, { pos: [26, 40, 66], mira: [4, 2, 28], fov: 54 }], [4.3, { pos: [9.4, 4.3, 21.5], mira: [5.4, 3.6, 30], fov: 50 }]]);
  return (t) => {
    B.gente.mover(t);
    yo.poner({ pos: [5.4, 0, zYo(t)], rumbo: Math.PI, pose: { ...k.poseAnda(t * 7, 0.7), cab: [0, 0.6 - 0.2 * k.tramo(t, Ci - 0.2, Ci + 0.4), 0] }, cara: "normal", parpadeo: k.parpadeo(t, 3) });
    k.camara(E, cam(t), { t, mano: 0.3 });
    void C;
  };
}
