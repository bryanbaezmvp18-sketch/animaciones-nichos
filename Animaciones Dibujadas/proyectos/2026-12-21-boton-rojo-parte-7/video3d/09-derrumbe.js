import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Un edificio entero se viene encima de la cámara.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  const e = C.ed.find((q) => q.s < 0 && q.z < -10), D = m.trozos(E, { en: desde + 0.1, centro: [e.x + 4, e.alto * 0.7, e.z], n: 150, colores: [e.color, "#d9d4cc", "#8f949c"], fuerza: 9, tam: 1.5, caja: [5, e.alto * 0.3, 5], dir: [1, 0, 0.4] }); k.particulas(E, "humo", { centro: [e.x, 3, e.z], caja: [18, 6, 16], n: 80, tam: 6, color: "#cbb7a8" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); D(t); e.g.rotation.z = -1.15 * k.entra(k.tramo(t, desde - 0.1, hasta + 0.25));
    yo.poner({ pos: [1, 0, e.z + 13], rumbo: Math.PI + 0.3, pose: { ...k.poseManosCabeza(1), tronco: -0.15 }, cara: "miedo" });
    k.camara(E, { pos: [4.5 - 2 * u, 1.3, e.z + 23 - 3 * u], mira: [-6 + 5 * u, 15 - 5 * u, e.z], fov: 64, giro: 0.12 }, { t, mano: 0.8, golpes: [desde + 0.3, desde + 0.75], fuerza: 0.6 });
  };
}
