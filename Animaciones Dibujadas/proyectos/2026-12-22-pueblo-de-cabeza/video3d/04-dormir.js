import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Duermen colgados del techo, como murciélagos.
export default function ({ desde, hasta }) {
  const E = m.dia({ cielo: { ...k.CIELOS.interior, colorSol: "#a8b8ff", cieloLuz: "#a8b4ff", sueloLuz: "#5a5a9a", fuerzaSol: 1.2, ambiente: 1.5 } }); E.pon(k.cuarto({ ancho: 22, fondo: 14, alto: 15, pared: "#6a78c0", piso: "madera", noche: true })); E.pon(k.bloque(18, 0.4, 0.4, k.mat("#8a5a3c"), 0, 11.4, 0)); for (const x of [-8, 8]) E.pon(k.bloque(0.3, 4, 0.3, k.mat("#8a5a3c"), x, 13.2, 0));
  const N = [m.vecino(E, 0), k.personaje(E, m.ROPA.prota), m.vecino(E, 1)]; const cob = N.map((p, i) => { const b = k.bloque(2.5, 2.2, 1.7, k.mat(["#e88aa8", "#5fa8e8", "#8ad0a0"][i], { rugoso: 1 }), 0, -0.5, 0, 0.3); p.cuerpo.add(b); b.position.y = 1.2; return b; });
  k.luz(E, { pos: [-4, 7, 7], color: "#ffd8a0", fuerza: 60, alcance: 18 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.forEach((p, i) => m.gira(p, { pos: [i * 4.6 - 4.6 + 0.3 * Math.sin(t * 2 + i), 5.6, 0], rumbo: 0, ang: PI + 0.09 * Math.sin(t * 2 + i), pose: { ...k.poseCruzado(), cab: [0, 0.1, 0] }, cara: "dormido", parpadeo: 0 }));
    k.camara(E, { pos: [4 - 5 * u, 5 + 1.2 * u, 16.5 - 2 * u], mira: [0, 7.4, 0], fov: 54, giro: 0.12 - 0.12 * u }, { t, mano: 0.25 });
  };
}
