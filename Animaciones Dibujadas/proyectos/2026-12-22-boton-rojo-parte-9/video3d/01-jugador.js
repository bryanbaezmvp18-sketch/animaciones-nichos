import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El Jugador 2 avanza y levanta la mano: la cámara baja y lo rodea.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-22, 70, -190] }), P = m.pueblo(E, { gente: 8, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false; E.sombraEn([0, 0, 0], 24);
  const J = m.jugador2(E), j = J.P;
  k.luz(E, { pos: [3, 5, 6], color: "#8fffc4", fuerza: 60, alcance: 18 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t); j.poner({ pos: [0, 0, -3 + 2.2 * q], rumbo: 0.1, pose: { ...k.poseAnda(t * 7, 0.7), bd: [2.2 * k.suave(k.tramo(t, desde + 0.15, desde + 0.75)), 0.15] }, cara: "sonrisa" });
    k.camara(E, { pos: [4 - 4.4 * u, 1.6 + 1.6 * u, 9.5 - 1.6 * u], mira: [0, 4.2, -1], fov: 54, giro: 0.16 - 0.16 * u }, { t, mano: 0.5 });
  };
}
