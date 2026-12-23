import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Primer plano de la muñeca: el botón rojo brilla en «botón».
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 18 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo); yo.cab.visible = false;
  const B = v.frase(1).t("botón");
  E.sombraEn([0, 0, 0], 20);
  return (t) => {
    P.gente.mover(t);
    const w = m.brazoAlFrente(yo, { t });
    b.poner({ brillo: 0.6 + 2.2 * k.pulso(t, B - 0.05, 0.6) });
    const u = k.muySuave(k.tramo(t, desde, hasta + 0.2));
    k.camara(E, { pos: [w[0] + 2.6 - 0.3 * u, w[1] + 0.9, w[2] + 2.2 - 0.3 * u], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 46 }, { t, mano: 0.3 });
  };
}
