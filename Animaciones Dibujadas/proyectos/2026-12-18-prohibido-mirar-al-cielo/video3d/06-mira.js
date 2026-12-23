import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Desde abajo, el protagonista levanta la cabeza hacia el cielo y grita de miedo (una luz fría le da en la cara).
export default function ({ desde, hasta }) {
  const E = k.escena({ cielo: "noche", niebla: [120, 900], post: { bloom: 0.7, vineta: 0.55 } });
  const B = m.barrio(E, { noche: true, gente: 0 });
  m.despejar(B, (x, z) => x > 2 && x < 10 && z > 12 && z < 40);
  const yo = k.personaje(E, m.ROPA.prota);
  const fria = k.luz(E, { pos: [5.4, 9, 23], color: "#bfe8ff", fuerza: 0, alcance: 30 });
  const Ar = v.frase(8).t("arriba"), D = v.frase(9).t("demonios");
  E.sombraEn([5, 0, 26], 20);
  return (t) => {
    const sube = k.entra(k.tramo(t, Ar - 0.4, Ar + 0.3)), grita = k.entra(k.tramo(t, D - 0.15, D + 0.1));
    yo.poner({ pos: [5.4, 0, 26], rumbo: Math.PI, pose: { ...k.POSE_QUIETA, bi: [0.5 * grita, 0.5 * grita], bd: [0.5 * grita, 0.5 * grita], cab: [0, 0.25 - 0.75 * sube, 0] }, cara: sube > 0.5 ? "sorpresa" : "sospecha", mira: [0, 1], parpadeo: k.parpadeo(t, 2) });
    fria.intensity = 45 * k.tramo(t, Ar, D);
    const u = k.muySuave(k.tramo(t, desde - 0.3, hasta + 0.3));
    k.camara(E, { pos: [7.0 - 0.4 * u, 2.7, 21.6 + 0.4 * u], mira: [5.4, 4.4 + 0.6 * sube, 26], fov: 52 - 8 * grita }, { t, golpes: [D], fuerza: 0.35, mano: 0.5 });
  };
}
