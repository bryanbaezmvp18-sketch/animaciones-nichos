import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El puño cae como un meteoro y él lo esquiva de un salto.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  const I = desde + 0.42, pu = k.bloque(7.5, 7.5, 7.5, k.mat(m.ROPA.prota.piel ?? "#f2c9a0"), 0, 0, 0, 0.6), br = k.bloque(7, 40, 7, k.mat("#1f6fd6"), 0, 0, 0, 0.5); E.pon(pu); E.pon(br); G.poner({ visible: false });
  const D = m.trozos(E, { en: I, centro: [0, 0.5, -3], n: 160, colores: ["#3b3e45", "#8f8a86", "#d9d4cc"], fuerza: 13, tam: 0.9, dir: [0, 0.9, 0.5], caja: [4, 0.3, 4] });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); D(t); const y = Math.max(3.2, 3.2 + 90 * (I - t)); pu.position.set(0, y, -3); br.position.set(0, y + 23, -4.5); br.rotation.x = -0.08;
    const s = k.suave(k.tramo(t, I - 0.24, I + 0.3)); yo.poner({ pos: [7 * s, 3 * Math.sin(s * Math.PI), -1 + 3 * s], rumbo: 1.1, pose: s > 0 && s < 1 ? { ...k.poseBrazosArriba(0.6, 0), pi: [1, 0.3], pd: [-0.4, 0.2] } : k.poseCorre(t * 12), cara: "grita", boca: 0.6 }); yo.objeto.rotation.z = -0.9 * Math.sin(s * Math.PI);
    k.camara(E, { pos: [5 + 2 * u, 2 + 1.5 * u, 17 - 1.5 * u], mira: [2 + 3.6 * u, 4.2, -2], fov: 60, giro: -0.1 }, { t, mano: 0.7, golpes: [I], fuerza: 1.5 });
  };
}
