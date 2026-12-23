import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde abajo: el hombre de negro, con lentes oscuros, entre la gente congelada.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26, semilla: 8 });
  P.gente.mover(16.08);
  const hn = k.personaje(E, m.ROPA.negro); m.lentesNegros(hn);
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  E.sombraEn([0, 0, 10], 20);
  return (t) => {
    b.poner({ brillo: 1 });
    hn.poner({ pos: [0, 0, -4], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [0.15, 0.1], bd: [0.15, 0.1], cab: [0, 0.1 + 0.05 * Math.sin(t), 0] }, cara: "normal" });
    yo.poner({ pos: [2.2, 0, 0.5], rumbo: Math.PI - 0.4, pose: { ...k.POSE_QUIETA, cab: [0, -0.25, 0] }, cara: "miedo" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-1.2 + 0.8 * u, 1.3, 3.5 - 2 * u], mira: [0, 4.6, -4], fov: 50 }, { t, mano: 0.25 });
  };
}
