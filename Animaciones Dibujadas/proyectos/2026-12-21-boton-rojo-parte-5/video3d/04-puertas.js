import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Todas las puertas se abren a la vez y sale luz.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [30, 200], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  const S = m.salaPuertas(E, { filas: 16, cols: 18 });
  E.sombraEn([0, 0, 0], 26);
  const A = v.frase(4).t("abrieron");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    for (const p of S.puertas) p.abrir(k.suave(k.tramo(t, A - 0.1, A + 0.5)));
    k.camara(E, { pos: [-3 + 5 * u, 6 + 4 * u, 9 + 3 * u], mira: [0, 3, -9], fov: 56 }, { t, mano: 0.2, golpes: [A] });
  };
}
