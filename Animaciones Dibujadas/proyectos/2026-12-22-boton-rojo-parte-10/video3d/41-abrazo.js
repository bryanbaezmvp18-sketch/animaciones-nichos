import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Abrazo de los tres; la cámara gira con la luz de la ventana.
export default function ({ desde, hasta }) {
  const S = m.hospital(), E = S.E;
  const yo = m.venda(k.personaje(E, m.ROPA.paciente)), pa = m.bigote(k.personaje(E, m.ROPA.padreR)), ma = k.personaje(E, m.ROPA.madre), lu = k.personaje(E, m.ROPA.pacienteL, { esc: 0.85 });
  k.particulas(E, "brillos", { centro: [0, 6, 0], caja: [10, 8, 8], n: 70, color: "#fff2c8" });

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); S.sienta(yo, 0, { pose: { bi: [1.2, 0.5], bd: [1.2, 0.5] }, cara: "feliz" }); lu.poner({ visible: false }); pa.poner({ pos: [-2.3, 0, -1.8], rumbo: Math.PI / 2 + 0.25, pose: { ...k.poseAbraza(1), tronco: 0.25 }, cara: "feliz" }); ma.poner({ pos: [2.4, 0, -1.8], rumbo: -Math.PI / 2 - 0.25, pose: { ...k.poseAbraza(1), tronco: 0.25 }, cara: "feliz" });
    const a = -0.5 + 0.9 * u; k.camara(E, { pos: [Math.sin(a) * 11.5, 5.6, -2 + Math.cos(a) * 11.5], mira: [0, 4.2, -2], fov: 46, giro: 0 }, { t, mano: 0.2 });
  };
}
