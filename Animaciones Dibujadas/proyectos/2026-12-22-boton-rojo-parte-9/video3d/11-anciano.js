import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La puerta se abre de golpe: un anciano con un farol le susurra.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-24, 60, -150] }), F = m.fachada(E);
  const an = k.personaje(E, m.ROPA.vecino), fa = m.farolMano(an); m.barba(an); F.hueco(0.25);

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const f = v.frase(5); F.abrir(k.entra(k.tramo(t, desde - 0.02, desde + 0.3))); fa(0.85 + 0.15 * Math.sin(t * 19)); an.poner({ pos: [0, 0.27, 1.2], rumbo: 0.1, pose: { ...k.POSE_QUIETA, bd: [1.75, 0.35], bi: [0.9, 0.1], tronco: 0.15, cab: [0.15 * Math.sin(t * 5), 0, 0] }, cara: "miedo", boca: k.bocaHabla(t, f.inicio, f.t("susurró") - 0.08) });
    k.camara(E, { pos: [-2.2 + 2.6 * u, 4.2 + 0.4 * u, 11.5 - 3.2 * u], mira: [0.3, 4.4, 1], fov: 48, giro: 0.08 - 0.08 * u }, { t, mano: 0.35, golpes: [desde + 0.12], fuerza: 0.35 });
  };
}
