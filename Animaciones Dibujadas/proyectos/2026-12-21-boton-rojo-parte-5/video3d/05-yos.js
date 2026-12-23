import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De cada puerta sale otro él, cada uno con otra vida.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [30, 200], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  const S = m.salaPuertas(E, { filas: 16, cols: 18 });
  E.sombraEn([0, 0, 0], 26);
  const ys = m.otrosYo(E, 14), fila = S.puertas.filter((p) => p.num <= 14); S.puertas.forEach((p) => p.abrir(1));
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    ys.forEach((y, i) => { const p = fila[i].pos, s = k.tramo(t, desde + (i % 5) * 0.08, hasta + 0.4); y.poner({ pos: [p[0], 0, p[2] - 0.6 + 5.2 * s], rumbo: 0, pose: k.poseAnda(t * 9 + i), cara: i % 3 ? "sorpresa" : "feliz" }); });
    k.camara(E, { pos: [2 - 4 * u, 6.5, 12 - 2 * u], mira: [0, 3.4, -5], fov: 58 }, { t, mano: 0.25 });
  };
}
