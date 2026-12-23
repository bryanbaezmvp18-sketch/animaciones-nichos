import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Levanta el puño: la onda azul barre a la horda y la cámara sale disparada hacia atrás.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const Ho = m.horda(E, { n: 8, lejos: 200, ancho: 34, fondo: 60 }), b = m.botonAzul(yo), An = [0, 0.18, 0.36].map(() => m.anillo(E)), L = k.luz(E, { pos: [0, 8, 1], color: "#4fa8ff", fuerza: 0, alcance: 30 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); Ho(desde + q * 0.5, -17 - 5 * k.suave(k.tramo(t, desde + 0.15, desde + 0.9))); const s = k.suave(k.tramo(t, desde, desde + 0.2)); L.intensity = 260 * s;
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [3.0 * s, 0.1], bd: [0.1, 0.35], pi: [0, 0.22], pd: [0, 0.22] }, cara: "enojado" }); b.poner({ brillo: 2.6 });
    An.forEach((a, i) => { const w = k.tramo(t, desde + 0.15 + i * 0.18, desde + 1.05 + i * 0.18); a([0, 1.2, 0], 1 + 34 * w, w > 0 ? 1 - w : 0); });
    k.camara(E, { pos: [1.5 - 1.5 * u, 2.2 + 1.3 * u, 7 + 6.5 * u], mira: [0, 4.6, -2], fov: 54, giro: 0.1 - 0.1 * u }, { t, mano: 0.4, golpes: [desde + 0.2], fuerza: 0.8 });
  };
}
