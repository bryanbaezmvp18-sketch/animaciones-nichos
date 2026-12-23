import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De frente sobre el brazo: detrás, la cara enorme.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  G.poner({ pos: [0, 0, -40], esc: 7, rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [1.5, 0.02], bi: [0.2, 0.6] }, cara: "grita", boca: 0.7, ojosRojos: true }); const h = G.donde("mano-d"), hom = -40 + 1, tope = h[1] + 3.1, st = m.estela(E, 6);
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); es(1); const z = h[2] - 3 - 6 * l; st([h[0], tope, z], [0, 0, -1]); E.sombraEn([h[0], tope, z], 30);
    yo.poner({ pos: [h[0], tope, z], rumbo: Math.PI - 0.5, pose: { ...k.poseCorre(t * 17, 1.35), bd: [1.4, 0.7], tronco: 0.25 }, cara: "enojado" });
    k.camara(E, { pos: [h[0] + 11 - 4 * u, tope + 1 + 2 * u, z + 9 - 2 * u], mira: [h[0] * 0.55, tope + 5.4, z - 9], fov: 64, giro: -0.16 + 0.1 * u }, { t, mano: 0.9 });
  };
}
