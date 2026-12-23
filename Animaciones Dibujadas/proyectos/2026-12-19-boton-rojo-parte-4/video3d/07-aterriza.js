import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cae de golpe en una sala blanca infinita llena de puertas; se levanta y mira alrededor.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota);
  const A = v.frase(7).t("Aterricé"), cae = A + 0.15;
  return (t) => {
    const y = Math.max(0, 14 * (1 - (t - desde) / (cae - desde)));
    const sube = k.suave(k.tramo(t, cae + 0.3, cae + 1));
    yo.poner({ pos: [0, y, 4], rumbo: Math.PI + 0.6 * Math.sin(t * 1.2) * sube, pose: t < cae ? k.poseBrazosArriba(1, t * 5) : k.mezPose(k.poseRodillas(1), { ...k.POSE_QUIETA, cab: [0, -0.1, 0] }, sube), cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [3.5 + 2 * u, 5 + 2 * u, 14 + 3 * u], mira: [0, 3.2, -6], fov: 52 }, { t, mano: 0.25, golpes: [cae], fuerza: 0.5 });
  };
}
