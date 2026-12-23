import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Los dos frente a frente; la cámara gira despacio alrededor: «Yo soy tú. Y este es el último nivel».
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barba(vi);
  const d = S.puertas.find((p) => p.pos[0] === 0 && p.pos[2] === -6); d.abrir(1);
  const bd = m.botonDorado(vi), f = v.frase(16), U = f.t("último");
  return (t) => {
    bd.poner({ brillo: 1.4 });
    vi.poner({ pos: [0, 0, -1.5], rumbo: 0.15, pose: k.poseHabla(t, 0.4), cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin) });
    yo.poner({ pos: [1.2, 0, 3], rumbo: Math.PI + 0.2, pose: k.POSE_QUIETA, cara: t > U ? "susto" : "sorpresa" });
    const a = -0.9 + 0.7 * k.muySuave(k.tramo(t, desde, hasta + 0.6));
    k.camara(E, { pos: [0.6 + Math.sin(a) * 9, 5.6, 0.75 + Math.cos(a) * 9], mira: [0.6, 4.4, 0.75], fov: 48 }, { t, mano: 0.25, golpes: [U] });
  };
}
