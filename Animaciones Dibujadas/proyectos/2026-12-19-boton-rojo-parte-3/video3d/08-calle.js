import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Sale a la calle: un pueblo perfecto, soleado, la gente paseando; él camina mirando todo con sospecha.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26, semilla: 4, libre: 9 });
  const yo = k.personaje(E, m.ROPA.prota);
  return (t) => {
    P.gente.mover(t);
    const z = 4 - 2.2 * (t - desde);
    yo.poner({ pos: [0, 0, z], rumbo: Math.PI, pose: { ...k.poseAnda(t * 7), cab: [0.6 * Math.sin(t * 1.5), 0, 0] }, cara: "sospecha" });
    E.sombraEn([0, 0, z], 26);
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [5 - 3 * u, 9 - 3 * u, z + 11], mira: [0, 3.5, z - 3], fov: 52 }, { t, mano: 0.2 });
  };
}
