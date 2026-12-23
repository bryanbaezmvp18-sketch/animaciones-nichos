import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde abajo: el cielo se abre en una franja de luz (el mensaje gigante que no se alcanza a leer es 2D, encima).
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ niebla: [300, 2000], lejos: 4000 });
  const P = m.pueblo(E, { gente: 26, semilla: 8 });
  P.gente.mover(16.08);
  const hn = k.personaje(E, m.ROPA.negro); m.lentesNegros(hn);
  const yo = k.personaje(E, m.ROPA.prota);
  const abre = m.cieloAbierto(E, { centro: [0, 150, -120], ancho: 260, mira: [0, 2, 11] });
  const Ab = v.frase(19).t("abrió"), Ap = v.frase(19).t("apareció");
  E.sombraEn([0, 0, 12], 30);
  return (t) => {
    abre(k.entra(k.tramo(t, Ab - 0.1, Ap + 0.3)));
    const mira = k.suave(k.tramo(t, v.frase(19).t("cielo") - 0.3, v.frase(19).t("cielo") + 0.3));
    yo.poner({ pos: [-1.6, 0, 1], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, cab: [0, -0.7 * mira, 0] }, cara: "sorpresa" });
    hn.poner({ pos: [1.6, 0, 1], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, cab: [0, -0.6 * mira, 0] }, cara: "sonrisa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0, 3.4 + 1.5 * u, 10 + 3 * u], mira: [0, 9 + 30 * u, -13], fov: 60 }, { t, golpes: [Ab], fuerza: 0.2, mano: 0.3 });
  };
}
