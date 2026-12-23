import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Estalla en mil pedazos; él camina hacia la cámara sin mirar atrás.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto(), C = m.ciudadRota(E, { filas: 7, n: 320 }), yo = k.personaje(E, m.ROPA.prota), G = k.personaje(E, m.ROPA.prota), bf = m.botonFrente(G); bf(2.4);
  const es = m.espada(yo), b = m.botonAzul(yo); b.poner({ brillo: 2 });
  G.poner({ pos: [0, 0, -34], esc: 7, rumbo: 0, cara: "susto", ojosRojos: false }); bf(0, true); const I = desde + 0.08, D = m.trozos(E, { en: I, centro: [0, 20, -34], n: 620, colores: ["#1f6fd6", "#f2c9a0", "#23262d", "#7a4a2a", "#8fd0ff", "#ffffff"], fuerza: 24, tam: 1.7, dir: [0, 0.25, 0.35], caja: [6, 17, 4], grav: 11, emite: "#18283a" }); k.rafaga(E, { en: I, centro: [0, 22, -32], n: 420, color: "#cfeaff", fuerza: 46 }); const L = k.luz(E, { pos: [0, 24, -24], color: "#cfeaff", fuerza: 0, alcance: 90 }), An = [0, 1].map(() => m.anillo(E));
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    C.tick(t); D(t); const w = Math.max(0, t - I); G.poner({ visible: t < I }); es(Math.max(0, 1 - Math.max(0, q - 0.9) * 3)); L.intensity = 3000 * Math.max(0, 1 - w * 1.1); An.forEach((a, i) => { const z = k.tramo(t, I + i * 0.15, I + 1 + i * 0.15); a([0, 3, -34], 2 + 60 * z, z > 0 ? 1 - z : 0); });
    yo.poner({ pos: [0, 0, 1 + 2.6 * q], rumbo: 0, pose: { ...k.poseAnda(t * 7, 1), bd: [0.1, 0.35] }, cara: "decidido" });
    k.camara(E, { pos: [-2.5 + 3 * u, 1.5 + 1.2 * u, 12.5 + 1.6 * u], mira: [0, 6.5 - 1.5 * u, -10], fov: 62, giro: -0.08 + 0.08 * u }, { t, mano: 0.4, golpes: [I, I + 0.3], fuerza: 1.5 });
  };
}
