import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Sentado contra la oscuridad, el celular le ilumina la cara.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.6, luna: 0.6 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  const T = m.telefono(); yo.sostener(T.g, "d", [0, -1.95, 0.35]); const Lu = k.luz(E, { pos: [0.4, 3.6, -1.8], color: "#9fdcff", fuerza: 0, alcance: 9 }), Vi = v.frase(9).t("vibró");
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const on = k.tramo(t, Vi - 0.1, Vi + 0.1); Lu.intensity = 1 + 13 * on; T.pantalla.emissiveIntensity = 0.1 + 1.6 * on;
    yo.poner({ pos: [0, 0, -4], rumbo: 0, pose: { ...k.POSE_QUIETA, bd: [1.25, -0.35], cab: [0, 0.2, 0] }, cara: "miedo" });
    k.camara(E, { pos: [0.5, 6.8, 3.6 - 0.8 * u], mira: [0, 6.5, -4], fov: 50 }, { t, mano: 0.4 });
  };
}
