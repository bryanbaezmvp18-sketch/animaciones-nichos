import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Muy cerca: el dedo se acerca tres veces al botón (huss, huss, huss) y en «botón» lo presiona.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 18 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo); yo.cab.visible = false;
  const f = v.frase(5), H = [f.inicio, f.inicio + 0.33, f.inicio + 0.65], Q = v.frase(5).t("Qué"), B = v.frase(6).t("botón");
  E.sombraEn([0, 0, 0], 20);
  return (t) => {
    P.gente.mover(t);
    let a = 0.15;
    H.forEach((h) => { a = Math.max(a, 0.15 + 0.55 * k.pulso(t, h - 0.05, 0.3)); });
    a = Math.max(a, 0.5 * k.tramo(t, Q, B - 0.5) + 0.15, k.entra(k.tramo(t, B - 0.5, B)));
    const w = m.brazoAlFrente(yo, { t, acerca: Math.min(1, a) });
    const hund = k.tramo(t, B - 0.06, B + 0.02) * (1 - k.tramo(t, B + 0.5, B + 0.8));
    b.poner({ brillo: 0.6 + 0.8 * Math.max(0, Math.sin(t * 6)) * k.tramo(t, Q - 0.5, B) + 3 * k.pulso(t, B, 0.5), hundido: hund });
    k.camara(E, { pos: [w[0] + 2.6, w[1] + 0.9, w[2] + 2.2], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 46 - 6 * k.tramo(t, desde, B) }, { t, golpes: [B], fuerza: 0.3, mano: 0.3 });
  };
}
