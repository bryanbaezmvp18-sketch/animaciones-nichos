import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De noche, el barrio con las ventanas encendidas; el protagonista camina solo y se frena al oír un ruido arriba.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "noche", niebla: [120, 900], post: { bloom: 0.6, vineta: 0.5 } });
  const B = m.barrio(E, { noche: true, gente: 0 });
  m.despejar(B, (x, z) => x > 2 && x < 10 && z > 12 && z < 40);
  const yo = k.personaje(E, m.ROPA.prota);
  k.luz(E, { pos: [7, 6, 22], color: "#ffd9a0", fuerza: 25, alcance: 18 });
  const Ru = v.frase(5).t("ruido");
  E.sombraEn([5, 0, 26], 20);
  return (t) => {
    const anda = k.tramo(t, desde - 0.3, Ru), z = 32 - 6 * anda;
    const oye = k.suave(k.tramo(t, Ru - 0.25, Ru + 0.35)), gira = Math.sin(Math.max(0, t - Ru - 0.4) * 2.6) * 0.5 * k.tramo(t, Ru + 0.3, Ru + 0.8);
    yo.poner({ pos: [5.4, 0, z], rumbo: Math.PI, pose: { ...k.mezPose(k.poseAnda(t * 7, 0.7), { ...k.POSE_QUIETA, bi: [0.3, 0.2], bd: [0.3, 0.2] }, oye), cab: [gira, 0.55 - 0.3 * oye, 0] }, cara: oye > 0.3 ? "sorpresa" : "normal", mira: [gira, 0.3 * oye] });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [8.6 - u, 4.6 - 0.6 * u, 19 + 3 * u], mira: [5.4, 3.8, z], fov: 48 }, { t, mano: 0.4 });
  };
}
