import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// UNO: se lanza con la mano extendida; el puño revienta la calle detrás.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const yo = k.personaje(E, m.ROPA.prota);
  const N = m.botonNegro(E, [0, 0, -20]);
  const I = desde + 0.06, D = m.trozos(E, { en: I, centro: [0, 1, -2], n: 130, colores: ["#6b6385", "#8a5560", "#3b3550", "#ff8a4a"], fuerza: 17, tam: 0.9, dir: [0, 0.9, 0.2], caja: [4, 0.4, 3] }); k.rafaga(E, { en: I, centro: [0, 2, -2], n: 220, color: "#ffb45a", fuerza: 20 });
  k.luz(E, { pos: [0, 4, -10], color: "#ff8a6a", fuerza: 50, alcance: 20 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); N.brillo(2.4); yo.poner({ pos: [0, 1.4 + 0.8 * Math.sin(3 * l), -5 - 5 * q], rumbo: Math.PI, tumbado: -0.75, pose: { ...k.POSE_QUIETA, bd: [2.9, 0.05], bi: [2.3, 0.4], pi: [-0.2, 0.2], pd: [0.2, 0.2], cab: [0, -0.6, 0] }, cara: "grita", boca: 0.9 });
    k.camara(E, { pos: [5.2 - 2 * u, 2.4 + 0.6 * u, -17.5], mira: [0, 2.9, -8], fov: 56, giro: 0.16 - 0.1 * u }, { t, mano: 1, golpes: [I], fuerza: 1.6 });
  };
}
