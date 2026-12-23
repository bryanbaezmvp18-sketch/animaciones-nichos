import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El yo viejo sonríe y levanta su muñeca hacia él.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#ffffff", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.4 }, niebla: [25, 200], post: { bloom: 0.35, vineta: 0.18, saturacion: 1.1, calidez: 0.2 } });
  const S = m.salaPuertas(E, { filas: 30, cols: 24 });
  E.sombraEn([0, 0, 0], 30);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barba(vi);
  const d = S.puertas.find((p) => p.pos[0] === 0 && p.pos[2] === -6); d.abrir(1);
  const bd = m.botonDorado(vi);
  return (t) => {
    bd.poner({ brillo: 1.2 });
    const l = k.suave(k.tramo(t, v.frase(14).t("mostró") - 0.3, v.frase(14).t("muñeca")));
    vi.poner({ pos: [0, 0, -1.5], rumbo: 0.15, pose: { ...k.POSE_QUIETA, bi: [1.35 * l, -0.5 * l], cab: [0, 0.2 * l, 0] }, cara: "sonrisa" });
    yo.poner({ pos: [1.2, 0, 3], rumbo: Math.PI + 0.2, pose: k.POSE_QUIETA, cara: "sorpresa" });
    k.camara(E, { pos: [4.5, 5, 3], mira: [0.4, 4.2, 0], fov: 48 }, { t, mano: 0.25 });
  };
}
