import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// «En este pueblo…»: la cámara baja volando sobre el pueblo de noche; en la plaza brilla el visor.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-22, 70, -190] }), P = m.pueblo(E, { gente: 8, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false; E.sombraEn([0, 0, 0], 24);
  const J = m.jugador2(E), j = J.P;
  k.luz(E, { pos: [3, 5, 6], color: "#8fffc4", fuerza: 60, alcance: 18 });
  return (t) => {
    const u = k.suave(k.tramo(t, desde, hasta + 0.1)); J.capa(t, 1.5); j.poner({ pos: [0, 0, -4], rumbo: 0.1, pose: k.POSE_QUIETA, cara: "sonrisa" });
    k.camara(E, { pos: [8 - 7 * u, 31 - 13 * u, 40 - 15 * u], mira: [0, 5 - u, -6], fov: 60, giro: -0.14 + 0.14 * u }, { t, mano: 0.3 });
  };
}
