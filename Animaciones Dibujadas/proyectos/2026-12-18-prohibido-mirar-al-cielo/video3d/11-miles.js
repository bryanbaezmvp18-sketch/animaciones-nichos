import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara se eleva desde la cápsula del protagonista y revela una sala inmensa con miles de cápsulas con gente
// dormida, conectadas por cables a una máquina enorme que late al fondo.
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "interior", fondo: "#05070c", niebla: [80, 520], lejos: 2000, post: { bloom: 0.9, umbral: 0.6, vineta: 0.5 } });
  E.hemi.intensity = 0.35; E.sol.intensity = 0.35;
  const S = m.salaMaquina(E);
  const yo = k.personaje(E, m.ROPA.prota);
  m.capsula(E, { pos: [-22.5, 0, -10], cables: 3.5 });
  for (let i = 0; i < 6; i++) k.luz(E, { pos: [0, 40, -40 - i * 50], color: "#5fe0ff", fuerza: 900, alcance: 120 });
  const Mi = v.frase(16).t("miles");
  return (t) => {
    yo.poner({ pos: [-22.5, 1.0, -10], rumbo: Math.PI / 2, pose: { ...k.POSE_QUIETA, bi: [0.15, 0.4], bd: [0.15, 0.4] }, cara: "susto", mira: [0.5, 0.3] });
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [-14 + 14 * u, 7 + 75 * u, -4 + 60 * u], mira: [-18 + 18 * u, 5 + 10 * u, -14 - 180 * u], fov: 52 + 6 * u }, { t, mano: 0.3 });
    void Mi; void S;
  };
}
