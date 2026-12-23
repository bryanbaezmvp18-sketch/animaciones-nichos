import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Él sonríe con picardía; la cámara gira a su alrededor.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 20, semilla: 5 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo);
  const N = v.frase(4).t("nunca"), O = v.frase(4).t("obediente");
  E.sombraEn([0, 0, 0], 20);
  return (t) => {
    P.gente.mover(t); b.poner({ brillo: 0.9 });
    const cr = k.suave(k.tramo(t, N - 0.3, N + 0.2));
    yo.poner({ pos: [0, 0, 0], rumbo: 0, pose: { ...k.mezPose(k.poseRespira(t), k.poseCruzado(), cr), cab: [0.2 * cr, -0.05, 0.12 * cr] }, cara: t > O - 0.2 ? "sonrisa" : cr > 0.5 ? "decidido" : "normal", parpadeo: k.parpadeo(t, 4) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2)), a = -0.8 + 1.3 * u;
    k.camara(E, { pos: [Math.sin(a) * 7, 4.3, Math.cos(a) * 7], mira: [0, 3.9, 0], fov: 46 }, { t, mano: 0.35 });
  };
}
