import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Muy cerca: el dedo, temblando, va al botón… y el botón se deshace (los píxeles son 2D, encima).
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 20, semilla: 8 });
  P.gente.mover(16.08);
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo); yo.cab.visible = false;
  const Pr = v.frase(15).t("presionar"), Bo = v.frase(15).t("botón"), De = v.frase(16).t("desaparecido");
  E.sombraEn([0, 0, 0], 20);
  return (t) => {
    const a = 0.15 + 0.85 * k.entra(k.tramo(t, Pr - 0.4, Bo));
    const w = m.brazoAlFrente(yo, { t, acerca: a, tiembla: 1 });
    b.poner({ brillo: 0.9, fuera: k.tramo(t, De - 0.05, De + 0.2) });
    k.camara(E, { pos: [w[0] + 2.6, w[1] + 0.9, w[2] + 2.2], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 44 }, { t, golpes: [De], fuerza: 0.25, mano: 0.45 });
  };
}
