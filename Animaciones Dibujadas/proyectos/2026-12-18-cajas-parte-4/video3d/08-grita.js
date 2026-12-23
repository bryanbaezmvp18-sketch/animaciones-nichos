import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano del alcalde gritando desde lo alto de la muralla; señala hacia abajo.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [140, 900], post: { bloom: 0.7, vineta: 0.55 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const al = k.personaje(E, m.ROPA.alcalde);
  const gs = [-5, 5].map((x) => { const g = k.personaje(E, m.ROPA.guardia); g.sostener(m.lanza(), 1, [0, -1.9, 0.3]); g.poner({ pos: [x, 34, Math.sqrt(78 * 78 - x * x) + 0.3], rumbo: 0, pose: k.poseSostiene(0.5), cara: "enojado" }); return g; });
  k.particulas(E, "chispas", { centro: [0, 40, 76], caja: [30, 6, 6], n: 80, color: "#ff8a3a" });
  E.sombraEn([0, 34, 80], 14);
  const f = v.frase(8), S = f.t("sistema"), P = f.t("perderás");
  return (t) => {
    const se = k.entra(k.tramo(t, S - 0.25, S + 0.1));
    al.poner({ pos: [0, 34, 78.5], rumbo: 0, pose: k.mezPose(k.poseHabla(t, 1.3), k.poseSenala(1), se), cara: t > P ? "grita" : "enojado", boca: k.bocaHabla(t, desde, hasta - 0.1, 16), parpadeo: k.parpadeo(t, 9) });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [2.6 - 1.4 * u, 35.2 + 0.6 * u, 91 - 4 * u], mira: [0, 38.2, 78.5], fov: 44 }, { t, golpes: [P], fuerza: 0.35, mano: 0.8 });
  };
}
