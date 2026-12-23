import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El gigante se agrieta: rayos de luz le salen del cuerpo.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  G.poner({ pos: [0, 0, -34], esc: 7, rumbo: 0 }); bf(0, true); const r = k.azar(4), R = Array.from({ length: 14 }, () => { const h = k.haz(E, { color: "#bfe6ff", radio: 0.5 + r() * 0.8, alto: 60, opacidad: 0.5, centro: [0, 0, 0] }), g = h; g.position.set((r() - 0.5) * 8, 8 + r() * 26, -32); g.rotation.set((r() - 0.5) * 2.4, 0, (r() - 0.5) * 3); return g; }); const L = k.luz(E, { pos: [0, 22, -22], color: "#9fd8ff", fuerza: 0, alcance: 70 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); L.intensity = 1400 * l; R.forEach((h, i) => { h.visible = l > i / 16; h.scale.set(1, 0.2 + 0.8 * l, 1); });
    G.poner({ pos: [0.5 * Math.sin(t * 60), 0, -34], pose: { ...k.poseManosCabeza(1), tronco: -0.1, cab: [0.1 * Math.sin(t * 30), -0.2, 0] }, cara: "susto", boca: 0.9 });
    yo.poner({ pos: [1, 0, 3], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bd: [0.3, 0.4], cab: [0, -0.4, 0] } });
    k.camara(E, { pos: [6 - 4 * u, 2 + 2 * u, 18 - 4 * u], mira: [0, 18, -30], fov: 66, giro: 0.1 }, { t, mano: 1.2 });
  };
}
