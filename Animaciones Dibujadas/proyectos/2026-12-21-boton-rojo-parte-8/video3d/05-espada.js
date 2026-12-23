import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De su mano brota una espada de luz.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  const Ap = v.frase(3).t("apareció"); k.particulas(E, "magia", { centro: [0.9, 4, 2], caja: [3, 3, 3], n: 160, colores: ["#7fc8ff", "#ffffff", "#3f9bff"] }); const L = k.luz(E, { pos: [1.5, 4.5, 3], color: "#5fb0ff", fuerza: 0, alcance: 12 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const c = k.suave(k.tramo(t, Ap, Ap + 0.55)); es(c); L.intensity = 60 * c;
    yo.poner({ pos: [0, 0, 0], rumbo: 0.25, pose: { ...k.POSE_QUIETA, bd: [1.35, -0.1], cab: [0.2, 0.1, 0] }, cara: "sorpresa" });
    k.camara(E, { pos: [5 - 6 * u, 3 + 1.6 * u, 8.6 - 0.8 * u], mira: [0.6, 4.7, 0.6], fov: 50, giro: -0.12 + 0.14 * u }, { t, mano: 0.3, golpes: [Ap + 0.1], fuerza: 0.35 });
  };
}
