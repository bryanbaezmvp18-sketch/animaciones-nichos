import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El perro del vecino mueve la cola feliz… y de repente se vuelve cubitos. El vecino se queda con la correa.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const pe = m.perro(E, [0, 0, 0]), ve = k.personaje(E, { ...k.ROPAS.padre });
  const V = v.frase(3).t("volvió"), des = m.deshacer(E, pe, V, { n: 30, semilla: 9 });
  E.sombraEn([0, 0, 0], 16);
  return (t) => {
    pe.objeto.rotation.y = -0.5; pe.poner(t); des(t);
    ve.poner({ pos: [-3.4, 0, -2.2], rumbo: 0.6, pose: { ...k.POSE_QUIETA, bd: [0.7, 0.1] }, cara: t > V + 0.2 ? "susto" : "feliz", boca: t > V + 0.2 ? 0.8 : 0 });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [3.2 - u, 3.0, 7.5 - u], mira: [-0.8, 2.4, -0.5], fov: 46 }, { t, mano: 0.3, golpes: [V] });
  };
}
