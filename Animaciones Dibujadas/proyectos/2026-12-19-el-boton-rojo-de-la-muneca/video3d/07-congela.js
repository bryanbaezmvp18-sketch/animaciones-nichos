import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La plaza se congela en «congeló» (gente a medio paso, pájaros en el aire); en «Podía», él salta feliz.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 40, semilla: 8, libre: 13 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  const pj = [[-6, 9, -2], [-3, 10.5, -4], [5, 9.5, -1], [8, 11, -5], [1, 12, -6]].map((p) => m.pajaro(E, p));
  const C = v.frase(7).t("congeló"), Po = v.frase(8).inicio;
  E.sombraEn([0, 0, 8], 30);
  return (t) => {
    const tt = Math.min(t, C);
    P.gente.mover(tt);
    pj.forEach((q, i) => { q.g.position.x += 0; q.aletea(tt * 14 + i); q.g.position.y = [9, 10.5, 9.5, 11, 12][i] + Math.sin(tt * 3 + i) * 0.4; });
    b.poner({ brillo: 1.2 });
    const sal = t > Po ? Math.abs(Math.sin((t - Po) * 5)) : 0;
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: t > Po ? { ...k.poseBrazosArriba(1, t * 8), salto: sal * 1.6 } : { ...k.POSE_QUIETA, cab: [Math.sin(t * 3) * 0.5, 0, 0] }, cara: t > Po ? "feliz" : t > C ? "sorpresa" : "normal", parpadeo: k.parpadeo(t, 5) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [2 - u, 7 - u, 12.5 - 2 * u], mira: [0, 3.6, -2], fov: 54 }, { t, golpes: [C], fuerza: 0.2, mano: 0.25 });
  };
}
