import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Cenan de cabeza: la sopa cae hacia arriba.
export default function ({ desde, hasta }) {
  const E = m.dia({ cielo: { ...k.CIELOS.interior, fuerzaSol: 1.9, ambiente: 1.7 } }); E.pon(k.cuarto({ ancho: 22, fondo: 14, alto: 13, pared: "#ffe3b8", piso: "madera" }));
  const pa = m.vecino(E, 1), ma = k.personaje(E, m.ROPA.madre), yo = k.personaje(E, m.ROPA.prota); E.pon(k.bloque(12.5, 0.35, 2.4, k.mat("#ffffff", { mapa: k.texMadera([2, 1], "#a66f43") }), 0, 0.55, 3.2)); for (const x of [-4, 0, 4]) { E.pon(k.cilindro(0.95, 0.6, 0.5, k.mat("#ffffff"), x, 1.0, 3.2, 20)); E.pon(k.cilindro(0.8, 0.8, 0.08, k.mat("#ff7a2a", { emite: 0.3, colorEmite: "#ff7a2a" }), x, 1.24, 3.2, 20)); }
  const r = k.azar(4), G = Array.from({ length: 70 }, () => [r(), r() - 0.5, r() - 0.5, 0.14 + r() * 0.24]), cu = m.cubos(E, 70, ["#ff7a2a", "#ffa04a", "#ffd27a"], (i, t) => { const w = (G[i][0] + (t - desde) * 0.75) % 1; return [[-4, 0, 4][i % 3] + G[i][1] * (0.7 + w), 1.3 + 9 * w * w + w, 3.2 + G[i][2] * 0.8, G[i][3], t * 3 + i]; });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    cu(t); [pa, yo, ma].forEach((p, i) => m.gira(p, { pos: [i * 4 - 4, 0, 0], rumbo: 0, ang: PI + 0.05 * Math.sin(t * 5 + i), pose: { ...m.poseManos(t * 3 + i, 0.3), pi: [0.5, 0.2], pd: [0.2 + 0.3 * Math.sin(t * 6 + i), 0.2] }, cara: i === 1 ? "risa" : "feliz", boca: 0.4 + 0.4 * Math.sin(t * 12 + i) }));
    k.camara(E, { pos: [-5 + 6 * u, 3 + 1.6 * u, 16.5 - 2.5 * u], mira: [0, 2.0, 0], fov: 54, giro: -0.12 + 0.16 * u }, { t, mano: 0.35 });
  };
}
