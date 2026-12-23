import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El rostro descubierto: su padre abre los ojos.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [40, 58, -170], n0: 60, n1: 230 }), T = m.tejados(E), Y = m.TEJ.Y;
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P;
  T.casas.forEach((c, i) => { if (i === 3) c.visible = false; });
  k.luz(E, { pos: [36.5, 26.5, 4], color: "#ffdcb8", fuerza: 90, alcance: 14 }); k.luz(E, { pos: [30, 27, -4], color: "#4cff9a", fuerza: 160, alcance: 16 });
  J.visor(1);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t); E.sombraEn([32, Y, 0], 20); lu.poner({ visible: false }); j.poner({ pos: [31.6, Y + 0.3, 0], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, cab: [0, 0.22 * (1 - k.suave(k.tramo(t, desde, desde + 0.25))), 0] }, cara: "normal", parpadeo: q < 0.1 ? 0 : 1 }); const z = k.entra(k.tramo(t, desde, desde + 0.35)); k.camara(E, { pos: [41 - 2.8 * z, Y + 4.8, -1 + 1.2 * u], mira: [31.8, Y + 4.9, 0], fov: 42, giro: 0.05 }, { t, mano: 0.3, golpes: [desde + 0.05], fuerza: 0.4 });
  };
}
