import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Se enciende la luz del celular: a su lado está él mismo.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.8, luna: 0.1 }); m.bajoCama(E);
  const yo = m.acostado(E, m.ROPA.prota), ot = m.acostado(E, m.ROPA.prota);
  const En = v.frase(15).t("luz"), T = m.telefono(); T.g.scale.setScalar(0.45); E.pon(T.g); const L = k.luz(E, { pos: [0, 1.2, 2.6], color: "#dff2ff", fuerza: 0, alcance: 10 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const on = t > En ? (t < En + 0.12 || t > En + 0.2 ? 1 : 0.2) : 0; L.intensity = 20 * on; T.pantalla.emissiveIntensity = 0.1 + 0.4 * on; T.g.position.set(-0.1, 0.35, 1.0); T.g.rotation.set(-0.3, 0.7, 0);
    yo.poner({ pos: [-1.2, 0, -1], cab: [0.55, 0, 0], cara: on ? "susto" : "miedo", boca: on ? 0.4 : 0 });
    ot.poner({ pos: [1.2, 0, -1.1], cab: [-0.1, 0, 0], cara: "normal", parpadeo: 1 });
    k.camara(E, { pos: [0.1, 1.4, 8.2 - 0.8 * u], mira: [0, 0.4, -1], fov: 42 }, { t, mano: 0.35, golpes: [En], fuerza: 0.2 });
  };
}
