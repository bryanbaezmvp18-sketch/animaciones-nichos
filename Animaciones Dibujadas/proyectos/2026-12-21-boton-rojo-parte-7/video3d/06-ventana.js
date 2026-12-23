import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde afuera, en cámara lenta: atraviesa el vidrio y vuela hacia nosotros.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), yo = k.personaje(E, m.ROPA.prota), T0 = desde - 0.08;
  E.pon(k.bloque(40, 60, 1, k.mat("#7fb0d8"), 0, 20, -4)); for (const x of [-11, 0, 11]) for (const y of [8, 20, 32]) { E.pon(k.bloque(7, 7.6, 0.4, k.mat("#ffffff"), x, y, -3.5)); E.pon(k.bloque(6, 6.6, 0.5, k.mat(x === 0 && y === 20 ? "#1b1320" : "#ffd9a0", { emite: x === 0 && y === 20 ? 0 : 0.4 }), x, y, -3.5)); }
  const D = m.trozos(E, { en: T0, centro: [0, 20, -3], n: 170, colores: ["#e8fbff", "#bfeaff", "#ffffff", "#ffd9b0"], fuerza: 7, tam: 0.42, caja: [2.6, 3, 0.2], dir: [0, 0.15, 1], grav: 3, emite: "#304858", piso: -99 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(T0 + (t - T0) * 0.9); const z = -3 + 9 * (t - T0);
    yo.poner({ pos: [0, 18 - 1.2 * q * q, z], rumbo: 0.15, pose: { ...k.poseBrazosArriba(0.75, 0), pi: [1.0, 0.25], pd: [-0.4, 0.2] }, cara: "grita", boca: 0.9 }); yo.objeto.rotation.x = 0.35;
    k.camara(E, { pos: [-6 + 6 * u, 13 + 3 * u, z + 8.5], mira: [0, 20.4, z - 1], fov: 56, giro: 0.25 - 0.35 * u }, { t, mano: 0.3, golpes: [desde], fuerza: 0.6 });
  };
}
