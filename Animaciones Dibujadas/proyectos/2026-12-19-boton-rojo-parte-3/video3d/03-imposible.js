import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se agarra la cabeza: «¡eso era imposible!». La cámara gira a su alrededor.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E); C.reloj(5);
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  const I = v.frase(2).t("imposible");
  return (t) => {
    b.poner({ brillo: 1 });
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: k.poseManosCabeza(k.suave(k.tramo(t, desde, I))), cara: "susto" });
    const a = -0.6 + 1.2 * k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [Math.sin(a) * 7, 5.6, Math.cos(a) * 7], mira: [0, 4.6, 0], fov: 46 }, { t, mano: 0.3, golpes: [I] });
  };
}
