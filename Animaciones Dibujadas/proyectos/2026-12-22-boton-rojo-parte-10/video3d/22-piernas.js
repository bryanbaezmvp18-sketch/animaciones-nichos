import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Pasan entre las piernas del monstruo rodeados de explosiones.
export default function ({ desde, hasta }) {
  const E = m.nocheF({ n1: 330 }), B = m.barrio(E, { n: 3, z0: 6 }), M = m.monstruo(E, 0.8); B.luces(() => 0.6);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const X = (en, x, z) => m.trozos(E, { en: desde + en, centro: [x, 1, z], n: 60, colores: ["#ff8a4a", "#ffd27a", "#3b3550", "#6b6385"], fuerza: 13, tam: 0.8, dir: [0, 1, 0.4], caja: [2, 0.4, 2], emite: "#401505" });
  const L = [[0.1, -7, -30], [0.45, 6, -38], [0.8, -5, -46], [1.15, 5, -54]], D = L.map((a) => X(...a)); L.forEach(([e, x, z]) => k.rafaga(E, { en: desde + e, centro: [x, 2, z], n: 170, color: "#ffb45a", fuerza: 20 })); const lz = k.luz(E, { pos: [0, 5, -20], color: "#ffc8a8", fuerza: 55, alcance: 24 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D.forEach((d) => d(t)); const z = -18 - 19 * q; lz.position.z = z + 5; M.poner({ pos: [0, 0, -42], paso: 0.6 + q * 1.8, bd: [0.7 + 0.5 * l, 0.4], bi: [0.6, 0.4], cab: [0, 0.6, 0], boca: 1, inclina: 0.3 }); E.sombraEn([0, 0, z], 34); yo.poner({ pos: [-1.2, 0, z], rumbo: Math.PI, pose: { ...k.poseCorre(t * 15, 1.3), tronco: 0.25 } }); lu.poner({ pos: [1.6, 0, z + 1], rumbo: Math.PI, pose: { ...k.poseCorre(t * 18, 1.3), tronco: 0.2 } });
    k.camara(E, { pos: [-3 + 5 * u, 2 + 3 * u, z + 13], mira: [0, 6 - 1.5 * u, z - 12], fov: 68, giro: -0.2 + 0.36 * u }, { t, mano: 1.4, golpes: [desde + 0.1, desde + 0.45, desde + 0.8, desde + 1.15], fuerza: 1.1 });
  };
}
