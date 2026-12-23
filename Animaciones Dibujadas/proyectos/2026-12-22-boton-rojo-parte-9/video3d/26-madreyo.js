import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// De cerca: su madre en la foto… y él a su lado.
export default function ({ desde, hasta }) {
  const E = m.oscuro({ ambiente: 1.25, luna: 0.7, n0: 40, n1: 160 }), S = m.salonLuna(E);
  k.luz(E, { pos: [6, 8, -4.5], color: "#ffe2b8", fuerza: 11, alcance: 12 }); const C = S.foto.centros;

  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    S.tick(t); const z = k.suave(k.tramo(t, v.frase(13).t("yo") - 0.35, v.frase(13).t("yo") + 0.1)), x = k.lerp(C.madre[0], C.yo[0], z), y = k.lerp(C.madre[1], C.yo[1], z); k.camara(E, { pos: [x - 0.7 + 0.9 * u, y + 0.1, -4.6 - 0.5 * u], mira: [x, y - 0.2, -8.7], fov: 42, giro: -0.06 + 0.1 * u }, { t, mano: 0.25 });
  };
}
