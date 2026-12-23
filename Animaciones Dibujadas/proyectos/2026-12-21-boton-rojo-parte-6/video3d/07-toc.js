import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// La puerta sola: con cada «toc» se sacude y se cuela luz roja.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 0.6, luna: 0.6 }), C = m.cuartoNoche(E), yo = k.personaje(E, m.ROPA.prota);
  const G = [desde + 0.05, desde + 0.45, desde + 0.7];
  k.luz(E, { pos: [2.5, 6, -4.5], color: "#b8c8ff", fuerza: 110, alcance: 16 });
  return (t) => {
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    let g = 0; for (const x of G) g = Math.max(g, k.pulso(t, x, 0.22)); C.golpe(g); C.roja.intensity = 10 + 45 * g; yo.poner({ visible: false });
    k.camara(E, { pos: [0.6, 3.2, -1.2 - 1.2 * u], mira: [0, 4, -9.4], fov: 50 }, { t, mano: 0.3, golpes: G, fuerza: 0.25 });
  };
}
