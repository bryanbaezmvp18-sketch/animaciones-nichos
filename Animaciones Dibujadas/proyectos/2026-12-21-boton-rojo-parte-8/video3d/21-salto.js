import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cámara lenta: vuela con la espada en alto hacia la cara del gigante.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  G.poner({ pos: [0, 0, -40], esc: 7, rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [0.9, 0.5], bi: [0.4, 0.7], cab: [0, -0.1, 0] }, cara: "grita", boca: 0.9, ojosRojos: true }); const cb = G.donde("ojos"), M = [cb[0], cb[1] + 2.4, cb[2] + 1.6];
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t * 0.3); es(1); const p = 0.08 + 0.74 * l, x = 5 * (1 - p), y = M[1] - 13 * (1 - p) + 7 * Math.sin(p * Math.PI) - 3, z = M[2] + 15 * (1 - p); E.sombraEn([x, y, z], 40);
    yo.poner({ pos: [x, y, z], rumbo: Math.PI + 0.55, pose: { ...k.POSE_QUIETA, bd: [2.8, 0.2], bi: [2.4, 0.5], pi: [1.1, 0.2], pd: [-0.5, 0.2] }, cara: "grita", boca: 0.9 });
    k.camara(E, { pos: [x + 3.5 - 6.5 * u, y - 1 + 4 * u, z + 11], mira: [x * 0.55, y + 2.6, z - 6], fov: 62, giro: 0.3 - 0.4 * u }, { t, mano: 0.25 });
  };
}
