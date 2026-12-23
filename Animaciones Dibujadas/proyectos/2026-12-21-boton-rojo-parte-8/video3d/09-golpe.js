import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Corta en diagonal: tres enemigos revientan en cubos.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  const N = m.congelados(E, [[-2.6, 0.8, -3, 0.2], [2.6, 0, -6, 0], [-1.6, 1.6, -9.5, 0]]), TT = [0.12, 0.38, 0.62].map((d) => desde + d);
  const des = N.map((o, i) => m.deshacer(E, o.p, TT[i], { semilla: i + 2, n: 30 }));
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    es(1); des.forEach((d) => d(t)); const z = 3 - 15 * l; const s = TT.reduce((a, x) => a + k.pulso(t, x, 0.3), 0);
    yo.poner({ pos: [0.4 * Math.sin(q * 9), 0, z], rumbo: Math.PI + 0.9 * Math.sin(q * 12), pose: { ...k.poseCorre(t * 15, 1.2), bd: [1.6, 1.2 - 2 * s], tronco: 0.2 }, cara: "enojado" });
    k.camara(E, { pos: [5.5 - 8 * u, 3 + 1.2 * u, z + 10], mira: [0, 3.8, z - 2.5], fov: 58, giro: 0.18 - 0.34 * u }, { t, mano: 0.8, golpes: TT, fuerza: 0.45 });
  };
}
