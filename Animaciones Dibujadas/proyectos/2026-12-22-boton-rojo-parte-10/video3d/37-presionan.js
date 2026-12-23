import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Las dos manos hunden el botón: luz blanca.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  const yo = k.personaje(E, m.ROPA.prota);
  k.particulas(E, "brillos", { centro: [0, 6, -13], caja: [16, 12, 14], n: 120, color: "#ffb0a0" });
  k.luz(E, { pos: [4, 7, -12], color: "#ffdcc8", fuerza: 80, alcance: 16 });
  const I = v.frase(17).t("botón") + 0.05, An = [0, 1].map(() => m.anillo(E, "#ffffff")), L = k.luz(E, { pos: [0, 5, -19], color: "#ffffff", fuerza: 0, alcance: 50 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const h = k.entra(k.tramo(t, I, I + 0.12)); N.hunde(h); N.brillo(1.4 + 3 * h); L.intensity = 500 * k.tramo(t, I, hasta); J.capa(t, 1 + 3 * h); An.forEach((a, i) => { const w = k.tramo(t, I + i * 0.1, I + 0.5 + i * 0.1); a([0, 2, -20], 4 + 30 * w, w > 0 ? 1 - w : 0); }); yo.poner({ pos: [1.1, 0, -14.3], rumbo: Math.PI + 0.1, pose: { ...k.POSE_QUIETA, bd: [1.32 - 0.26 * h, 0.02], tronco: 0.12 + 0.1 * h, cab: [0, 0.2, 0] }, cara: "decidido" }); j.poner({ pos: [-1.9, 0, -14], rumbo: Math.PI - 0.25, pose: { ...k.POSE_QUIETA, bi: [1.58 - 0.28 * h, -0.02], tronco: 0.12 + 0.1 * h, cab: [0, 0.2, 0] }, cara: "decidido" });
    k.camara(E, { pos: [3.6 - 2.4 * u, 8.6 - 0.8 * u, -20.5 + 0.6 * u], mira: [-0.4, 3.1, -16.4], fov: 46, giro: -0.08 + 0.08 * u }, { t, mano: 0.3, golpes: [I], fuerza: 1.2 });
  };
}
