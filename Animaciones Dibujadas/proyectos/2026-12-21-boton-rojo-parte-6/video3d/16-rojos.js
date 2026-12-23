import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Sonríe demasiado; los ojos se encienden y se lanza a la cámara.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.5, luna: 0.1 }); m.bajoCama(E);
  const yo = m.acostado(E, m.ROPA.prota), ot = m.acostado(E, m.ROPA.prota);
  const Ro = v.frase(16).t("rojos") - 0.05, L = k.luz(E, { pos: [0.3, 1.5, 2.2], color: "#dff2ff", fuerza: 12, alcance: 9 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const r = t > Ro, s = k.entra(k.tramo(t, Ro + 0.45, Ro + 0.7)); L.color.set(r ? "#ff2a1a" : "#dff2ff"); L.intensity = r ? 9 : 12; L.position.z = 2.2 + s;
    yo.poner({ pos: [0, -20, 0], visible: false });
    ot.poner({ pos: [0, 0, -1.4 + 1.7 * s], cab: [0, 0, 0.4 * k.suave(k.tramo(t, desde, Ro))], cara: "sonrisa", boca: 0, ojosRojos: r, parpadeo: 1 });
    k.camara(E, { pos: [0, 1.25, 4.4 - 0.7 * u], mira: [0, 0.35, -1], fov: 42 }, { t, mano: 0.4, golpes: [Ro, Ro + 0.6], fuerza: 0.3 });
  };
}
