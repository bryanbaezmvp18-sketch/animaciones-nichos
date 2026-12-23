import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Su dedo baja y presiona el botón azul.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota); E.sombraEn([0, 0, 0], 28);
  const b = m.botonAzul(yo), Pr = 0.5; yo.cab.visible = false;
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); const w = m.brazoAlFrente(yo, { t, acerca: 0.35 + 0.65 * k.entra(k.tramo(t, 0, Pr)) });
    b.poner({ brillo: t > Pr ? 4 : 1.2, hundido: k.tramo(t, Pr, Pr + 0.08) });
    k.camara(E, { pos: [w[0] + 3.4 - 1.2 * u, w[1] + 1.8 - 0.8 * u, w[2] + 2.4], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 46, giro: 0.14 - 0.14 * u }, { t, mano: 0.5, golpes: [Pr], fuerza: 0.5 });
  };
}
