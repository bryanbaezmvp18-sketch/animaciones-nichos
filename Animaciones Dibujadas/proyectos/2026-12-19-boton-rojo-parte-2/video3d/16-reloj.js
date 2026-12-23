import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él mira el reloj de la pared: apenas cinco minutos (el reloj grande es 2D).
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E);
  const yo = k.personaje(E, m.ROPA.prota), gafas = m.gafasVR(yo);
  C.reloj(5);
  return (t) => {
    gafas(1);
    yo.poner({ pos: [5, 1.8, -2.2], rumbo: -0.3, pose: { ...k.poseSentado(), cab: [-0.4, -0.35, 0] }, cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [7.5, 5, 4.5 - 1.5 * u], mira: [1, 6.5, -9], fov: 50 }, { t, mano: 0.25 });
  };
}
