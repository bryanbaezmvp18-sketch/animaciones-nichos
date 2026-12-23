import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De golpe se hace de noche: los dos levantan la vista y la cámara sube al cielo.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.6, luna: 1.4, n0: 80, n1: 400 }), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota), ma = k.personaje(E, m.ROPA.madre); const Lv = k.luz(E, { pos: [0, 12, 4], color: "#4cff9a", fuerza: 0, alcance: 40 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const A = v.frase(18).t("apareció"); Lv.intensity = 260 * k.tramo(t, A, A + 0.5) * (0.8 + 0.2 * Math.sin(t * 40));
    yo.poner({ pos: [1.4, 0, 0], rumbo: 0.1, pose: { ...k.POSE_QUIETA, cab: [0, -0.5 * k.suave(k.tramo(t, desde + 0.2, desde + 0.7)), 0] }, cara: "sorpresa" }); ma.poner({ pos: [-1.4, 0, 0], rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [0.4, 0.4], cab: [0, -0.5 * k.suave(k.tramo(t, desde + 0.3, desde + 0.8)), 0] }, cara: "miedo" });
    k.camara(E, { pos: [-4 + 4 * u, 5.4 - 3.4 * u, 10.5 - 1.5 * u], mira: [0, 4 + 1.6 * u, 0], fov: 52, giro: 0.1 - 0.1 * u }, { t, mano: 0.4 });
  };
}
