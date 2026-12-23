import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El cielo se parte en una franja de luz.
export default function ({ desde, hasta }) {
  const E = m.nocheB(), B = m.barrio(E); B.luces((i, s) => (i + (s > 0 ? 1 : 0)) % 3 ? 1 : 0.05);
  const yo = k.personaje(E, m.ROPA.prota);
  const lu = k.personaje(E, m.ROPA.luna, { esc: 0.8 });
  const J = m.jugador2(E), j = J.P; J.visor(1);
  const ab = m.cieloAbierto(E, { centro: [0, 74, -120], ancho: 170, mira: [0, 4, 30] }), I = v.frase(3).t("abrió") - 0.25; k.haz(E, { color: "#dff6ff", radio: 6, alto: 120, opacidad: 0.12, centro: [0, 0, -10] });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    ab(k.rebote(k.tramo(t, I, I + 0.4)) * 0.85); J.capa(t, 2); j.poner({ pos: [-3, 0, -3], rumbo: Math.PI, pose: k.poseLevanta(1, k.suave(k.tramo(t, desde, desde + 0.35))) }); yo.poner({ pos: [1.6, 0, 1], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [0.4, 0.5], bd: [0.4, 0.5], cab: [0, -0.5, 0] } }); lu.poner({ pos: [5, 0, 0], rumbo: Math.PI });
    k.camara(E, { pos: [4 - 4 * u, 2 + u, 17], mira: [0, 9 + 11 * u, -20], fov: 64, giro: 0.08 - 0.08 * u }, { t, mano: 0.6, golpes: [I], fuerza: 1 });
  };
}
