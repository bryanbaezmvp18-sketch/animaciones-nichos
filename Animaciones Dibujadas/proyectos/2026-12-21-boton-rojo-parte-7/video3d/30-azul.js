import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Muy cerca: un botón azul nace en su muñeca.
export default function ({ desde, hasta }) {
  const E = m.cieloRoto({ niebla: [90, 520] }), X = m.explanada(E), yo = k.personaje(E, m.ROPA.prota);
  E.sombraEn([0, 0, 0], 26);
  const b = m.botonAzul(yo), Ap = v.frase(19).t("apareció"); yo.cab.visible = false; k.rafaga(E, { en: Ap, centro: [-1, 3.7, 2.6], n: 160, color: "#7fc8ff", fuerza: 5 });
  return (t) => {
    const q = t - desde, u = k.muySuave(k.tramo(t, desde, hasta + 0.15)), l = k.tramo(t, desde, hasta);
    X(t); const w = m.brazoAlFrente(yo, { t, acerca: 0.05, tiembla: t < Ap ? 1 : 0 }); const c = k.tramo(t, Ap, Ap + 0.25);
    b.poner({ brillo: 1 + 1.8 * k.pulso(t, Ap + 0.1, 0.5) + 0.4 * Math.sin(t * 9), crece: c < 1 ? c * 1.25 : 1 });
    k.camara(E, { pos: [w[0] + 3.6 - 1.5 * u, w[1] + 2 - 1.1 * u, w[2] + 2.0 + 0.2 * u], mira: [w[0] + 0.25, w[1] + 0.1, w[2] + 0.1], fov: 46, giro: 0.15 - 0.15 * u }, { t, mano: 0.35, golpes: [Ap], fuerza: 0.35 });
  };
}
