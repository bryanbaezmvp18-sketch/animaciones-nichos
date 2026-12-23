import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se estrella contra la pared y la agrieta en pedazos.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.3, luna: 1.2, n0: 40, n1: 120 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [4, 9, 0], color: "#ffb070", fuerza: 90, alcance: 26 });
  const I = desde + 0.12, D = m.trozos(E, { en: I, centro: [0, 4.2, -8.6], n: 70, colores: ["#71809a", "#55627a", "#8d9ab2"], fuerza: 8, caja: [2.2, 2.4, 0.3] });
  E.pon(k.bloque(26, 17, 0.4, k.mat("#71809a"), 0, 8.5, -8.9)); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28, b = k.bloque(0.14, 2.6 + (i % 3), 0.06, k.mat("#1c2230"), Math.cos(a) * 1.9, 4 + Math.sin(a) * 1.9, -8.67); b.rotation.z = a - 1.57 + (i % 2) * 0.3; E.pon(b); }
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const c = k.entra(k.tramo(t, I + 0.2, hasta)); D(t);
    yo.poner({ pos: [0, 1.1 - 1.1 * c, t < I ? -8 + 14 * (I - t) : -7.9], rumbo: 0, pose: { ...k.POSE_QUIETA, bi: [0.2, 1.3 - 0.7 * c], bd: [0.2, 1.3 - 0.7 * c], pi: [0.3, 0.3], pd: [0.1, 0.3], cab: [0, 0.3 * c, 0.2] }, cara: "grita", boca: 0.6 });
    k.camara(E, { pos: [2.5 - 4 * u, 3 + u, 1.5 - 2.2 * u], mira: [0, 4, -8.5], fov: 50, giro: 0.1 - 0.15 * u }, { t, mano: 0.4, golpes: [I], fuerza: 1.0 });
  };
}
