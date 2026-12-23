import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Crece y crece; la cámara se inclina hacia el cielo para alcanzarlo.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  const D = m.trozos(E, { en: desde + 0.15, centro: [0, 0.4, -24], n: 90, colores: ["#3b3e45", "#8f8a86"], fuerza: 11, tam: 0.9, dir: [0, 1, 0.3], caja: [6, 0.3, 4] });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); D(t); const s = 1 + 6 * k.suave(k.tramo(t, desde + 0.05, hasta + 0.1)); G.poner({ pos: [0, 0, -24], esc: s, rumbo: 0, pose: { ...k.poseBrazosArriba(0.5 * u, 0), tronco: -0.1 }, cara: "grita", boca: 0.8, ojosRojos: true });
    yo.poner({ pos: [-3.2, 0, 0], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [0.5, 0.5], bd: [0.5, 0.5], cab: [0, -0.5 * u, 0] } });
    k.camara(E, { pos: [2.6 - 2 * u, 1.4, 11], mira: [0, 4 + 20 * u, -20], fov: 62, giro: 0.08 }, { t, mano: 0.9, golpes: [desde + 0.15, desde + 0.45], fuerza: 0.7 });
  };
}
