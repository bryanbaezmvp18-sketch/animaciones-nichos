import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El puño revienta el edificio: lluvia de bloques hacia la cámara.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  const e = C.ed.find((o) => o.s > 0 && o.z < -20), I = desde + 0.1; const D = m.trozos(E, { en: I, centro: [e.x - 3, e.alto * 0.62, e.z], n: 260, colores: [e.color, "#d9d4cc", "#8f949c", "#bfe3ff"], fuerza: 15, tam: 1.9, caja: [5, e.alto * 0.36, 5], dir: [-0.5, 0.25, 0.9] }); k.particulas(E, "humo", { centro: [e.x, e.alto * 0.4, e.z], caja: [16, 18, 14], n: 90, tam: 8, inicio: I, color: "#cbb7a8" }); k.rafaga(E, { en: I, centro: [e.x - 5, e.alto * 0.6, e.z + 6], n: 260, color: "#ffc46a", fuerza: 26 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); D(t); const w = Math.max(0, t - I); e.g.position.y = -e.alto * 0.62 * k.suave(k.tramo(t, I, I + 0.5)); e.g.rotation.x = 0.12 * Math.min(1, w * 2);
    G.poner({ pos: [e.x - 16, 0, e.z - 12], esc: 7, rumbo: 0.95, pose: { ...k.POSE_QUIETA, bd: [1.5 - 0.5 * k.tramo(t, I, I + 0.6), 0.05], tronco: 0.3, pi: [0.4, 0.1], pd: [-0.3, 0.1] }, cara: "grita", boca: 0.9, ojosRojos: true });
    yo.poner({ pos: [-2, 0, 0], rumbo: 0.3, pose: { ...k.poseCorre(t * 14, 1.3), cab: [0, 0, 0] }, cara: "grita", boca: 0.7 });
    k.camara(E, { pos: [-7 + 4 * u, 2.4 + 3 * u, 12 + 4 * u], mira: [6 - 3 * u, 17 - 5 * u, e.z], fov: 68, giro: 0.14 - 0.2 * u }, { t, mano: 0.8, golpes: [I, I + 0.35], fuerza: 1.4 });
  };
}
