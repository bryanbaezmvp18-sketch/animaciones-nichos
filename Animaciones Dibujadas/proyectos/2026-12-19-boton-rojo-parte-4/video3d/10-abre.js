import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Una puerta se abre sola y de adentro sale luz; él la mira desde lejos.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota), d = S.puertas.find((p) => p.pos[0] === 0 && p.pos[2] === -6);
  const Ab = v.frase(10).t("abrió");
  return (t) => {
    d.abrir(k.suave(k.tramo(t, Ab - 0.1, Ab + 0.7)));
    yo.poner({ pos: [1.2, 0, 3], rumbo: Math.PI + 0.2, pose: k.POSE_QUIETA, cara: t > Ab ? "susto" : "normal" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-4.5 + u, 4.8, 9 - 2 * u], mira: [0, 3, -6], fov: 48 }, { t, mano: 0.25 });
  };
}
