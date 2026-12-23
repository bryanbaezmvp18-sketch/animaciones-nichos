import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El puente se parte y el tramo del medio se hunde.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [160, 900] }), B = m.puenteRoto(E), yo = k.personaje(E, m.ROPA.prota), M = m.moto(E);
  const X = v.frase(8).t("partió"), D = m.trozos(E, { en: X, centro: [0, 0, 12], n: 120, colores: ["#8d8f96", "#d8483a", "#4a4c54"], fuerza: 10, tam: 1, dir: [0, 0.9, 0], caja: [6, 0.6, 11], piso: -99 }); k.rafaga(E, { en: X, centro: [0, 0, 12], n: 200, color: "#ffc46a", fuerza: 14 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    B.cae(t, X); D(t); const z = -46 + 27 * q; M.rueda(z); M.g.position.set(0, 0.05, z); yo.poner({ pos: [0, 1.15, z - 0.7], rumbo: 0, pose: m.poseMoto(t), cara: "miedo" }); E.sombraEn([0, 0, 0], 60);
    k.camara(E, { pos: [19 - 9 * u, 9 + 6 * u, 40 - 8 * u], mira: [0, 2, -8 + 8 * u], fov: 58, giro: -0.08 + 0.12 * u }, { t, mano: 0.5, golpes: [X, X + 0.3], fuerza: 1.2 });
  };
}
