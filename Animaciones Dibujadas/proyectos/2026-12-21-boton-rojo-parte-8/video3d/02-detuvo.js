import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La onda azul barre todo y la horda se queda quieta a media carrera.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const Ho = m.horda(E, { n: 9, lejos: 200, ancho: 30, fondo: 60 }), An = [0, 0.2].map(() => m.anillo(E)), D = v.frase(1).t("detuvo"), L = k.luz(E, { pos: [0, 4, 0], color: "#4fa8ff", fuerza: 0, alcance: 30 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const fr = Math.min(t, D), av = fr - desde, tt = desde + av - av * av / (2 * (D - desde)); Ho(tt, -26 + 16 * (tt - desde)); L.intensity = 200 * Math.max(0, 1 - q);
    yo.poner({ pos: [0, 0, 2], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [1.5, 0.2], bd: [0.2, 0.4], pi: [0.2, 0.15], pd: [-0.2, 0.15] } });
    An.forEach((a, i) => { const w = k.tramo(t, desde + 0.05 + i * 0.2, desde + 1.1 + i * 0.2); a([0, 1.2, 2], 1 + 44 * w, w > 0 ? 1 - w : 0); });
    k.camara(E, { pos: [4 - 7 * u, 2.4 + 4.5 * u, 11 + 1.5 * u], mira: [0, 3.6, -8], fov: 56, giro: 0.1 - 0.16 * u }, { t, mano: t < D ? 0.6 : 0.1, golpes: [desde + 0.08], fuerza: 0.7 });
  };
}
