import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde abajo: él mira al cielo y una bandada de pájaros vuela en círculo, siempre igual.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26, semilla: 4, libre: 9 });
  const yo = k.personaje(E, m.ROPA.prota), pj = m.pajarosCirculo(E, { centro: [0, 13, -3], radio: 4.2 });
  return (t) => {
    P.gente.mover(t); pj(t);
    yo.poner({ pos: [0, 0, 0], rumbo: 0.3, pose: { ...k.POSE_QUIETA, cab: [0.4 * Math.sin(t * 1.3), -0.6, 0] }, cara: "sospecha" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [2.5 - 1.5 * u, 1.4, 5.5], mira: [0, 14, -3], fov: 62 }, { t, mano: 0.2 });
  };
}
