import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se levanta con los puños cerrados; piedras flotan y lo envuelve luz azul.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const r = k.azar(3), O = Array.from({ length: 60 }, () => [r() * 6.28, 2.5 + r() * 6, r() * 5, 0.2 + r() * 0.5]); const pi = m.cubos(E, 60, ["#8f8a86", "#a98f78", "#5fb8ff"], (i, t) => { const o = O[i], w = k.suave(k.tramo(t, desde + 0.3, hasta)); return [Math.cos(o[0] + t * 0.8) * o[1], 0.2 + o[2] * w + 0.2 * Math.sin(t * 3 + i), Math.sin(o[0] + t * 0.8) * o[1], o[3], t + i]; });
  const L = k.luz(E, { pos: [0, 1.5, 2.5], color: "#3f9bff", fuerza: 0, alcance: 16 }), A = k.aura(E, { color: "#3f9bff", radio: 3.4, centro: [0, 3, 0], opacidad: 0.22 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); pi(t); const w = k.suave(k.tramo(t, desde + 0.15, desde + 1)); L.intensity = 42 * w; A.latir(t * 2); A.visible = false; A.scale.multiplyScalar(0.4 + 0.6 * w);
    yo.poner({ pos: [0, 0, 0], rumbo: 0.1, pose: k.mezPose({ ...k.poseRodillas(1), cab: [0, 0.4, 0] }, { ...k.POSE_QUIETA, bi: [0.15, 0.4], bd: [0.15, 0.4], pi: [0, 0.18], pd: [0, 0.18], cab: [0.04 * Math.sin(t * 40), -0.05, 0] }, w), cara: w > 0.5 ? "enojado" : "llora" });
    k.camara(E, { pos: [-3.2 + 3.6 * u, 1.1 + 1.6 * u, 9.5 - 2.6 * u], mira: [0, 3 + 1.0 * u, 0], fov: 52, giro: -0.12 + 0.12 * u }, { t, mano: 0.3 + 0.7 * w });
  };
}
