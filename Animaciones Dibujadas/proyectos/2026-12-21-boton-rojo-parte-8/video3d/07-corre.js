import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Corre hacia la cámara dejando una estela azul.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  const st = m.estela(E); m.congelados(E, [[-5, 1, -8, 3.1], [5, 2, -10, 3.1], [-4.5, 0, 2, 3.1], [5, 1.4, 5, 3.1]]);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    es(1); const z = -14 + 24 * q; st([0, 0, z], [0, 0, 1]); E.sombraEn([0, 0, z], 24);
    yo.poner({ pos: [0, 0, z], rumbo: 0, pose: { ...k.poseCorre(t * 17, 1.3), bd: [0.4, 0.7], tronco: 0.25 }, cara: "grita", boca: 0.6 });
    k.camara(E, { pos: [2.4 - 4 * u, 1.6 + 1.2 * u, z + 9 - 1.8 * u], mira: [0, 4, z], fov: 60, giro: 0.14 - 0.24 * u }, { t, mano: 1.1 });
  };
}
