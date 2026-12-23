import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Corre hacia la cámara mientras bloques gigantes caen detrás.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E), yo = k.personaje(E, m.ROPA.prota);
  const G = [0.18, 0.55, 0.9].map((d, i) => ({ t: desde + d, b: k.bloque(5, 5, 5, k.mat(["#5aa6e8", "#e8735a", "#f2c94c"][i])), x: [-3.6, 3.8, -1.5][i], z: [-9, -4.5, 0.5][i] })); G.forEach((o) => E.pon(o.b));
  const D = G.map((o, i) => m.trozos(E, { en: o.t, centro: [o.x, 0.5, o.z], n: 40, colores: ["#8f8a86", "#e8e0d4"], fuerza: 8, tam: 0.5, dir: [0, 1, 0.3], caja: [2.5, 0.2, 2.5], semilla: i + 2 }));
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); D.forEach((d) => d(t)); const z = -4 + 11 * q;
    G.forEach((o, i) => { o.b.position.set(o.x, Math.max(2.3, 2.3 + 60 * (o.t - t)), o.z); o.b.rotation.set(0.2 * i, 0.5 * i, 0.15); });
    yo.poner({ pos: [0.8 * Math.sin(t * 5), 0, z], rumbo: 0, pose: k.poseCorre(t * 14, 1.3), cara: "grita", boca: 0.6 });
    k.camara(E, { pos: [2 - 3.5 * u, 2.4, z + 8 - u], mira: [0, 4.4, z - 3], fov: 58, giro: -0.1 + 0.2 * u }, { t, mano: 1, golpes: G.map((o) => o.t), fuerza: 0.7 });
  };
}
