import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de su cara iluminada de rojo por la alarma: «Último humano real».
export default function ({ desde, hasta }) {
  const E = m.escenaDia({ cielo: "interior", niebla: [90, 400], post: { calidez: 0.1, vineta: 0.4 } });
  E.hemi.intensity = 1.2;
  const S = m.salaPC(E), yo = k.personaje(E, m.ROPA.prota);
  const H = v.frase(8).t("humano");
  k.luz(E, { pos: [0, 6, -12], color: "#ff4040", fuerza: 60, alcance: 20 });
  return (t) => {
    S.latir(t); S.pantalla.color?.set?.(t > H ? "#3a0a0a" : "#0d2a4a");
    yo.poner({ pos: [0, 0, -16], rumbo: 0, pose: { ...k.POSE_QUIETA, cab: [0, -0.25, 0] }, cara: t > H + 0.3 ? "susto" : "sorpresa" });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [0.4, 4.9, -10.5 - 1.5 * u], mira: [0, 5.1, -16], fov: 44 }, { t, mano: 0.3, golpes: [H] });
  };
}
