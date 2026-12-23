import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Amanecer en la plaza libre: el protagonista corre hacia su madre y la abraza; luego oye una voz y gira la cabeza.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "amanecer", niebla: [160, 1000], post: { bloom: 0.6, vineta: 0.45, calidez: 1 } });
  const C = m.ciudad(E, { noche: false, gente: 24, muros: false, animo: "anima", flores: 1, fuente: false, libre: 14 });
  const yo = k.personaje(E, m.ROPA.prota), madre = k.personaje(E, m.ROPA.madre);
  k.particulas(E, "brillos", { centro: [0, 5, -4], caja: [16, 8, 16], n: 90 });
  E.sombraEn([0, 0, -2], 18);
  const f = v.frase(16), Ab = f.t("abracé"), Vz = v.frase(17).t("voz");
  return (t) => {
    const llega = k.entra(k.tramo(t, desde - 0.2, Ab - 0.15)), abraza = k.entra(k.tramo(t, Ab - 0.25, Ab + 0.1));
    const gira = k.entra(k.tramo(t, Vz - 0.15, Vz + 0.35));
    yo.poner({ pos: [0, 0, 6 - 9.2 * llega], rumbo: Math.PI, pose: llega < 1 ? k.mezPose(k.poseCorre(t * 12), k.poseAbraza(1), abraza) : { ...k.poseAbraza(1 - 0.4 * gira), cab: [1.1 * gira, 0, 0], giro: 0.4 * gira }, cara: gira > 0.3 ? "sorpresa" : abraza > 0.5 ? "feliz" : "llora", parpadeo: k.parpadeo(t, 5) });
    madre.poner({ pos: [0, 0, -4.8], rumbo: 0, pose: k.mezPose(k.poseSaluda(t * 6, -1), k.poseAbraza(1), Math.max(abraza, k.tramo(t, Ab - 1, Ab - 0.3))), cara: gira > 0.3 ? "sorpresa" : "llora", parpadeo: k.parpadeo(t, 9) });
    const u = k.tramo(t, desde - 0.3, hasta + 0.3), a = 0.9 - 1.4 * k.muySuave(u);
    k.camara(E, { pos: [Math.sin(a) * 10, 5.2 - u, -3.8 + Math.cos(a) * 10], mira: [0, 4, -3.8], fov: 50 }, { t, mano: 0.5 });
  };
}
