import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De lado, a toda velocidad: zigzag de luz entre los congelados.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  const st = m.estela(E, 9); m.congelados(E, [[-12, 1.5, -4, 1.5], [-3, 2.6, -4.5, 1.5], [6, 0.5, -4, 1.5], [15, 2, -4.5, 1.5], [-8, 0, 3.4, 1.5], [10, 1.2, 3.6, 1.5]]);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    es(1); const x = -20 + 48 * q, z = 1.6 * Math.sin(q * 14); st([x, 0, z], [1, 0, 0], 1.5); E.sombraEn([x, 0, 0], 24);
    yo.poner({ pos: [x, 0, z], rumbo: Math.PI / 2, pose: { ...k.poseCorre(t * 20, 1.4), bd: [0.2, 0.8], tronco: 0.35 }, cara: "enojado" });
    k.camara(E, { pos: [x + 4 - 5 * u, 3.2, 12], mira: [x + 1, 3.2, 0], fov: 58, giro: -0.1 }, { t, mano: 1.2 });
  };
}
