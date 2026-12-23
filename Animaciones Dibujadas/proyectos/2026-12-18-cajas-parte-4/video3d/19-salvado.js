import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano del protagonista, sorprendido y luego feliz; corre a abrazar a su hermano y la madre se une al abrazo.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "amanecer", sol: [0.5, 0.3, 0.8], niebla: [160, 1000], post: { bloom: 0.7, vineta: 0.45, calidez: 1 } });
  const C = m.ciudad(E, { noche: false, gente: 22, muros: false, animo: "anima", flores: 1, fuente: false, libre: 14 });
  const yo = k.personaje(E, m.ROPA.prota), madre = k.personaje(E, m.ROPA.madre), her = k.personaje(E, m.ROPA.hermano);
  k.particulas(E, "brillos", { centro: [0, 5, -1], caja: [10, 9, 10], n: 140 });
  E.sombraEn([0, 0, -1], 16);
  const f = v.frase(19), He = f.t("hermano"), Sa = f.t("salvado");
  return (t) => {
    const corre = k.entra(k.tramo(t, He + 0.3, Sa - 0.3)), abraza = k.entra(k.tramo(t, Sa - 0.4, Sa));
    const madreU = k.entra(k.tramo(t, Sa - 0.2, Sa + 0.6));
    yo.poner({ pos: [-0.9 + 0.9 * corre, 0, -4.4 + 3.6 * corre], rumbo: -0.1 + 0.1 * corre, pose: corre > 0 && corre < 1 ? k.mezPose(k.poseCorre(t * 12), k.poseAbraza(1), abraza) : corre >= 1 ? k.poseAbraza(1) : k.poseRespira(t), cara: t < He ? "sorpresa" : abraza > 0.3 ? "feliz" : "risa", parpadeo: k.parpadeo(t, 5) });
    her.poner({ pos: [0, 0, 4 - 3.2 * corre], rumbo: Math.PI, pose: k.mezPose(k.poseRespira(t), k.poseAbraza(1), abraza), cara: abraza > 0.3 ? "feliz" : "sonrisa" });
    madre.poner({ pos: [1.4 + 0.6 * madreU, 0, -5.6 + 5.6 * madreU], rumbo: 0.15 - 1.6 * madreU, pose: madreU > 0 ? k.mezPose(k.poseCorre(t * 10), k.poseAbraza(1), madreU) : k.poseRespira(t), cara: "feliz" });
    const u = k.tramo(t, desde - 0.3, hasta + 0.3), a = 0.25 + 0.9 * k.muySuave(u), r = 6.5 + 3.5 * k.muySuave(k.tramo(t, He, Sa + 0.4));
    const c = [0, 4.5, -3.5 + 3 * corre];
    k.camara(E, { pos: [c[0] + Math.sin(a) * r, 4.6, c[2] + Math.cos(a) * r - (1 - corre) * 0], mira: c, fov: 50 }, { t, mano: 0.4 });
  };
}
