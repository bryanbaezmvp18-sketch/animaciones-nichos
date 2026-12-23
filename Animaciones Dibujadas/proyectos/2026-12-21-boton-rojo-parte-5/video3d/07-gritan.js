import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Todos gritan y saltan a la vez.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [30, 200], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  const S = m.salaPuertas(E, { filas: 16, cols: 18 });
  E.sombraEn([0, 0, 0], 26);
  const ys = m.otrosYo(E, 15); S.puertas.forEach((p) => p.abrir(1));
  const lugar = (i) => [((i % 5) - 2) * 2.7 + (i % 2) * 0.4, -Math.floor(i / 5) * 3];
  const Y = v.frase(7).t("Yo");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const g = t > Y - 0.05;
    ys.forEach((y, i) => { const [x, z] = lugar(i); y.poner({ pos: [x, 0, z], rumbo: 0, pose: g ? k.poseBrazosArriba(1, t * 11 + i) : k.POSE_QUIETA, cara: g ? "grita" : "decidido", boca: g ? 0.9 : 0 }); });
    k.camara(E, { pos: [0, 5.4, 12.5 - 2 * u], mira: [0, 4, -2], fov: 54 }, { t, mano: 0.4, golpes: [Y], fuerza: 0.45 });
  };
}
