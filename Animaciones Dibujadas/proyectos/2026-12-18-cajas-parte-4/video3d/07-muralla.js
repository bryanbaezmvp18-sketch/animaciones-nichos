import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde abajo, detrás del protagonista: el alcalde sube y aparece sobre la puerta de la muralla, con reflectores y guardias.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: m.CIELO_ROJO, niebla: [120, 800], post: { bloom: 0.7, vineta: 0.5 } });
  m.ciudad(E, { noche: true, gente: 0 });
  const yo = k.personaje(E, m.ROPA.prota), h = m.criatura(E);
  const llave = k.llave({ esc: 0.8, brillo: 0.8 }); yo.sostener(llave, 1, [0, -2.0, 0.4]);
  const al = k.personaje(E, m.ROPA.alcalde);
  const gx = [-12, -6, 6, 12], gs = gx.map(() => { const g = k.personaje(E, m.ROPA.guardia); g.sostener(m.lanza(), 1, [0, -1.9, 0.3]); return g; });
  const focos = [-1, 1].map((s) => k.foco(E, { pos: [s * 16, 37, 80], mira: [0, 0, 100], color: "#ff5a3a", fuerza: 0, angulo: 0.22, sombra: false }));
  E.sombraEn([0, 0, 92], 30);
  const A = v.frase(7).t("apareció"), Al = v.frase(7).t("alcalde");
  return (t) => {
    const sube = k.entra(k.tramo(t, Al - 0.1, A + 0.3));
    al.poner({ pos: [0, 30 + 4 * sube, 78.5], rumbo: 0, pose: k.mezPose(k.poseCruzado(), k.poseBrazosArriba(0.6, 0), k.tramo(t, A, A + 0.4)), cara: "malvado", parpadeo: k.parpadeo(t, 3) });
    gs.forEach((g, i) => { const u = k.entra(k.tramo(t, A + 0.1 * i, A + 0.4 + 0.1 * i)); const x = gx[i]; g.poner({ pos: [x, 30 + 4 * u, Math.sqrt(78 * 78 - x * x) + 0.5], rumbo: Math.atan2(-x, 22), pose: k.poseSostiene(0.5), cara: "enojado" }); });
    focos.forEach((f) => (f.intensity = 900 * k.tramo(t, A - 0.05, A + 0.05)));
    yo.poner({ pos: [0, 0, 100], rumbo: Math.PI, pose: k.poseSostiene(0.45), cara: t > A ? "susto" : "decidido", cab: [0, -0.35, 0] });
    h.poner({ pos: [9.5, 0, 104], rumbo: Math.PI - 0.15, cab: [0, -0.3], ojos: 1, brazos: [0.1, 0.1] });
    const u = k.tramo(t, desde - 0.3, hasta + 0.3);
    k.camara(E, { pos: [-3.2, 2.4 - 0.4 * u, 108 + 1.5 * u], mira: [0, 24 + 8 * u, 80], fov: 46 }, { t, golpes: [A], fuerza: 0.3, mano: 0.6 });
  };
}
