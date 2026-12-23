import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El hombre de negro sonríe: «Felicidades, terminaste el tutorial» (el mensaje de juego es 2D, encima).
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ post: { vineta: 0.3 } });
  const P = m.pueblo(E, { gente: 22, semilla: 8, libre: 40 });
  P.gente.mover(16.08);
  const hn = k.personaje(E, m.ROPA.negro); m.lentesNegros(hn);
  const So = v.frase(17).t("sonrió"), f = v.frase(18);
  E.sombraEn([0, 0, -4], 20);
  return (t) => {
    hn.poner({ pos: [0, 0, -4], rumbo: 0, pose: { ...k.poseHabla(t, 0.4), cab: [0.06 * Math.sin(t * 1.5), 0.08, 0] }, cara: t > So - 0.1 ? "sonrisa" : "normal", boca: k.bocaHabla(t, f.inicio, f.fin) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-0.6 + 1.2 * u, 4.4, 4.6 - 1.4 * u], mira: [0, 4.9, -4], fov: 46 }, { t, mano: 0.3 });
  };
}
