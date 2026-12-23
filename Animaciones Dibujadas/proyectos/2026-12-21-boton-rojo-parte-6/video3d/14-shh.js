import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La silueta, muy cerca, con la mano delante de la boca: «Shhh».
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.7, luna: 0.1 }); m.bajoCama(E);
  const yo = m.acostado(E, m.ROPA.prota), ot = m.acostado(E, m.ROPA.sombra);
  const pi = k.bloque(0.42, 0.95, 0.42, k.mat("#26304f"), 0, 0, 0, 0.1); E.pon(pi);
  k.luz(E, { pos: [2.6, 1.9, 0.6], color: "#6f94ff", fuerza: 26, alcance: 8 }); k.luz(E, { pos: [-1.6, 0.5, 2.2], color: "#4a62b0", fuerza: 5, alcance: 7 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    yo.poner({ pos: [0, -20, 0], visible: false });
    ot.poner({ pos: [0.1, 0, -1.2], giro: -0.15, cara: "normal", parpadeo: 1 }); pi.position.set(0.12, 0.28, -0.3);
    k.camara(E, { pos: [-0.3, 1.1, 4.4 - 0.7 * u], mira: [0.1, 0.4, -1.2], fov: 42 }, { t, mano: 0.35 });
  };
}
