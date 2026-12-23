import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Entre la luz aparece su madre.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const ma = k.personaje(E, m.ROPA.madre);
  k.haz(E, { color: "#fff0c0", radio: 5, alto: 90, opacidad: 0.17, centro: [0, 0, -10] }); k.luz(E, { pos: [0, 5, -11], color: "#fff2c0", fuerza: 130, alcance: 30 }); k.particulas(E, "brillos", { centro: [0, 4, -6], caja: [10, 9, 9], n: 110 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    ma.poner({ pos: [0, 0, -9 + 3.4 * q], rumbo: 0, pose: k.poseAnda(t * 6, 0.8), cara: "sonrisa" }); yo.poner({ pos: [2.8, 0, -1.5], rumbo: Math.PI + 0.15, pose: { ...k.POSE_QUIETA, bi: [0.3, 0.3], bd: [0.3, 0.3] } });
    k.camara(E, { pos: [-2.6 + 2.4 * u, 3 + 1.4 * u, 11 - 4.6 * u], mira: [0, 4.4, -7], fov: 50 }, { t, mano: 0.25 });
  };
}
