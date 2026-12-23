import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// El yo viejo le ofrece el botón dorado, brillando sobre la palma.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: { ...k.CIELOS.dia, arriba: "#cfe6fb", horizonte: "#eef4fa", abajo: "#ffffff", niebla: "#eef4fa", nubes: 0, fuerzaSol: 2.0, ambiente: 1.3 }, niebla: [30, 200], post: { bloom: 0.3, vineta: 0.18, saturacion: 1.15, calidez: 0.3 } });
  const S = m.salaPuertas(E, { filas: 16, cols: 18 });
  E.sombraEn([0, 0, 0], 26);
  const yo = k.personaje(E, m.ROPA.prota), vi = k.personaje(E, m.ROPA.viejo); m.barbaCorta(vi);
  const d = m.disco(E), Pr = v.frase(1).t("precio");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const l = k.suave(k.tramo(t, desde, desde + 0.6));
    vi.poner({ pos: [-1.95, 0, 0], rumbo: Math.PI / 2 - 0.35, pose: { ...k.POSE_QUIETA, bd: [1.35 * l, -0.1] }, cara: "sonrisa" });
    yo.poner({ pos: [2.05, 0, 0], rumbo: -Math.PI / 2 + 0.35, pose: { ...k.POSE_QUIETA, cab: [0, 0.2, 0] }, cara: t > Pr ? "sospecha" : "sorpresa" });
    const h = vi.donde("mano-d"); d.position.set(h[0] + 0.1, h[1] + 0.55 + 0.08 * Math.sin(t * 4), h[2]); d.rotation.y = t * 2;
    k.camara(E, { pos: [0.4, 5.2, 12.5 - 1.5 * u], mira: [0, 4.1, 0], fov: 50 }, { t, mano: 0.25, golpes: [Pr] });
  };
}
