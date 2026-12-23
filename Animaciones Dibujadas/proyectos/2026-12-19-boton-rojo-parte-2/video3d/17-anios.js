import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano final: su cara de asombro, la cámara se le acerca y tiembla en «dieciocho».
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E);
  const yo = k.personaje(E, m.ROPA.prota), gafas = m.gafasVR(yo);
  C.reloj(5);
  const D = v.frase(16).t("dieciocho");
  return (t) => {
    gafas(1);
    yo.poner({ pos: [5, 1.8, -2.2], rumbo: -0.25, pose: { ...k.poseManosCabeza(k.suave(k.tramo(t, D, D + 0.4))), salto: -1.0, pi: [1.57, 0], pd: [1.57, 0] }, cara: t > D ? "susto" : "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.3));
    k.camara(E, { pos: [3.6, 6.4, 3.5 - 2 * u], mira: [4.8, 6.4, -2.2], fov: 44 }, { t, mano: 0.3, golpes: [D] });
  };
}
