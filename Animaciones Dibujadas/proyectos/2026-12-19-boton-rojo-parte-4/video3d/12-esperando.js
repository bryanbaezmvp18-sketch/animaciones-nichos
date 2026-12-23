import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano del yo viejo, con una sonrisa cansada: «Te estaba esperando hace cincuenta años».
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barba(vi);
  const d = S.puertas.find((p) => p.pos[0] === 0 && p.pos[2] === -6); d.abrir(1);
  const f = v.frase(12);
  return (t) => {
    vi.poner({ pos: [0, 0, -1.5], rumbo: 0.15, pose: k.poseHabla(t, 0.5), cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin) });
    yo.poner({ pos: [1.2, 0, 3], rumbo: Math.PI + 0.2, pose: k.POSE_QUIETA, cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-0.8 + 0.4 * u, 4.9, 2.6 - 1 * u], mira: [0, 4.9, -1.5], fov: 42 }, { t, mano: 0.25 });
  };
}
