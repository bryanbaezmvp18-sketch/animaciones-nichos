import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde abajo: él, solo en la plaza vacía, mira el cielo que se resquebraja (las grietas son 2D).
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ post: { vineta: 0.3 } });
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const yo = k.personaje(E, m.ROPA.prota);
  const R = v.frase(5).t("rompió");
  return (t) => {
    yo.poner({ pos: [0, 0, 0], rumbo: 0.2, pose: { ...k.POSE_QUIETA, bi: [0.3, 0.3], bd: [0.3, 0.3], cab: [0, -0.55, 0] }, cara: t > R ? "susto" : "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [1.8, 1.2, 5.5 + u], mira: [0, 9 + 4 * u, -4], fov: 62 }, { t, mano: 0.3, golpes: [R], fuerza: 0.5 });
  };
}
