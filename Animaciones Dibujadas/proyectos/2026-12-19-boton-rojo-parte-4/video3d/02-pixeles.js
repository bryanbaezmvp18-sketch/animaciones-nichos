import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La gente de la plaza, quieta, se va deshaciendo en cubitos de colores, uno tras otro.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const T = m.turba(E, { n: 9, semilla: 17, filas: 2 });
  const D = v.frase(2).t("deshacerse");
  const des = T.gente.map((g, i) => m.deshacer(E, g.p, D - 0.4 + i * 0.13, { semilla: i + 3 }));
  E.sombraEn([0, 0, -2], 20);
  return (t) => {
    T.gente.forEach((g) => g.p.poner({ pos: [g.dx * 1.3, 0, -1 + g.dz * 1.2], rumbo: 0, pose: k.POSE_QUIETA, cara: "normal", ojosRojos: true }));
    des.forEach((d) => d(t));
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-4 + 6 * u, 5.5, 10 - 1.5 * u], mira: [0, 4, -3], fov: 50 }, { t, mano: 0.3 });
  };
}
