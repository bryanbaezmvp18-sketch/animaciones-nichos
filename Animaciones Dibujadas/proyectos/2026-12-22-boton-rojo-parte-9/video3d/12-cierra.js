import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Por encima del hombro: el anciano retrocede y cierra de un portazo.
export default function ({ desde, hasta }) {
  const E = m.nocheB({ luna: [-24, 60, -150] }), F = m.fachada(E);
  const yo = k.personaje(E, m.ROPA.prota);
  const an = k.personaje(E, m.ROPA.vecino), fa = m.farolMano(an); m.barba(an); F.hueco(0.25);
  const C = v.frase(5).t("anciano") + 0.12;
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    const c = k.sale(k.tramo(t, C - 0.22, C)); F.abrir(1 - c); fa(1 - c); an.poner({ pos: [0, 0.27, 1.2 - 1.8 * k.suave(k.tramo(t, desde + 0.2, C - 0.1))], rumbo: 0, visible: t < C, pose: { ...k.POSE_QUIETA, bd: [1.7, 0.3], bi: [1.2, 0.1] }, cara: "susto" }); yo.poner({ pos: [3.1, 0, 5.6], rumbo: Math.PI + 0.5, pose: { ...k.POSE_QUIETA, bi: [1.1 * k.tramo(t, C - 0.2, C + 0.1), 0.2], tronco: -0.12 * k.tramo(t, C, C + 0.1) } });
    k.camara(E, { pos: [1.2 - 2.4 * u, 5, 15 - 1.4 * u], mira: [0.9, 4, 1], fov: 52, giro: -0.06 }, { t, mano: 0.4, golpes: [C], fuerza: 0.8 });
  };
}
