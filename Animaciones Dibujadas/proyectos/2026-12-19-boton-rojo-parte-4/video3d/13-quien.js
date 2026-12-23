import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Contraplano: él, asustado, pregunta «¿Quién eres tú?».
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barba(vi);
  const d = S.puertas.find((p) => p.pos[0] === 0 && p.pos[2] === -6); d.abrir(1);
  const f = v.frase(13);
  return (t) => {
    vi.poner({ pos: [0, 0, -1.5], rumbo: 0.15, pose: k.POSE_QUIETA, cara: "sonrisa" });
    yo.poner({ pos: [1.2, 0, 3], rumbo: Math.PI + 0.2, pose: { ...k.POSE_QUIETA, bi: [0.6, 0.2], bd: [0.6, 0.2] }, cara: "miedo", boca: k.bocaHabla(t, f.inicio, f.inicio + 0.6) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0.4, 4.9, -0.8 + 0.6 * u], mira: [1.2, 4.9, 3], fov: 42 }, { t, mano: 0.25 });
  };
}
