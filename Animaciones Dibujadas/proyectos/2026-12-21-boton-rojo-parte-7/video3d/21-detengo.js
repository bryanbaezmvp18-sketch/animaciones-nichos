import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Ella sola, de espaldas, con los brazos abiertos frente a la horda.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const ma = k.personaje(E, m.ROPA.madre);
  const Ho = m.horda(E, { n: 8, lejos: 260, ancho: 34, fondo: 60 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); yo.poner({ visible: false }); Ho(t, -26 + 9 * q); ma.poner({ pos: [0, 0, 2], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [0.3, 1.35 * k.suave(k.tramo(t, desde, desde + 0.3))], bd: [0.3, 1.35 * k.suave(k.tramo(t, desde, desde + 0.3))], pi: [0.2, 0.2], pd: [-0.2, 0.2] } });
    k.camara(E, { pos: [-3 + 4 * u, 1.6 + 1.4 * u, 10.5 - 1.5 * u], mira: [0, 4.4, -6], fov: 54, giro: -0.07 }, { t, mano: 0.7, golpes: [desde + 0.3, desde + 0.7], fuerza: 0.35 });
  };
}
