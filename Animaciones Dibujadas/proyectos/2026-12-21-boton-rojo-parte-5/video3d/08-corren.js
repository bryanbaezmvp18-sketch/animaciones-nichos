import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La estampida de otros yo corre hacia la cámara.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [30, 200], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  const S = m.salaPuertas(E, { filas: 16, cols: 18 });
  E.sombraEn([0, 0, 0], 26);
  const ys = m.otrosYo(E, 15); S.puertas.forEach((p) => p.abrir(1));
  const lugar = (i) => [((i % 5) - 2) * 2.7 + (i % 2) * 0.4, -Math.floor(i / 5) * 3];
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const z = -3 + 5 * (t - desde);
    ys.forEach((y, i) => { const [x, dz] = lugar(i); y.poner({ pos: [x, 0, z + dz], rumbo: 0, pose: k.poseCorre(t * 12 + i, 1.1), cara: "grita", boca: 0.6 }); });
    E.sombraEn([0, 0, z], 24);
    k.camara(E, { pos: [1.5 - 2 * u, 3, z + 10 - 1.5 * u], mira: [0, 3.6, z], fov: 54 }, { t, mano: 0.7 });
  };
}
