import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
const PI = Math.PI, Q = k.POSE_QUIETA;
// Y otro: las casas saltan y todos huyen de manos.
export default function ({ desde, hasta }) {
  const G = [desde + 0.06];
  const E = m.raro(); const cs = m.pueblo2(E);
  const yo = k.personaje(E, m.ROPA.nino);
  const A = G.map(() => m.anillo(E, "#8fe6ff")), D = G.map((g, i) => m.trozos(E, { en: g, centro: [0, 0.15, 0.6], n: 26, colores: ["#5a5d68", "#8a8d98"], fuerza: 5, tam: 0.28, dir: [0, 1, 0.2], caja: [2.4, 0.05, 1.6], semilla: i + 3 })), L = k.luz(E, { pos: [0, 0.7, 2.6], color: "#8fe6ff", fuerza: 0, alcance: 14 });
  const V = Array.from({ length: 7 }, (_, i) => m.vecino(E, i));

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D.forEach((d) => d(t)); let s = 0; G.forEach((g, i) => { const w = k.tramo(t, g, g + 0.5); A[i]([0, 0.14, 0], 0.8 + 11 * w, w > 0 ? 1 - w : 0); if (w > 0) s = Math.max(s, 1 - w); }); L.intensity = 26 * s;
    cs.position.y = 0.7 * s; cs.children.forEach((c, i) => { c.rotation.z = 0.05 * s * Math.sin(t * 40 + i); }); m.gira(yo, { pos: [0, 0.8 * s, 0], ang: 0, alto: 5.3, rumbo: PI, pose: { ...Q, bi: [0.4, 0.9], bd: [0.4, 0.9] } }); V.forEach((p, i) => m.gira(p, { pos: [(i % 4) * 3 - 4.6, 0.8 * s, -7 - Math.floor(i / 4) * 5 - q * 10], rumbo: PI, pose: m.poseManos(t * 20 + i, 1.3), cara: "grita" }));
    k.camara(E, { pos: [-3 + 3 * u, 3 + u, 13 - u], mira: [0, 3.6, -6], fov: 60, giro: -0.14 + 0.14 * u }, { t, mano: 1, golpes: G, fuerza: 1.7 });
  };
}
