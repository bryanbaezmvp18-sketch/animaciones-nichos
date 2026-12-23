import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano: chasquea los dedos y sale una onda verde.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-22, 70, -190] }), P = m.pueblo(E, { gente: 8, semilla: 4, libre: 30 }); P.gente.mover(0); for (const g of P.gente.gente) g.p.objeto.visible = false; E.sombraEn([0, 0, 0], 24);
  const J = m.jugador2(E), j = J.P;
  const I = v.frase(1).t("dedos") + 0.05, An = m.anillo(E, "#4cff9a"), L = k.luz(E, { pos: [1.5, 6, 3], color: "#4cff9a", fuerza: 20, alcance: 20 }); k.rafaga(E, { en: I, centro: [1.5, 6.6, 1], n: 160, color: "#9dffcb", fuerza: 12 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    J.capa(t); const w = k.tramo(t, I, I + 0.45); L.intensity = 10 + 150 * k.pulso(t, I - 0.02, 0.4); j.poner({ pos: [0, 0, 0], rumbo: 0.15, pose: { ...k.POSE_QUIETA, bd: [2.35 - 0.25 * k.pulso(t, I - 0.06, 0.14), 0.05], cab: [0, 0.08, -0.08] }, cara: "sonrisa" });
    An([0.8, 5.6, 1], 0.5 + 22 * w, w > 0 ? 1 - w : 0); k.camara(E, { pos: [-1.6 + 1.8 * u, 4.6 + 0.6 * u, 8.6 - 1.4 * u], mira: [0.5, 4.9, 0], fov: 48, giro: -0.1 + 0.1 * u }, { t, mano: 0.4, golpes: [I], fuerza: 0.9 });
  };
}
