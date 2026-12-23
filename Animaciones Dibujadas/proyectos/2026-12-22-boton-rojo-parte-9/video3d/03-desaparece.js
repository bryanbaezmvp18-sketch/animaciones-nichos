import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su madre y la plaza se deshacen en cubos; él intenta agarrarla.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-22, 70, -190] }), P = m.pueblo(E, { gente: 8, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false; E.sombraEn([0, 0, 0], 24);
  const yo = k.personaje(E, m.ROPA.prota);
  const ma = k.personaje(E, m.ROPA.madre), D0 = desde + 0.35, de = m.deshacer(E, ma, D0, { semilla: 3, n: 46 }), D = m.trozos(E, { en: D0, centro: [0, 5, -14], n: 260, colores: ["#7fae6a", "#c4bcb1", "#8fc3e8", "#f28db2", "#4cff9a"], fuerza: 12, tam: 1, dir: [0, 0.8, 0.5], caja: [16, 5, 6] }); k.luz(E, { pos: [0, 6, 6], color: "#c9b8ff", fuerza: 90, alcance: 20 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); ma.poner({ pos: [-1.6, 0, -2.6], rumbo: 0.5, pose: { ...k.POSE_QUIETA, bd: [1.5, 0.1], bi: [1.3, 0.3] }, cara: "susto" }); de(t); yo.poner({ pos: [1.4, 0, 0.8], rumbo: Math.PI + 0.75, pose: { ...k.POSE_QUIETA, bi: [1.6, 0.1], bd: [1.5, 0.3], tronco: 0.25, pi: [0.5, 0.1], pd: [-0.4, 0.1] }, cara: "grita", boca: 0.8 });
    k.camara(E, { pos: [5.5 - 8 * u, 3 + 3 * u, 11 + 1.5 * u], mira: [0, 4 + 0.6 * u, -2], fov: 56, giro: 0.12 - 0.3 * u }, { t, mano: 0.7, golpes: [D0], fuerza: 0.5 });
  };
}
