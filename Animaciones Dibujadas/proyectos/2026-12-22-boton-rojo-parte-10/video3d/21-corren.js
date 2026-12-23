import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Corren hacia la cámara de la mano; detrás cae el pie del monstruo.
export default function ({ desde, hasta }) {
  const E = m.nocheF({ n1: 330 }), B = m.barrio(E, { n: 3, z0: 6 }), M = m.monstruo(E, 0.8); B.luces(() => 0.6);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const X = (en, x, z) => m.trozos(E, { en: desde + en, centro: [x, 1, z], n: 60, colores: ["#ff8a4a", "#ffd27a", "#3b3550", "#6b6385"], fuerza: 13, tam: 0.8, dir: [0, 1, 0.4], caja: [2, 0.4, 2], emite: "#401505" });
  const D = [X(0.2, -5, -8), X(0.65, 4, -4)], R = [[0.2, -5, -8], [0.65, 4, -4]].map(([e, x, z]) => k.rafaga(E, { en: desde + e, centro: [x, 1, z], n: 120, color: "#ffb45a", fuerza: 15 })); k.luz(E, { pos: [0, 6, 8], color: "#ffc8a8", fuerza: 120, alcance: 24 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D.forEach((d) => d(t)); const z = -8 + 11 * q; M.poner({ pos: [0, 0, -44 + 14 * q], paso: q * 5 + 1.2, bd: [0.9, 0.5], bi: [0.5, 0.5], cab: [0, 0.35, 0], boca: 1, inclina: 0.2 }); yo.poner({ pos: [-1.2, 0, z], rumbo: 0, pose: { ...k.poseCorre(t * 15, 1.3), bd: [-0.3, 0.7], tronco: 0.25 }, cara: "grita", boca: 0.7 }); lu.poner({ pos: [1.7, 0, z - 1.2], rumbo: 0, pose: { ...k.poseCorre(t * 18, 1.3), bi: [0.7, 0.7], tronco: 0.2 }, cara: "miedo" });
    k.camara(E, { pos: [2.6 - 4 * u, 1.5 + 0.6 * u, z + 12], mira: [0, 7.5, z - 6], fov: 64, giro: 0.14 - 0.24 * u }, { t, mano: 1.3, golpes: [desde + 0.2, desde + 0.65], fuerza: 1 });
  };
}
