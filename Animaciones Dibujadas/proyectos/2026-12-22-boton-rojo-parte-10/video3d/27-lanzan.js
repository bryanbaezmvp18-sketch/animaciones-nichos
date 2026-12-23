import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se lanzan en montón contra el doble, que estalla en cubos rojos.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const ot = k.personaje(E, m.ROPA.prota);
  const O = m.otrosYo(E, 9), I = desde + 0.5, D = m.trozos(E, { en: I, centro: [0, 3, -4], n: 90, colores: ["#2f6fd6", "#ff3a2a", "#23262d", "#f2c9a0"], fuerza: 14, tam: 0.6, caja: [1.2, 2.4, 0.8], dir: [0, 0.8, 0.4], emite: "#300808" }); k.rafaga(E, { en: I, centro: [0, 3, -3], n: 200, color: "#ff7a5a", fuerza: 18 });
  k.luz(E, { pos: [0, 10, 4], color: "#ffd8c0", fuerza: 50, alcance: 28 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); ot.poner({ visible: t < I, pos: [0, 0, -4], rumbo: 0.2, pose: k.poseManosCabeza(0.9), cara: "susto", ojosRojos: true }); O.forEach((p, i) => { const a = i / 9 * 6.283 + 0.3, s = k.entra(k.tramo(t, desde - 0.15 + (i % 3) * 0.06, I + 0.12)), R = 11 - 7.6 * s; p.poner({ pos: [Math.sin(a) * R, 3 * Math.sin(Math.PI * s) + (s > 0.98 ? 0.3 * Math.abs(Math.sin(t * 9 + i)) : 0), -4 + Math.cos(a) * R], rumbo: a + Math.PI, pose: s < 0.95 ? { ...k.POSE_QUIETA, bi: [2.4, 0.3], bd: [2.4, 0.3], pi: [0.6, 0.2], pd: [-0.5, 0.2], tronco: 0.3 } : k.poseBrazosArriba(1, t * 9 + i), cara: s < 0.95 ? "grita" : "feliz" }); });
    const a = -0.5 + 1.1 * u; k.camara(E, { pos: [Math.sin(a) * 18, 8 - 2 * u, -4 + Math.cos(a) * 18], mira: [0, 3.4, -4], fov: 54, giro: 0.1 - 0.14 * u }, { t, mano: 0.8, golpes: [I], fuerza: 1.2 });
  };
}
