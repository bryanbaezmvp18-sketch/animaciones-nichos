import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Cae del cielo un desconocido con visor verde y levanta la mirada.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.6, luna: 1.4, n0: 80, n1: 400 }), P = m.pueblo(E, { gente: 10, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false;
  const yo = k.personaje(E, m.ROPA.prota), ma = k.personaje(E, m.ROPA.madre); const Lv = k.luz(E, { pos: [0, 12, 4], color: "#4cff9a", fuerza: 0, alcance: 40 });
  const j = k.personaje(E, m.ROPA.jugador2); m.visor(j); const I = desde + 0.22, D = m.trozos(E, { en: I, centro: [0, 0.3, 0], n: 80, colores: ["#8f8a86", "#4cff9a", "#3b3e45"], fuerza: 9, tam: 0.45, dir: [0, 0.9, 0.2], caja: [1.8, 0.2, 1.8] }); k.haz(E, { color: "#4cff9a", radio: 1.8, alto: 70, opacidad: 0.08, centro: [0, 0, 0] }); const An = m.anillo(E, "#4cff9a"); k.luz(E, { pos: [2, 5, 5], color: "#dfffee", fuerza: 26, alcance: 16 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    D(t); yo.poner({ visible: false }); ma.poner({ visible: false }); Lv.intensity = 40; const w = k.tramo(t, I, I + 0.8); An([0, 0.4, 0], 1 + 16 * w, w > 0 ? 1 - w : 0); const s = k.suave(k.tramo(t, I + 0.35, I + 0.95));
    j.poner({ pos: [0, Math.max(0, 60 * (I - t)), 0], rumbo: 0.1, pose: k.mezPose({ ...k.poseRodillas(0.75), bi: [0.9, 0.2], bd: [0.1, 0.9], cab: [0, 0.6, 0] }, { ...k.POSE_QUIETA, bi: [0.1, 0.3], bd: [0.1, 0.3], pi: [0, 0.15], pd: [0, 0.15], cab: [0, 0.02, 0] }, s), cara: "sonrisa" });
    k.camara(E, { pos: [-3.5 + 3.8 * u, 1.4 + 2 * u, 11 - 3.6 * u], mira: [0, 2.6 + 1.7 * u, 0], fov: 52, giro: -0.12 + 0.12 * u }, { t, mano: 0.4, golpes: [I], fuerza: 1.2 });
  };
}
