// Plano general del pueblo de día: la cámara baja desde el cielo hasta la plaza mientras el protagonista camina.
import * as k from "kit3d";
import { v } from "voz3d";
export default function () {
  const E = k.escena({ cielo: "dia", niebla: [160, 700] });
  const M = k.pueblo(E, { semilla: 3, gente: 18 });
  const yo = k.personaje(E, k.ROPAS.protagonista);
  const fin = v.t("acababa");
  const cam = k.ruta([[0, { pos: [60, 55, 80], mira: [0, 2, 0] }], [fin, { pos: [10, 7, 24], mira: [0, 3, 6] }]]);
  return (t) => {
    const z = 16 - t * 1.6;
    yo.poner({ pos: [2, 0, z], rumbo: Math.PI, pose: k.poseAnda(t * 9), cara: "feliz", parpadeo: k.parpadeo(t, 3) });
    k.camara(E, cam(t), { t, mano: 0.5 });
  };
}
