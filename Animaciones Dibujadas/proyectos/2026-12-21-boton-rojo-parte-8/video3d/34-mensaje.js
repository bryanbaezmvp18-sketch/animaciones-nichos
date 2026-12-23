import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El mensaje gigante flota en el cielo: JUGADOR 2 CONECTADO.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.6, luna: 1.4, n0: 80, n1: 400 }), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota), ma = k.personaje(E, m.ROPA.madre); const Lv = k.luz(E, { pos: [0, 12, 4], color: "#4cff9a", fuerza: 0, alcance: 40 });
  const l1 = k.letrero({ texto: "JUGADOR 2", fondo: "#06140d", tinta: "#4cff9a", ancho: 21, alto: 6, brillo: 2, pos: [0, 21, -26] }), l2 = k.letrero({ texto: "CONECTANDO...", fondo: "#06140d", tinta: "#ffffff", ancho: 17, alto: 3.4, brillo: 1.4, pos: [0, 15.5, -26] }); E.pon(l1); E.pon(l2);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const p = Math.sin(t * 47) > -0.75; l1.visible = q > 0.06 && p; l2.visible = q > 0.4 && Math.sin(t * 31) > -0.85; Lv.intensity = 300;
    yo.poner({ pos: [1.5, 0, 2], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, cab: [0, -0.45, 0] } }); ma.poner({ pos: [-1.5, 0, 2], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bd: [0.4, 0.4], cab: [0, -0.45, 0] } });
    k.camara(E, { pos: [2.5 - 2.5 * u, 1.8 + 1.2 * u, 15 - 3 * u], mira: [0, 13, -16], fov: 60, giro: 0.08 - 0.08 * u }, { t, mano: 0.4, golpes: [desde + 0.06], fuerza: 0.6 });
  };
}
