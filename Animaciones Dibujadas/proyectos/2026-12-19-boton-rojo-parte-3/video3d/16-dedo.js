import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Final: su dedo, temblando, se acerca solo al botón… y se corta justo antes de tocarlo.
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 26, semilla: 4, libre: 9 });
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo); yo.cab.visible = false;
  const cam = (t, w, u, o = {}) => k.camara(E, { pos: [w[0] + 2.6 - 0.3 * u, w[1] + 0.9, w[2] + 2.2 - 0.3 * u], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 44 }, { t, mano: 0.45, ...o });
  const D = v.frase(16).t("dedo"), So = v.frase(16).t("solo");
  return (t) => {
    P.gente.mover(v.frase(15).inicio - 3); for (const q of P.gente.gente) q.p.objeto.visible = false;
    const a = 0.1 + 0.42 * k.suave(k.tramo(t, D - 0.2, So));
    const w = m.brazoAlFrente(yo, { t, acerca: a, tiembla: 0.9 });
    b.poner({ brillo: 1 + 0.8 * Math.sin(t * 12) });
    cam(t, w, k.muySuave(k.tramo(t, desde, hasta + 0.2)), { mano: 0.3 });
  };
}
