import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Dos vecinos se abrazan de alegría.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const a1 = k.personaje(E, k.ROPAS.padre), a2 = k.personaje(E, m.ROPA.abuela ?? k.ROPAS.abuela);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    yo.poner({ visible: false }); const y = 0.25 * Math.abs(Math.sin(t * 9)); a1.poner({ pos: [-1.05, y, 0], rumbo: 1.1, pose: k.poseAbraza(1), cara: "feliz" }); a2.poner({ pos: [1.05, y, 0], rumbo: -1.1, pose: k.poseAbraza(1), cara: "risa" });
    const a = -0.6 + 0.9 * u; k.camara(E, { pos: [Math.sin(a) * 8.6, 4.4, Math.cos(a) * 8.6], mira: [0, 4, 0], fov: 50 }, { t, mano: 0.3 });
  };
}
