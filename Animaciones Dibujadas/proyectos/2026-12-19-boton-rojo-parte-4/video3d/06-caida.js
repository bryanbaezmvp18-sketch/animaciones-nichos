import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cae por un vacío azul oscuro lleno de estrellas y cubitos de código que suben; gira lento en el aire.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.noche, ambiente: 1.7, fuerzaSol: 2.2, colorSol: "#dceeff", cieloLuz: "#9fc4ff", exposicion: 1.3 }, niebla: [60, 400], post: { bloom: 0.6, vineta: 0.35, saturacion: 1.2 } });
  const yo = k.personaje(E, m.ROPA.prota), cub = m.vacio(E);
  return (t) => {
    const y = 300 - 18 * (t - desde);
    cub(t, y);
    yo.poner({ pos: [0, y, 0], rumbo: t * 0.9, pose: k.poseBrazosArriba(0.8, t * 4), cara: "miedo" });
    yo.objeto.rotation.x = 0.4 * Math.sin(t * 1.3);
    k.camara(E, { pos: [8 * Math.cos(t * 0.4), y + 3.5, 8 * Math.sin(t * 0.4)], mira: [0, y + 3, 0], fov: 58 }, { t, mano: 0.4 });
  };
}
