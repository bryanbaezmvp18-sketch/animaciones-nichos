import * as k from "kit3d";
import { v } from "voz3d";
import * as m from "./mundo3d.js";
// Hook: la muñeca y el botón rojo; el dedo baja solo, temblando, con la cuenta 7… 6… 5 (números 2D).
export default function ({ desde, hasta }) {
  const E = m.escenaDia();
  const P = m.pueblo(E, { gente: 10, semilla: 4, libre: 60 }); P.gente.mover(0);
  const yo = k.personaje(E, m.ROPA.prota); const b = m.boton(yo); yo.cab.visible = false;
  const cam = (t, w, u, o = {}) => k.camara(E, { pos: [w[0] + 2.6 - 0.3 * u, w[1] + 0.9, w[2] + 2.2 - 0.3 * u], mira: [w[0] + 0.25, w[1] + 0.2, w[2] + 0.1], fov: 44 }, { t, mano: 0.35, ...o });
  for (const q of P.gente.gente) q.p.objeto.visible = false;
  const f = v.frase(1), ns = [f.t("Siete"), f.t("seis"), f.t("cinco")];
  return (t) => {
    const a = 0.25 + 0.3 * k.suave(k.tramo(t, desde, hasta));
    const w = m.brazoAlFrente(yo, { t, acerca: a, tiembla: 1 });
    let p = 0; for (const n of ns) p = Math.max(p, k.pulso(t, n, 0.35));
    b.poner({ brillo: 0.7 + 2 * p });
    cam(t, w, k.muySuave(k.tramo(t, desde, hasta + 0.2)), { golpes: ns, fuerza: 0.3 });
  };
}
