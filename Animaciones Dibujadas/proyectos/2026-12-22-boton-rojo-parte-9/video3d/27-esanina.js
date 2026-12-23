import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Zoom violento a la niña de la foto; al otro lado, una cara rayada.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  k.luz(E, { pos: [6, 8, -4.5], color: "#ffe2b8", fuerza: 11, alcance: 12 }); const C = S.foto.centros;

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); const z = k.entra(k.tramo(t, desde, desde + 0.3)); k.camara(E, { pos: [6.4 + 2.4 * z, 7.1 - 0.1 * z, -1.4 - 3 * z], mira: [6.4 + 2.4 * z, 7 + 0.05 * z, -8.7], fov: 52 - 12 * z, giro: 0.12 * z }, { t, mano: 0.4, golpes: [desde + 0.28], fuerza: 0.5 });
  };
}
