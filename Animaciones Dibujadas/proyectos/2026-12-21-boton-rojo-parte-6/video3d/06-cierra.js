import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Entra corriendo a su cuarto, da un portazo y se pega a la puerta.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.6, luna: 0.6 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  const Ci = v.frase(6).t("cerré"), Ll = v.frase(6).t("llave");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const c = k.entra(k.tramo(t, Ci - 0.1, Ci + 0.18)), r = k.tramo(t, desde - 0.1, Ci - 0.1); C.abrir(1 - c); C.roja.intensity = 70 * (1 - c) + 10;
    yo.poner(t < Ci - 0.1 ? { pos: [0.4, 0, -9 + 3 * r], rumbo: 0, pose: k.poseCorre(t * 12, 1.1), cara: "miedo" } : { pos: [0.2, 0, -7.9], rumbo: Math.PI + 0.35, pose: { ...k.POSE_QUIETA, bi: [1.5, 0.15], bd: [1.5, 0.15] }, cara: "miedo" });
    k.camara(E, { pos: [2.6 - u, 5, 3.2 - 1.8 * u], mira: [0, 3.8, -8.5], fov: 52 }, { t, mano: 0.6, golpes: [Ci + 0.15, Ll], fuerza: 0.4 });
  };
}
