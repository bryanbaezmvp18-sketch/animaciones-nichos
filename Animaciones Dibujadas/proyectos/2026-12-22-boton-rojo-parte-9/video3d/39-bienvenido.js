import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Sonríe y abre la mano; Luna, atrapada, niega con la cabeza.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P;
  T.casas.forEach((c, i) => { if (i === 3) c.visible = false; });
  k.luz(E, { pos: [36.5, 26.5, 4], color: "#ffdcb8", fuerza: 90, alcance: 14 }); k.luz(E, { pos: [30, 27, -4], color: "#4cff9a", fuerza: 160, alcance: 16 });
  J.visor(1); k.particulas(E, "brillos", { centro: [32, 24, 0], caja: [10, 8, 10], n: 90, color: "#4cff9a" });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t, 1.4); const f = v.frase(20), s = k.suave(k.tramo(t, desde + 0.3, desde + 0.9)); E.sombraEn([33, Y, 0], 24); j.poner({ pos: [31.6, Y + 0.3, 0.9], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, bi: [1.15 * s, 0.35 * s], bd: [0.9, 0.35], cab: [0, 0.05, 0.08 * u] }, cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin) }); lu.poner({ visible: true, pos: [33.2, Y, -1.7], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, bi: [0.3, 0.1], bd: [0.3, 0.1], cab: [0.35 * Math.sin(t * 9), 0, 0] }, cara: "llora" });
    k.camara(E, { pos: [43.6 - 2.4 * u, Y + 2.2 + 1.8 * u, 3.5 - 4 * u], mira: [32, Y + 4.1, -0.3], fov: 50, giro: -0.1 + 0.1 * u }, { t, mano: 0.35 });
  };
}
