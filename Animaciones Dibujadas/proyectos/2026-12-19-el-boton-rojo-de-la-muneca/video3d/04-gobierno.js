import * as k from "kit3d";
import * as m from "./mundo3d.js";
// Fondo de la plaza para el cartel del gobierno (el cartel es 2D, encima).
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ post: { vineta: 0.45 } });
  const P = m.pueblo(E, { gente: 20, semilla: 7 });
  E.sombraEn([0, 0, 0], 40);
  return (t) => {
    P.gente.mover(t);
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [12 - 4 * u, 9, 34 - 4 * u], mira: [0, 4, 0], fov: 52 }, { t, mano: 0.25 });
  };
}
