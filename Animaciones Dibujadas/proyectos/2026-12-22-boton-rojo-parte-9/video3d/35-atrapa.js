import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El Jugador 2 cae detrás de Luna y la agarra por el hombro.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P;
  T.casas.forEach((c, i) => { if (i === 3) c.visible = false; });
  J.brillo(1.2); const I = desde + 0.42, L = k.luz(E, { pos: [36, 27, 6], color: "#4cff9a", fuerza: 0, alcance: 26 }), D = m.trozos(E, { en: I, centro: [31.5, 20.4, 0], n: 40, colores: ["#4a3f7a", "#6a3a55", "#2a2036"], fuerza: 8, tam: 0.4, dir: [0.2, 0.9, 0.2], caja: [1.5, 0.2, 1.5] }); k.luz(E, { pos: [40, 26, 8], color: "#c9b8ff", fuerza: 200, alcance: 26 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); J.capa(t, 2.4); L.intensity = t > I ? 60 : 0; const g = k.suave(k.tramo(t, I + 0.3, I + 0.55)); E.sombraEn([33, Y, 0], 24); j.poner({ pos: [31.6, Y + 0.3 + Math.max(0, 55 * (I - t)), 0], rumbo: Math.PI / 2 - 0.35, esc: 1.12, pose: { ...k.POSE_QUIETA, bd: [1.25 * g, -0.1 * g], bi: [0.2, 0.5], pi: [0.1, 0.2], pd: [-0.1, 0.2], cab: [0, 0.15, 0] }, cara: "enojado" }); lu.poner({ pos: [34.6, Y, -0.9], rumbo: Math.PI / 2 - 0.3 - 0.9 * g, pose: { ...k.POSE_QUIETA, bi: [1.6, 0.4], bd: [1.6, 0.4], tronco: 0.12 }, cara: "grita", boca: 0.8 });
    k.camara(E, { pos: [43 - 1.5 * u, Y + 1.2 + 2.6 * u, 9 - 5 * u], mira: [32.6, Y + 3.6, 0], fov: 54, giro: 0.16 - 0.16 * u }, { t, mano: 0.6, golpes: [I, I + 0.35], fuerza: 1.1 });
  };
}
