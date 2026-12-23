import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Recuerdo: va en bici y unos faros lo ciegan.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ sol: 1.2, ambiente: 1.2 }), yo = k.personaje(E, m.ROPA.prota); E.pon(k.bloque(16, 0.3, 200, k.mat("#ffffff", { mapa: k.texAsfalto([3, 40]) }), 0, -0.15, -50)); for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const c = k.casa({ semilla: i * 2 + s + 3, noche: true, pos: [s * 15, 0, 12 - i * 11], rumbo: -s * Math.PI / 2 }); E.pon(c); }
  const bi = k.bici({}); E.pon(bi); const L = k.luz(E, { pos: [2, 4, 8], color: "#fff6e0", fuerza: 0, alcance: 40 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const w = k.sale(l); L.intensity = 60 + 420 * w; const z = 1.5 * q; yo.poner({ pos: [0, 0.9, z], rumbo: 0.15, pose: { ...k.POSE_QUIETA, pi: [0.9 + 0.5 * Math.sin(t * 9), 0.05], pd: [0.9 - 0.5 * Math.sin(t * 9), 0.05], bi: [1.4 + 0.9 * w, 0.1], bd: [1.4 + 1.1 * w, 0.1], tronco: 0.2 - 0.4 * w }, cara: q > 0.4 ? "susto" : "feliz" }); bi.position.set(0, 0, z + 0.4); bi.rotation.y = 0.15 - Math.PI / 2;
    k.camara(E, { pos: [3.4 - 2.6 * u, 2.6 + 0.8 * u, z + 11 - 2.5 * u], mira: [0, 3.6, z], fov: 52, giro: 0.1 - 0.24 * w }, { t, mano: 0.7 });
  };
}
