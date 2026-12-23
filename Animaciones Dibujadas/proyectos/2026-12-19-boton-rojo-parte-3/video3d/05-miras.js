import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Ella, dulce, da un paso hacia él: «Cariño, ¿por qué me miras así?». Él retrocede en la cama.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E); C.reloj(5);
  const ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota), f = v.frase(4);
  return (t) => {
    const p = k.suave(k.tramo(t, desde, hasta));
    ma.poner({ pos: [-4 + 2 * p, 0, -4 + 1 * p], rumbo: 0.9, pose: p < 1 ? k.mezPose(k.poseAnda(t * 6), k.poseHabla(t, 0.6), 0.5) : k.poseHabla(t, 0.6), cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin) });
    yo.poner({ pos: [5 + 0.6 * p, 1.8, -2.2 - 0.4 * p], rumbo: -1.2, pose: { ...k.poseSentado(), bi: [1.2, -0.2], bd: [1.2, -0.2] }, cara: "miedo" });
    k.camara(E, { pos: [1, 5.6, 9], mira: [1.5, 4.2, -3], fov: 50 }, { t, mano: 0.3 });
  };
}
