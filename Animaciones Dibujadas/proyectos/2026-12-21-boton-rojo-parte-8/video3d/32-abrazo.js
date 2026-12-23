import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Corre, salta a sus brazos y la cámara gira alrededor.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const ma = k.personaje(E, m.ROPA.madre);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const s = k.suave(k.tramo(t, desde - 0.1, desde + 0.42)); ma.poner({ pos: [-1.05, 0, 0], rumbo: Math.PI / 2 - 0.3, pose: k.poseAbraza(1), cara: "feliz" });
    yo.poner({ pos: [1.05 + 7 * (1 - s), 0.9 * Math.sin(s * Math.PI), 0], rumbo: -Math.PI / 2 + 0.4 * s, pose: s < 0.9 ? { ...k.poseCorre(t * 14, 1.2), bi: [1.4, 0.4], bd: [1.4, 0.4] } : k.poseAbraza(1), cara: s < 0.9 ? "llora" : "feliz" });
    const a = 0.8 - 1.5 * u; k.camara(E, { pos: [Math.sin(a) * 9.5, 3.8 + 0.8 * u, Math.cos(a) * 9.5], mira: [0.2, 4, 0], fov: 50 }, { t, mano: 0.3, golpes: [desde + 0.42], fuerza: 0.2 });
  };
}
