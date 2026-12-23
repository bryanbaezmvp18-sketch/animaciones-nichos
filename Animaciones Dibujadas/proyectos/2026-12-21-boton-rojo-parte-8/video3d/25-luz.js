import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Una columna de luz; siluetas salen caminando de ella.
export default function ({ desde, hasta }) {
  const E = m.escenaDia(), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 26); k.particulas(E, "confeti", { centro: [0, 9, 0], caja: [26, 18, 22], n: 220 });
  const r = k.azar(7), N = Array.from({ length: 7 }, (_, i) => ({ p: k.personaje(E, k.ropaAlAzar(r)), x: (i - 3) * 2.3, d: r() * 3 })); k.haz(E, { color: "#fff6d0", radio: 8, alto: 90, opacidad: 0.16, centro: [0, 0, -9] }); const L = k.luz(E, { pos: [0, 6, -10], color: "#fff2c0", fuerza: 160, alcance: 40 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.forEach((o, i) => o.p.poner({ pos: [o.x, 0, -12 - o.d + 5.5 * q], rumbo: 0, pose: k.poseAnda(t * 7 + i), cara: "sorpresa" })); yo.poner({ pos: [2.2, 0, 1.5], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [1.6, 0.3] } }); L.intensity = 160 - 50 * u;
    k.camara(E, { pos: [-3 + 3 * u, 2.4 + 2 * u, 13.5 - 3 * u], mira: [0, 4.6, -8], fov: 56 }, { t, mano: 0.3 });
  };
}
