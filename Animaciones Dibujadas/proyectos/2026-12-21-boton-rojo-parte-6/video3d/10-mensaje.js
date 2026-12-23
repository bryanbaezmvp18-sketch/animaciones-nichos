import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Lee el mensaje de su madre de verdad; detrás, la puerta.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.6, luna: 0.6 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  const T = m.telefono(); yo.sostener(T.g, "d", [0, -1.95, 0.35]); const Lu = k.luz(E, { pos: [0.4, 3.6, -1.8], color: "#9fdcff", fuerza: 0, alcance: 9 }), Vi = v.frase(9).t("vibró");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    Lu.intensity = 14; T.pantalla.emissiveIntensity = 1.7; C.roja.intensity = 14 + 10 * Math.sin(t * 6);
    yo.poner({ pos: [0, 0, -4], rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [1.25, -0.35], cab: [0, 0.15, 0] }, cara: t > v.frase(10).t("trabajo") ? "susto" : "miedo" });
    k.camara(E, { pos: [-0.3, 6.6, 2.6 - 1.2 * u], mira: [0, 6.2, -4], fov: 50 }, { t, mano: 0.4 });
  };
}
