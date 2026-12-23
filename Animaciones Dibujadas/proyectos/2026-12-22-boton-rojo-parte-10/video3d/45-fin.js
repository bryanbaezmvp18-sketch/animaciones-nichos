import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La familia completa junto a la ventana; la cámara se aleja. FIN.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });
  k.particulas(E, "brillos", { centro: [4, 7, 2], caja: [18, 10, 10], n: 110, color: "#fff2c8" });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); const y = (i) => 0.12 * Math.abs(Math.sin(t * 5 + i)); pa.poner({ pos: [0.7, 0, 6], rumbo: 0.2, pose: { ...k.POSE_QUIETA, bd: [0.5, 1.0], bi: [0.1, 0.1] }, cara: "feliz" }); ma.poner({ pos: [7.2, 0, 6], rumbo: -0.2, pose: { ...k.POSE_QUIETA, bi: [0.5, 1.0], bd: [0.1, 0.1] }, cara: "feliz" }); yo.poner({ pos: [3.4, y(0), 7.4], rumbo: 0.05, pose: { ...k.POSE_QUIETA, bi: [0.15, 0.12], bd: [0.15, 0.12] }, cara: "risa" }); lu.poner({ pos: [5.7, y(1), 7.6], rumbo: -0.1, pose: k.poseSaluda(t * 9, 1), cara: "risa" });
    k.camara(E, { pos: [6.5 - 2.3 * u, 4 + 2.4 * u, 22 + 6 * u], mira: [4.2, 4.6 + 0.9 * u, 6], fov: 50, giro: 0.05 - 0.05 * u }, { t, mano: 0.2 });
  };
}
