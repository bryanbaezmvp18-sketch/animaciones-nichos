import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano del viejo, en paz: «Vete tú».
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [80, 600], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  m.borde(E); E.sombraEn([0, 0, -3], 20);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  const f = v.frase(12); yo.poner({ visible: false });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    vi.poner({ pos: [0, 0, -4], rumbo: 0.15, pose: k.poseHabla(t, 0.4), cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin) });
    k.camara(E, { pos: [0.6, 4.8, 2 - 1.2 * u], mira: [0, 4.7, -4], fov: 44 }, { t, mano: 0.2 });
  };
}
