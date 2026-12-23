import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Hook: en su cuarto, sentado en la cama, se quita las gafas de realidad virtual.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E); C.reloj(5);
  const yo = k.personaje(E, m.ROPA.prota), gafas = m.gafasVR(yo);
  const Q = v.frase(1).t("quité");
  return (t) => {
    const q = k.suave(k.tramo(t, Q, Q + 0.6));
    gafas(1.4 * q);
    yo.poner({ pos: [5, 1.8, -2.2], rumbo: -0.3, pose: { ...k.poseSentado(), bi: [0.5 + 2.4 * q * (1 - k.tramo(t, Q + 0.6, Q + 1)), 0.2], bd: [0.5 + 2.4 * q * (1 - k.tramo(t, Q + 0.6, Q + 1)), 0.2], cab: [0, 0.1, 0] }, cara: t > Q + 0.6 ? "sospecha" : "normal" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [2.6 + 0.6 * u, 6 - 0.4 * u, 4.5 - 1.8 * u], mira: [4.8, 6.1, -2.2], fov: 46 }, { t, mano: 0.3 });
  };
}
