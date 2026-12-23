import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara pasa de lado frente a las puertas: NIVEL 1, NIVEL 2, NIVEL 3…
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota);
  const f = v.frase(8);
  return (t) => {
    const u = k.suave(k.tramo(t, f.t("Nivel") - 0.4, f.fin));
    const x = -21 + 14 * u;
    yo.poner({ visible: false, pos: [x + 1.5, 0, 0.5], rumbo: Math.PI - 0.5, pose: k.poseAnda(t * 6), cara: "sorpresa" });
    k.camara(E, { pos: [x + 1, 5.2, 6], mira: [x, 4.4, -6], fov: 50 }, { t, mano: 0.2 });
  };
}
