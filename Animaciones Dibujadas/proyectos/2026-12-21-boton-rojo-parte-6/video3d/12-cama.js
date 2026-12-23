import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La cámara baja hasta el piso: él está escondido debajo de la cama.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.8, luna: 0.1 }); m.bajoCama(E);
  const yo = m.acostado(E, m.ROPA.prota), ot = m.acostado(E, m.ROPA.prota);
  k.luz(E, { pos: [-1, 1.8, 4], color: "#7fa6ff", fuerza: 46, alcance: 14 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    const b = k.suave(k.tramo(t, desde, desde + 1.1));
    yo.poner({ pos: [0, 0, -0.6 - 0.6 * b], cab: [0.12 * Math.sin(t * 2.2), 0, 0], cara: "miedo" }); ot.poner({ pos: [0, -20, 0], visible: false });
    k.camara(E, { pos: [0.6 - 0.6 * b, 5.2 - 4.1 * b, 9 - 2.6 * b - 0.8 * u], mira: [0, 2.2 - 1.75 * b, -1.5], fov: 44 }, { t, mano: 0.4 });
  };
}
