import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Vista aérea: el alcalde señala y los guardias saltan de la muralla y corren con sus lanzas.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [160, 900], post: { bloom: 0.7, vineta: 0.45 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const al = k.personaje(E, m.ROPA.alcalde), yo = k.personaje(E, m.ROPA.prota), h = m.criatura(E);
  const X = [-11, -8, -5, -2, 2, 5, 8, 11];
  const gs = X.map(() => { const g = k.personaje(E, m.ROPA.guardia); g.sostener(m.lanza(), 1, [0, -1.9, 0.3]); return g; });
  const f = v.frase(9), O = f.t("ordenó"), G = f.t("guardias"), At = f.t("atacar");
  E.sombraEn([0, 0, 90], 30);
  return (t) => {
    al.poner({ pos: [0, 34, 78.5], rumbo: 0, pose: k.poseSenala(1, k.entra(k.tramo(t, O - 0.2, O + 0.2))), cara: "grita" });
    gs.forEach((g, i) => {
      const x = X[i], z0 = Math.sqrt(78 * 78 - x * x) + 0.5, t0 = G - 0.2 + (i % 4) * 0.07;
      const u = k.tramo(t, t0, t0 + 0.7), corre = Math.max(0, t - (t0 + 0.7));
      const y = u < 1 ? 34 * (1 - u) + 5 * Math.sin(Math.PI * u) : 0, z = z0 + 7 * u + corre * 7;
      g.poner({ pos: [x, y, Math.min(z, 92)], rumbo: 0, pose: u < 1 ? k.poseBrazosArriba(0.5, 0) : k.mezPose(k.poseCorre(t * 12 + i), k.poseSostiene(0.6), k.tramo(t, At, At + 0.2) * 0.5), cara: "enojado" });
    });
    yo.poner({ pos: [0, 0, 100], rumbo: Math.PI, pose: k.poseSostiene(0.3), cara: "susto", cab: [0, -0.2, 0] });
    h.poner({ pos: [9.5, 0, 104], rumbo: Math.PI - 0.15, brazos: [0.3, 0.3], abre: [0.4, 0.4], ojos: 1.2, boca: 0.4 * k.tramo(t, At, At + 0.3) });
    const u = k.tramo(t, desde - 0.3, hasta + 0.3);
    k.camara(E, { pos: [7 - 2 * u, 3.5, 116 - 3 * u], mira: [0, 18 - 6 * u, 84], fov: 60 }, { t, mano: 0.5 });
  };
}
