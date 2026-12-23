import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Tres presentaciones rápidas: astronauta, chef y bebé.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [30, 200], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  const S = m.salaPuertas(E, { filas: 16, cols: 18 });
  E.sombraEn([0, 0, 0], 26);
  const f = v.frase(6), as = k.personaje(E, m.ROPA.astronauta), ch = k.personaje(E, m.ROPA.chef), be = k.personaje(E, m.ROPA.bebe); m.casco(as);
  const C = f.t("otro") - 0.05, B = f.t("todavía") - 0.35;
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    as.poner({ pos: [-14, 0.5 + 0.35 * Math.sin(t * 3), 0], rumbo: 0.15, pose: k.poseSaluda(t * 8), cara: "feliz" });
    ch.poner({ pos: [0, 0, 0], rumbo: -0.15, pose: { ...k.poseCruzado(), cab: [0.1 * Math.sin(t * 4), 0, 0] }, cara: "sonrisa" });
    be.poner({ pos: [14, 0, 0], esc: 0.45, rumbo: 0.1, pose: k.poseBaila(t), cara: "llora", boca: 0.7 });
    const n = t < C ? 0 : t < B ? 1 : 2, x = [-14, 0, 14][n], q = t - [desde, C, B][n];
    k.camara(E, n === 2 ? { pos: [x + 0.4, 2.2, 5.2 - 0.6 * q], mira: [x, 1.7, 0], fov: 46 } : { pos: [x + 0.6, 4.4, 9 - 1.2 * q], mira: [x, 3.6, 0], fov: 48 }, { t, mano: 0.2, golpes: [C, B], fuerza: 0.25 });
  };
}
