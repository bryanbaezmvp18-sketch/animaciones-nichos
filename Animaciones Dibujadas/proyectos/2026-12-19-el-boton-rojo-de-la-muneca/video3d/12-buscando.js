import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano del hombre de negro: «Llevamos treinta años buscándote».
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ post: { vineta: 0.35 } });
  const P = m.pueblo(E, { gente: 22, semilla: 8 });
  P.gente.mover(16.08);
  const hn = k.personaje(E, m.ROPA.negro); m.lentesNegros(hn);
  const f = v.frase(14);
  E.sombraEn([0, 0, 9], 20);
  return (t) => {
    hn.poner({ pos: [0, 0, -4], rumbo: 0, pose: { ...k.poseHabla(t, 0.4), cab: [0.06 * Math.sin(t * 1.5), 0.08, 0] }, cara: "normal", boca: k.bocaHabla(t, f.inicio, f.fin) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0.6, 4.7, 1.2 - 1.6 * u], mira: [0, 4.75, -4], fov: 42 }, { t, mano: 0.3 });
  };
}
