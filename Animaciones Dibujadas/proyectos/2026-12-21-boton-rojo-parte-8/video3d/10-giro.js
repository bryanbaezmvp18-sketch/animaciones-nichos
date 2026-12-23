import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Giro completo con la espada visto desde arriba: el círculo entero se deshace.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [80, 460], cielo: { arriba: "#234a9a", horizonte: "#9fd0ff", abajo: "#bfe0ff", niebla: "#a8cdf0", colorSol: "#e8f2ff", cieloLuz: "#dcecff", sueloLuz: "#8aa0c0" } }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); X(5); E.sombraEn([0, 0, 0], 28);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  const N = m.congelados(E, Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283; return [Math.sin(a) * 6, i % 2 ? 1 : 0, Math.cos(a) * 6, a + Math.PI]; })), TT = N.map((_, i) => desde + 0.22 + i * 0.055), An = m.anillo(E);
  const des = N.map((o, i) => m.deshacer(E, o.p, TT[i], { semilla: i + 2, n: 30 }));
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    es(1); des.forEach((d) => d(t)); const w = k.suave(k.tramo(t, desde + 0.12, desde + 0.72)); An([0, 3, 0], 1 + 9 * w, w > 0 && w < 1 ? 0.9 : 0);
    yo.poner({ pos: [0, 0, 0], rumbo: 6.283 * 1.2 * w, pose: { ...k.POSE_QUIETA, bd: [1.5, 0.6], bi: [0.6, 1.1], pi: [0.3, 0.3], pd: [-0.3, 0.3] }, cara: "enojado" });
    k.camara(E, { pos: [2 * Math.sin(u * 2), 19 - 7 * u, 9 + 3 * u], mira: [0, 2.4, 0], fov: 52, giro: 0.7 * u - 0.3 }, { t, mano: 0.4, golpes: [desde + 0.25, desde + 0.55], fuerza: 0.4 });
  };
}
