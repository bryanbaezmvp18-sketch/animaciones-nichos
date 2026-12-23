import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de la madre, tranquila, con las manos en la cintura: «¿Ya terminaste de jugar?».
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } });
  E.hemi.intensity = 1.3;
  const C = m.habitacion(E);
  const yo = k.personaje(E, m.ROPA.prota), gafas = m.gafasVR(yo);
  C.reloj(5);
  const ma = k.personaje(E, m.ROPA.madre), f = v.frase(14);
  return (t) => {
    gafas(1);
    ma.poner({ pos: [-5, 0, -4.5], rumbo: 0.5, pose: { ...k.POSE_QUIETA, bi: [0.4, -0.6], bd: [0.4, -0.6], cab: [0.08 * Math.sin(t * 2), 0.05, 0] }, cara: "sonrisa", boca: k.bocaHabla(t, f.inicio, f.fin) });
    yo.poner({ pos: [5, 1.8, -2.2], rumbo: -0.6, pose: k.poseSentado(), cara: "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [-2.6, 4.9, 0.5 - 1 * u], mira: [-5, 4.8, -4.5], fov: 42 }, { t, mano: 0.3 });
  };
}
