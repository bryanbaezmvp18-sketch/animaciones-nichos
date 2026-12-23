import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El botón pasa de la mano del viejo a la suya.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [80, 600], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  m.borde(E); E.sombraEn([0, 0, -3], 20);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  const d = m.disco(E), Q = v.frase(11).t("quitó"), Pu = v.frase(11).t("puso");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const l = k.suave(k.tramo(t, Q - 0.3, Q + 0.3)), p = k.suave(k.tramo(t, Pu - 0.1, Pu + 0.4));
    vi.poner({ pos: [-1.95, 0, -4], rumbo: Math.PI / 2 - 0.2, pose: { ...k.POSE_QUIETA, bd: [1.35 * l, -0.05] }, cara: "sonrisa" });
    yo.poner({ pos: [2.05, 0, -4], rumbo: -Math.PI / 2 + 0.2, pose: { ...k.POSE_QUIETA, bi: [1.3 * l, -0.05], cab: [0, 0.25, 0] }, cara: "triste" });
    const a = vi.donde("mano-d"), b = yo.donde("mano-i");
    d.position.set(a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p + 0.55 + 0.6 * Math.sin(Math.PI * p), a[2] + (b[2] - a[2]) * p); d.scale.setScalar(Math.max(0.001, l));
    k.camara(E, { pos: [0.3, 5.4, 8.2 - 1.6 * u], mira: [0, 4, -4], fov: 50 }, { t, mano: 0.25 });
  };
}
