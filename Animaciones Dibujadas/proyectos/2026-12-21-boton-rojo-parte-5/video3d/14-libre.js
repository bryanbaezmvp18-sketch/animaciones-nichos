import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// En su cuarto mira su muñeca limpia y salta de alegría.
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [80, 300], post: { calidez: 0.6 } }); E.hemi.intensity = 1.5;
  const C = m.habitacion(E); C.reloj(6); const yo = k.personaje(E, m.ROPA.prota), L = v.frase(14).t("Por");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const s = t > L;
    yo.poner({ pos: [1, 0, -1], rumbo: 0, pose: s ? k.poseBrazosArriba(1, (t - L) * 9) : { ...k.POSE_QUIETA, bi: [1.2 * k.suave(k.tramo(t, desde + 0.9, desde + 1.5)), -0.5], cab: [0.25, 0.3 * k.tramo(t, desde + 0.9, desde + 1.4), 0] }, cara: s ? "feliz" : "sorpresa", parpadeo: k.tramo(t, desde + 0.1, desde + 0.4) });
    k.camara(E, { pos: [0.4, 4.8, 6.5 + 2.5 * u], mira: [1, 4.3, -1], fov: 50 }, { t, mano: 0.25, golpes: [L], fuerza: 0.25 });
  };
}
