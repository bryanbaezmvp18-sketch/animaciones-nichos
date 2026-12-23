import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se arrodilla frente a él y confiesa su miedo.
export default function ({ desde, hasta }) {
  const E = m.nocheF(), B = m.barrio(E); B.luces(() => 1);
  const N = m.botonNegro(E, [0, 0, -20]);
  const J = m.jugador2(E), j = J.P; J.visor(1);
  const yo = k.personaje(E, m.ROPA.prota);
  k.particulas(E, "brillos", { centro: [0, 6, -13], caja: [16, 12, 14], n: 120, color: "#ffb0a0" });
  k.luz(E, { pos: [-4, 7, -7], color: "#ffdcc8", fuerza: 110, alcance: 20 });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    N.brillo(1.2); J.capa(t, 0.6); const f = v.frase(15), s = k.suave(k.tramo(t, desde, desde + 0.5)); j.poner({ pos: [-2.1, 0, -11.5], rumbo: Math.PI / 2 - 0.35, pose: { ...k.poseRodillas(s), bi: [1.2 * s, 0.1], bd: [1.2 * s, 0.1], cab: [0, -0.15, 0] }, cara: "llora", boca: k.bocaHabla(t, f.inicio, f.fin) }); yo.poner({ pos: [2, 0, -11.5], rumbo: -Math.PI / 2 + 0.35, pose: { ...k.POSE_QUIETA, bi: [0.2, 0.1], bd: [0.2, 0.1], cab: [0, 0.2, 0] }, cara: "triste" });
    const a = -0.55 + 0.8 * u; k.camara(E, { pos: [Math.sin(a) * 12.5, 4.4 - 0.5 * u, -11.5 + Math.cos(a) * 12.5], mira: [0, 3.6, -11.5], fov: 48, giro: 0 }, { t, mano: 0.25 });
  };
}
